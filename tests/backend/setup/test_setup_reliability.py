import json
import time
from pathlib import Path
from unittest import mock

from backend.broker.lane import Denied
from backend.system import node_discovery, paths
from backend.toolchain import first_run_store as store, progress, recovery
from tests.backend.broker.test_install_recovery import bare_broker
from tests.backend.setup.test_first_run import FirstRunFixture


class Welcome(FirstRunFixture):
    def test_requirements_checked_again_before_consent(self):
        welcome = self.rpc({})
        self.assertIsNone(welcome["blocker"])
        for code, check in [
            (
                "NO_SPACE",
                mock.patch.object(
                    recovery, "free_space", return_value={"enough": False, "free_bytes": 42, "needed_bytes": 750000000}
                ),
            ),
            (
                "NODE_REQUIRED",
                mock.patch.object(node_discovery, "find_node", return_value={"ok": False, "required": "22"}),
            ),
            ("UNSUPPORTED_PLATFORM", mock.patch("backend.system.host_os.native_arch", return_value="unavailable")),
        ]:
            with self.subTest(code=code), check:
                self.assertEqual(self.rpc({})["blocker"]["code"], code)
                self.assertEqual(self.rpc({"action": "begin", "snapshot": welcome["snapshot"]})["code"], code)
                self.assertFalse(self.target.exists())
                self.assertIsNone(store.read())
        self.assertEqual(self.begin()["state"], "installing")

    def test_partial_is_not_a_reusable_cache(self):
        root = self.base / "stopped"
        for part in ["partial/abcd", "downloads/old.partial"]:
            file = root / part
            file.parent.mkdir(parents=True)
            file.write_bytes(b"fragment")
        self.assertEqual(recovery.free_space(root)["estimate"], "fresh")
        (root / "downloads" / "complete").write_bytes(b"archive")
        self.assertEqual(recovery.free_space(root)["estimate"], "reuse")

    def test_node_on_path_skips_the_other_stores(self):
        with (
            mock.patch.dict("os.environ", {"HERMRETRO_NODE": ""}),
            mock.patch.object(Path, "glob", side_effect=AssertionError("unnecessary scan")),
            mock.patch("shutil.which", return_value="/node"),
            mock.patch.object(node_discovery, "_node_stamp", return_value=(1,)),
            mock.patch.object(node_discovery, "_installed_node_version", return_value=(22, 1, 0)),
        ):
            self.assertTrue(node_discovery.find_node()["ok"])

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


class Reopen(FirstRunFixture):
    def setUp(self):
        super().setUp()
        start = self.create_selected_studio()
        store.save({**store.read(), "admitted": True})
        self.args = {"session": start["session"], "operation": start["operation"], "retry": True, "automatic": True}
        self.journal = {"state": "running", "broker": "old", "correlated": True, "run_id": start["operation"]}
        self.launch = self.enterContext(mock.patch("backend.broker.toolchain_install.threading.Thread.start"))

    def test_only_one_resumption_even_if_a_second_broker_exits(self):
        recovery.write_journal(self.journal)
        installer = bare_broker(None).installer
        self.assertTrue(installer.install_status()["resumable"])
        result = installer.first_run_install(self.args)
        self.assertNotEqual(result["operation"], self.args["operation"])
        self.assertTrue(store.read()["repair_paused"])
        other = bare_broker(None, "another-broker").installer
        with self.assertRaises(Denied):
            other.first_run_install(self.args)
        with self.assertRaises(Denied):
            other.first_run_install({**self.args, "operation": result["operation"]})
        self.launch.assert_called_once()

    def test_no_automatic_restart_after_pause_or_with_insufficient_evidence(self):
        for changed in [
            {"cancel_requested_at": 1},
            {"correlated": False},
            {"run_id": "other"},
            {"broker": None},
            {"state": "cancelled"},
        ]:
            with self.subTest(changed=changed), self.assertRaises(Denied):
                recovery.write_journal({**self.journal, **changed})
                bare_broker(None).installer.first_run_install(self.args)
        recovery.write_journal(self.journal)
        with mock.patch.object(recovery, "worker_left", return_value=True), self.assertRaises(Denied):
            bare_broker(None).installer.first_run_install(self.args)
        recovery.lock_path(paths.setup_root()).mkdir(parents=True)
        with self.assertRaises(Denied):
            bare_broker(None).installer.first_run_install(self.args)
        self.launch.assert_not_called()

    def test_temporary_network_errors_are_distinct_from_a_refused_download(self):
        for transient in [True, False]:
            result = {
                "structuredContent": {
                    "result": {
                        "components": [
                            {
                                "status": "failed",
                                "error": {"code": "DOWNLOAD_FAILED", "details": {"transient": transient}},
                            }
                        ]
                    }
                }
            }
            diagnosis = recovery.classify(result, self.base)
            self.assertEqual(diagnosis["code"], "NETWORK")
            self.assertEqual(bool(diagnosis.get("retry_network")), transient)
