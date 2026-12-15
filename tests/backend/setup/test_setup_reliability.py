from unittest import mock

from backend.broker.lane import Denied
from backend.system import node_discovery, paths
from backend.toolchain import first_run_store as store, recovery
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
