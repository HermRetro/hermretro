from unittest import mock

from backend.broker.lane import Denied
from backend.system import paths
from backend.toolchain import first_run_store as store
from tests.backend.broker.test_install_recovery import bare_broker
from tests.backend.setup.test_first_run import FirstRunFixture


class StagedSetup(FirstRunFixture):
    def setUp(self):
        super().setUp()
        start = self.create_selected_studio()
        self.args = {"session": start["session"], "operation": start["operation"], "snapshot": self.rpc({})["snapshot"]}
        self.enable_verification()
        store.save({**store.read(), "admitted": True})

    def choices(self):
        self.assertTrue(self.skip_providers(self.args)["ok"])
        self.assertTrue(self.rpc({"action": "skip_image", **self.args})["ok"])

    def probe(self):
        return self.rpc({"action": "verify_build", **self.args})

    def test_no_space_on_retry_preserves_admission_and_compiler(self):
        self.choices()
        self.assertTrue(self.probe()["build_ready"])
        installer = bare_broker(None).installer
        installer.state = {"state": "failed", "run_id": self.args["operation"]}
        before = store.read()
        space = {"enough": False, "free_bytes": 0, "needed_bytes": 1000000}
        with (
            mock.patch("backend.broker.install.toolchain.free_space", return_value=space),
            self.assertRaises(Denied) as refused,
        ):
            installer.first_run_install({**self.args, "retry": True})
        self.assertEqual(refused.exception.code, "NO_SPACE")
        self.assertEqual(store.read(), before)
        self.assertTrue(self.rpc({})["build_ready"])
        self.assertEqual(installer.first_run_install(self.args)["install"]["state"], "failed")

    def test_partial_verification_requires_choices_and_bound_operation(self):
        self.assertEqual(self.probe()["code"], "SETUP_CHANGED")
        self.doctor.assert_not_called()
        self.choices()
        self.assertEqual(self.rpc({**self.args, "operation": "old", "action": "verify_build"})["code"], "SETUP_CHANGED")
        self.doctor.assert_not_called()
        report = self.doctor.return_value
        report["components"] = report["components"][:4]
        report["ready"].pop("play")
        answer = self.probe()
        self.doctor.assert_called_once_with({"probe": True, "build_operation": self.args["operation"]})
        self.assertTrue(answer["build_ready"])
        self.assertEqual(answer["state"], "installing")
        self.assertFalse(answer["completed"])
        self.assertIsNone(store.read()["verified"])
        self.assertEqual(self.rpc({"action": "verify", **self.args})["code"], "VERIFY_UNAVAILABLE")

    def test_playtesting_files_do_not_invalidate_the_compiler(self):
        self.choices()
        self.assertTrue(self.probe()["build_ready"])
        receipts = paths.setup_root() / "receipts"
        receipts.mkdir()
        (receipts / "emulator.json").write_text("{}")
        self.assertTrue(self.rpc({})["build_ready"])
        self.assertEqual(self.doctor.call_count, 1)
        (receipts / "gbdk.json").write_text("{}")
        self.assertFalse(self.rpc({})["build_ready"])

    def test_full_verification_preserves_only_a_healthy_compiler_and_finishes_once(self):
        self.choices()
        self.assertTrue(self.probe()["build_ready"])
        report = self.doctor.return_value
        report["ready"]["play"] = False
        failed = self.rpc({"action": "verify", **self.args})
        self.assertTrue(failed["build_ready"])
        self.assertEqual(failed["state"], "repair")
        report["components"][2]["probe"] = "fail"
        self.assertFalse(self.rpc({"action": "verify", **self.args})["build_ready"])
        report["components"][2]["probe"] = "pass"
        report["ready"]["play"] = True
        self.assertEqual(self.rpc({"action": "verify", **self.args})["state"], "ready")
        self.assertNotIn("build_verified", store.read())
        self.assertEqual(self.probe()["code"], "SETUP_CHANGED")

    def test_play_failure_before_the_first_compiler_probe_keeps_build_available(self):
        self.choices()
        self.doctor.return_value["ready"]["play"] = False
        answer = self.rpc({"action": "verify", **self.args})
        self.assertEqual(answer["state"], "repair")
        self.assertTrue(answer["build_ready"])

    def test_changed_operation_during_probe_cannot_grant_access(self):
        self.choices()

        def replace_operation(_params):
            store.save({**store.read(), "operation": "b" * 16})
            return self.doctor.return_value

        self.doctor.side_effect = replace_operation
        self.assertEqual(self.probe()["code"], "SETUP_CHANGED")
        self.assertFalse(self.rpc({})["build_ready"])

    def test_completed_studio_rechecks_full_receipts_without_an_extra_compiler_read(self):
        self.choices()
        verify = {"action": "verify", **self.args}
        self.assertEqual(self.rpc(verify)["state"], "ready")

        def replace_receipt(_params):
            receipts = paths.setup_root() / "receipts"
            receipts.mkdir(exist_ok=True)
            (receipts / "gbdk.json").write_text("{}")
            return self.doctor.return_value

        self.doctor.side_effect = replace_receipt
        with mock.patch.object(store, "tool_identity", wraps=store.tool_identity) as identity:
            self.assertEqual(self.rpc(verify)["code"], "SETUP_CHANGED")
        self.assertNotIn(mock.call(build_only=True), identity.call_args_list)
        self.assertEqual(identity.call_args_list.count(mock.call(build_only=False)), 2)
        self.assertEqual(self.rpc({})["state"], "repair")
