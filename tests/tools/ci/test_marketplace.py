"""The local catalog rehearsal and release packet must describe one exact revision."""

import io
from concurrent.futures import ThreadPoolExecutor
import json
import sys
import unittest
import zipfile
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

from tests.support import isolated_home
from tools.ci import marketplace

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tests/integration/hermes"))
import activation_trace
import studio_timings

SHA = "a" * 40
ROOT_MANIFEST = dict(name="hermretro", version="1.2.3", requires_hermes=">=1.0.0")
STUDIO = dict(ROOT_MANIFEST, version="1.0.0", provides_tools=["chromatic_create"])


class Marketplace(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).base

    def test_listing_uses_the_root_and_pins_every_link(self):
        entry = marketplace.listing(SHA, ROOT_MANIFEST, STUDIO)
        self.assertEqual(entry["platforms"], ["linux", "macos"])
        self.assertEqual(entry["category"], "desktop")
        self.assertEqual(entry["version"], "1.2.3")
        self.assertEqual(entry["requires_hermes"], ">=1.0.0")
        self.assertEqual(entry["capabilities"]["provides_tools"], [])
        for url in [entry["docs_url"], *entry["screenshots"]]:
            self.assertIn(SHA, url)

    def test_disagreement_fails_before_creating_the_archive(self):
        with self.assertRaisesRegex(ValueError, "minimum"):
            marketplace.listing(SHA, ROOT_MANIFEST, dict(STUDIO, requires_hermes=">=1.0.1"))
        with self.assertRaisesRegex(ValueError, "requires_env"):
            marketplace.listing(SHA, dict(ROOT_MANIFEST, requires_env=[{}]), STUDIO)

    def test_packet_is_reproducible_and_never_overwrites_another_review(self):
        def blob(sha, name):
            self.assertEqual(sha, SHA)
            if name == "README.md":
                return b"### What HermRetro can access\nA disclosure\n</details>\nOther sections"
            return name.encode()

        with (
            patch.object(marketplace, "blob", blob),
            patch.object(marketplace, "manifests", return_value=(ROOT_MANIFEST, STUDIO)),
            patch.object(marketplace, "yaml_bytes", return_value=b"listing"),
        ):
            files = marketplace.packet(SHA, False)
        inventory = json.loads(files["studio-capabilities.json"])
        self.assertEqual(inventory["provides_tools"], STUDIO["provides_tools"])
        self.assertIn(b"Local rehearsal", files["PR.md"])
        self.assertIn(b"A disclosure", files["PR.md"])
        self.assertNotIn(b"Other sections", files["PR.md"])
        path = self.home / "candidate.zip"
        marketplace.archive(files, path)
        marketplace.archive(dict(reversed(list(files.items()))), path)
        with self.assertRaises(FileExistsError):
            marketplace.archive({"other": b"x"}, path)
        with zipfile.ZipFile(path) as bundle:
            self.assertEqual({name: bundle.read(name) for name in bundle.namelist()}, files)

    def test_final_refuses_unreleased_sdk_or_wrong_release_commit(self):
        from tools import release

        baseline = "b" * 40
        stable = json.dumps(dict(draft=False, prerelease=False, published_at="today"))
        with (
            patch.dict(sys.modules, {"release": release}),
            patch.object(release, "manifest", return_value="version: 1.2.3"),
        ):
            with patch.object(release, "sdk_baseline", side_effect=release.Stop("SDK absent")):
                with self.assertRaisesRegex(ValueError, "SDK absent"):
                    marketplace.release_checks(SHA, self.home)
            with patch.object(release, "sdk_baseline", return_value=baseline):
                for responses, reason in (
                    (["wrong"], "baseline checkout"),
                    ([baseline, json.dumps(dict(draft=True))], "published stable"),
                    ([baseline, stable, json.dumps(dict(sha="c" * 40))], "another commit"),
                ):
                    with (
                        patch.object(release, "run", side_effect=responses),
                        self.assertRaisesRegex(ValueError, reason),
                    ):
                        marketplace.release_checks(SHA, self.home)
                with patch.object(release, "run", side_effect=[baseline, stable, json.dumps(dict(sha=SHA))]) as run:
                    marketplace.release_checks(SHA, self.home)
                    self.assertEqual(run.call_count, 3)


class Performance(unittest.TestCase):
    @unittest.skipUnless(hasattr(sys, "monitoring"), "timing diagnostics require Python 3.12+")
    def test_trace_includes_worker_registration_without_recording_arguments(self):
        def bind(value):
            return value

        key = Path(bind.__code__.co_filename).name, bind.__name__
        output = io.StringIO()
        with patch.dict(activation_trace.PHASES, {key: "SDK binding"}), redirect_stdout(output):
            with ThreadPoolExecutor(max_workers=1) as pool, activation_trace.trace("test"):
                self.assertEqual(pool.submit(bind, "private argument").result(), "private argument")
        self.assertIn('"SDK binding"', output.getvalue())
        self.assertNotIn("private argument", output.getvalue())
        self.assertIsNone(sys.monitoring.get_tool(sys.monitoring.PROFILER_ID))

    def test_each_clock_has_a_warning_and_a_hard_limit(self):
        for phase, (target, limit) in studio_timings.LIMITS.items():
            with self.subTest(phase=phase), redirect_stdout(io.StringIO()) as log:
                studio_timings.measure(phase, target)
                self.assertNotIn("::warning::", log.getvalue())
                studio_timings.measure(phase, limit)
                self.assertIn("::warning::", log.getvalue())
                for value in (limit + 1, float("nan"), -1):
                    with self.assertRaisesRegex(SystemExit, phase):
                        studio_timings.measure(phase, value)
