import json
from unittest import mock

from backend.setup import first_run
from backend.system import paths
from backend.toolchain import first_run_store as store
from tests.backend.setup.test_first_run import FirstRunFixture


class SetupChecks(FirstRunFixture):
    def begin(self):
        return self.rpc({"action": "begin", "guided": True, "snapshot": self.rpc({})["snapshot"]})

    def setUp(self):
        super().setUp()
        started = self.create_selected_studio()
        self.args = {key: started[key] for key in ("session", "operation")}
        self.args["snapshot"] = self.rpc({})["snapshot"]
        self.sample = self.enterContext(mock.patch.object(first_run, "check_game"))
        self.assertEqual(self.rpc({**self.args, "action": "check_game"})["code"], "STUDIO_REQUIRED")
        self.enable_verification()
        store.save({**store.read(), "admitted": True})

    def check(self, **params):
        return self.rpc({**self.args, "action": "check_game", **params})

    def confirm(self, **params):
        return self.rpc({**self.args, "action": "verify", "model_confirmed": True, **params})

    def test_game_checks_can_finish_before_a_model_without_opening_build(self):
        self.assertEqual(self.confirm()["code"], "SETUP_CHANGED")
        self.assertEqual(self.finish_models(self.args)["code"], "SETUP_CHANGED")
        checked = self.check()
        self.assertTrue(checked["game_checked"])
        self.assertFalse(checked["completed"])
        self.assertEqual(checked["provider_decision"], "pending")
        self.assertTrue(self.rpc({})["game_checked"])
        self.assertFalse(self.rpc({})["build_ready"])
        self.assertEqual(self.confirm(operation="old")["code"], "SETUP_CHANGED")
        self.assertEqual(self.confirm()["state"], "ready")
        self.assertEqual(self.rpc({})["provider_decision"], "selected")
        self.assertNotIn("game_check", store.read())
        self.assertFalse(self.check()["ok"])
        self.doctor.assert_called_once_with({"probe": True})
        self.sample.assert_called_once_with()

    def test_guided_choice_round_trips_through_a_release_gateway(self):
        self.check()
        self.assertEqual(self.confirm()["provider_decision"], "selected")
        record = json.loads(store.record_path().read_text())
        self.assertEqual(record["provider_decision"], "skipped")
        self.assertTrue(record["guided_model_selected"])
        # Older gateways preserve optional fields while updating a record.
        store.save(record)
        self.assertEqual(self.rpc({})["provider_decision"], "selected")
        record.pop("guided_model_selected")
        store.save(record)
        self.assertEqual(self.rpc({})["provider_decision"], "skipped")

    def test_retry_is_bound_to_unchanged_operation_files_and_profile(self):
        self.assertEqual(self.check(snapshot="other")["code"], "SETUP_CHANGED")
        self.assertEqual(self.check(operation="old")["code"], "SETUP_CHANGED")
        self.doctor.assert_not_called()
        self.sample.side_effect = store.FirstRunError("PLAYTEST_FAILED", "No response")
        self.assertEqual(self.check()["code"], "PLAYTEST_FAILED")
        self.assertFalse(self.rpc({})["game_checked"])
        self.assertEqual(self.confirm()["code"], "SETUP_CHANGED")
        self.sample.side_effect = None
        self.assertTrue(self.check()["game_checked"])
        receipt = paths.setup_root() / "receipts/emulator.json"
        receipt.parent.mkdir()
        receipt.write_text("{}")
        self.assertFalse(self.rpc({})["game_checked"])
        self.assertEqual(self.confirm()["code"], "SETUP_CHANGED")
        self.assertTrue(self.check()["game_checked"])
        self.assertEqual(self.sample.call_count, 3)
        store.save({**store.read(), "operation": "1" * 16})
        self.assertFalse(self.rpc({})["game_checked"])
        self.assertEqual(self.confirm(operation="1" * 16)["code"], "SETUP_CHANGED")

    def test_incomplete_evidence_is_rechecked(self):
        store.save({**store.read(), "game_check": {"operation": self.args["operation"]}})
        self.assertFalse(self.rpc({})["game_checked"])
        self.assertEqual(self.confirm()["code"], "SETUP_CHANGED")
        self.assertTrue(self.check()["game_checked"])
        self.sample.assert_called_once_with()

    def test_replacement_during_sample_does_not_save_a_pass(self):
        self.sample.side_effect = lambda: store.save({**store.read(), "operation": "2" * 16})
        self.assertEqual(self.check()["code"], "SETUP_CHANGED")
        self.assertFalse(self.rpc({})["game_checked"])
        self.assertFalse(store.read()["completed"])

    def test_a_failed_dependency_never_launches_a_game(self):
        self.doctor.return_value["ready"]["play"] = False
        self.assertEqual(self.check()["state"], "repair")
        self.sample.assert_not_called()
        self.assertFalse(self.rpc({})["game_checked"])
