import json
import re
import shutil
import tempfile
import time
import unittest
from pathlib import Path
from unittest import mock

from backend.toolchain import progress
from backend.toolchain import progress as onboarding
from tests.support import isolated_home, throwaway_deps

ROOT = Path(__file__).resolve().parents[3]
from tests.engine_fixture import ENGINE

CATALOG = (ENGINE / "scripts/dependency-catalog.mjs").read_text()


def pin(name: str) -> str:
    match = re.search(rf"\b{name}: \{{[^}}]*installVersion: \"([^\"]+)\"", CATALOG)
    assert match, name
    return match.group(1)


class Manifest(unittest.TestCase):
    def test_versions_match_the_engine_pins(self):
        items = {item["id"]: item for item in onboarding.MANIFEST}
        self.assertEqual(items["gbdk"]["version"], pin("gbdk"))
        self.assertEqual(items["gbstudio"]["version"], pin("cli"))
        self.assertEqual(items["uv"]["version"], pin("uv"))
        self.assertEqual(items["gbstudio"]["bytes"], 1_731_381)
        self.assertEqual(set(items), {"gbdk", "gbstudio", "uv", "emulator"})
        with mock.patch.object(onboarding, "broker_python", return_value=None):
            self.assertEqual(onboarding.manifest()["bytes"], 136_876_998)
            self.assertEqual(onboarding.manifest()["disk_bytes"], 360_000_000)
        with mock.patch.object(onboarding, "broker_python", return_value="/hermes/bin/python"):
            self.assertEqual(onboarding.manifest()["bytes"], 63_876_998)
            self.assertEqual(onboarding.manifest()["disk_bytes"], 210_000_000)
        for part in (pin("python"), pin("pyboy"), pin("pillow")):
            self.assertIn(part, items["emulator"]["version"])

    def test_every_row_says_what_where_how_big_and_why(self):
        listed = onboarding.manifest()
        for item in listed["items"]:
            for field in ("name", "version", "source", "purpose", "component"):
                self.assertTrue(item[field], (item["id"], field))
            self.assertGreaterEqual(item["bytes"], 0)
            self.assertIn(item["component"], onboarding.COMPONENTS)
        self.assertEqual({item["component"] for item in listed["items"]}, set(onboarding.COMPONENTS))

    def test_sizes_are_exact_only_where_they_were_measured(self):
        estimated = {"emulator"}  # never one size: what the package managers fetch
        for target, exact in (("linux-x64", True), ("darwin-arm64", False), ("linux-arm64", False)):
            with self.subTest(target), mock.patch.object(onboarding, "host_target", return_value=target):
                listed = onboarding.manifest()
                self.assertEqual((listed["exact"], listed["measured_on"]), (exact, "linux-x64"))
                self.assertEqual(
                    {item["id"] for item in listed["items"] if item["approx"]},
                    estimated if exact else {item["id"] for item in listed["items"]},
                )


def write_run(root: Path, components: list[dict], status="running"):
    (root / "last-run.json").write_text(json.dumps({"runId": "r1", "status": status, "components": components}))


class Progress(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.root, ignore_errors=True)
        (self.root / "downloads").mkdir()

    def test_idle_reports_nothing_and_never_reads_an_old_run(self):
        write_run(self.root, [{"id": "gbdk", "status": "prepared"}], "complete")
        answer = onboarding.progress({"state": "idle"}, self.root)
        self.assertIsNone(answer["run"])
        self.assertEqual(answer["fraction"], 0)

    def test_running_component_progress_comes_from_bytes_on_disk(self):
        started = time.time()
        state = {"state": "running", "started_at": started, "baseline_bytes": 0}
        sizes = {
            name: sum(i["bytes"] for i in onboarding.manifest()["items"] if i["component"] == name)
            for name in onboarding.COMPONENTS
        }
        write_run(
            self.root,
            [
                {
                    "id": "gbdk",
                    "status": "prepared",
                    "version": "4.5.0",
                    "provenance": {"archive": "gbdk-linux64.tar.gz", "sha256": "d7857a5f" * 8, "cacheReused": False},
                },
                {"id": "cli", "status": "installing"},
            ],
        )
        (self.root / "downloads" / "blob").write_bytes(b"\0" * (sizes["gbdk"] + 1_000_000))
        answer = onboarding.progress(state, self.root)
        components = answer["run"]["components"]
        self.assertEqual(components["gbdk"]["state"], "done")
        self.assertEqual(components["gbdk"]["checks"][0]["file"], "gbdk-linux64.tar.gz")
        self.assertEqual(components["cli"]["state"], "running")
        self.assertEqual(answer["current"], "cli")
        total = sum(sizes.values())
        self.assertEqual(answer["fraction"], round((sizes["gbdk"] + 1_000_000) / total, 4))
        self.assertEqual(answer["downloaded_bytes"], sizes["gbdk"] + 1_000_000)

        write_run(
            self.root,
            [
                {"id": "gbdk", "status": "prepared"},
                {"id": "cli", "status": "prepared"},
                {"id": "uv", "status": "installing"},
            ],
        )
        downloaded = sizes["gbdk"] + sizes["cli"] + 1_000_000
        (self.root / "downloads" / "blob").write_bytes(b"\0" * downloaded)
        answer = onboarding.progress(state, self.root)
        self.assertEqual(answer["downloaded_bytes"], downloaded)
        self.assertEqual(answer["fraction"], round(downloaded / total, 4))

    def test_failed_component_carries_its_error_and_done_is_whole(self):
        state = {"state": "failed", "started_at": time.time(), "baseline_bytes": 0}
        write_run(
            self.root, [{"id": "gbdk", "status": "failed", "error": {"message": "ENOTFOUND github.com"}}], "incomplete"
        )
        answer = onboarding.progress(state, self.root)
        self.assertEqual(answer["run"]["components"]["gbdk"]["error"], "ENOTFOUND github.com")
        self.assertEqual(onboarding.progress({"state": "done", "started_at": time.time()}, self.root)["fraction"], 1.0)

    def test_python_checks_name_the_interpreter_and_pinned_packages(self):
        checks = onboarding._checks(
            {
                "id": "emulator",
                "provenance": {
                    "pythonVersion": "3.13.12",
                    "pythonExecutableSha256": "a" * 64,
                    "requirementsSha256": "b" * 64,
                    "resolvedPackages": [{"name": "pyboy"}, {"name": "pillow"}, {"name": "numpy"}],
                },
            }
        )
        self.assertEqual([check["file"] for check in checks], ["python 3.13.12", "3 pinned PyPI packages"])


class ProgressInAHome(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.enterContext(throwaway_deps(self.base))

    def test_stalled_transfer_loses_only_its_own_rate(self):
        parts = [
            {
                "id": name,
                "status": "installing",
                "activity": {
                    "stage": "downloading",
                    "bytes": 40,
                    "total": 80,
                    "rate": 25,
                    "sampledAt": stamp,
                },
            }
            for name, stamp in (("gbdk", 1000), ("uv", 4500))
        ]
        (self.base / "last-run.json").write_text(json.dumps({"components": parts}))
        with mock.patch.object(progress.time, "time", return_value=5):
            components = progress.read_run(self.base)["components"]
        self.assertEqual(components["gbdk"]["activity"], {"stage": "downloading", "bytes": 40, "total": 80})
        self.assertEqual(components["uv"]["activity"]["rate"], 25)

    def test_stage_updates_avoid_cache_scans_and_ignore_stale_operations(self):
        root = self.base
        journal = root / "last-run.json"
        journal.write_text(
            json.dumps(
                {
                    "operation": "op",
                    "activityVersion": 1,
                    "components": [
                        {
                            "id": "gbdk",
                            "status": "installing",
                            "activity": {
                                "stage": "downloading",
                                "bytes": 42,
                                "total": 80,
                                "rate": 11,
                                "sampledAt": int(time.time() * 1000),
                                "source": "ignored",
                            },
                        },
                        {"id": "uv", "status": "installing", "activity": {"stage": "extracting", "bytes": -1}},
                    ],
                }
            )
        )
        state = {"state": "running", "started_at": time.time(), "correlated": True, "run_id": "op"}
        with mock.patch.object(progress, "download_bytes", side_effect=AssertionError("recursive scan")):
            current = progress.progress(state, root)
        self.assertEqual(current["active"], ["gbdk", "uv"])
        self.assertEqual(
            current["run"]["components"]["gbdk"]["activity"],
            {"stage": "downloading", "bytes": 42, "total": 80, "rate": 11},
        )
        self.assertEqual(current["run"]["components"]["uv"]["activity"], {"stage": "extracting"})
        self.assertIsNone(progress.progress({**state, "run_id": "replacement"}, root)["run"])
