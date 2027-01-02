import json
import os
import shutil
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace
from unittest import mock

from backend import toolchain
from backend.setup.first_run_rpcs import rpc_first_run
from backend.broker.client import ConnectionLost
from backend.broker.lane import Denied
from backend.hermes import host
from backend.setup import first_run
from backend.setup.profile import first_run_profile, studio_profile
from backend.toolchain import first_run_store as store
from backend.system import flags, paths
from tests.backend.broker.test_install_recovery import bare_broker
from tests.backend.setup.studio_fixture import StudioFixture
from tests.support import FakeBrokerClient, throwaway_deps


class FirstRunFixture(StudioFixture):
    """A first-run handler on the studio fixture, answering from the installing profile."""

    def setUp(self):
        super().setUp()
        self.enterContext(throwaway_deps(self.base))
        self.enterContext(mock.patch.object(toolchain, "free_space", return_value={"enough": True}))
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", return_value=self.target))
        self.doctor = mock.Mock(side_effect=AssertionError("unexpected engine probe"))
        self.ensure = mock.Mock(side_effect=AssertionError("unexpected broker start"))
        self.ctx = SimpleNamespace(profile_name="work")
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)

    def begin(self):
        return self.rpc({"action": "begin", "snapshot": self.rpc({})["snapshot"]})

    def create_selected_studio(self):
        start = self.begin()
        with (
            mock.patch.object(
                studio_profile.hermes_api,
                "prepare_profile",
                side_effect=self.prepare_profile,
            ) as prepare,
        ):
            first_run_profile.create(self.target, start["session"], run=self.run_command)
            first_run_profile.create(self.target, start["session"], run=self.run_command)
            self.assertEqual(prepare.call_count, 1)
            self.finish()  # Build and update repair honor the profile's provider policy too.
        return start

    def finish_models(self, args):
        return self.rpc({"action": "finish_models", "operation": self.rpc({})["operation"], **args})

    def enable_verification(self, *, player=True):
        if player:
            self.enterContext(
                mock.patch.object(toolchain.player_runtime, "verified", return_value=("vendor", b"verified"))
            )
        paths.setup_root().mkdir(parents=True, exist_ok=True)
        self.ctx.profile_name = "hermretro"
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)
        self.doctor.side_effect = None
        self.doctor.return_value = {
            "ok": True,
            "ready": {"play": True, "projectBuild": True},
            "setup_root": str(paths.setup_root()),
            "components": [
                {"id": name, "probe": "pass", "status": "ready"}
                for name in ("node", "runtime", "cli", "gbdk", "python", "pyboy", "pillow")
            ],
        }


class FirstRun(FirstRunFixture):
    def test_managed_setup_defers_all_downloads_and_can_finish_with_only_a_player(self):
        opened = self.rpc({})
        self.assertEqual(len(opened["engine_catalog"]), 2)
        begin = self.rpc({"action": "begin", "snapshot": opened["snapshot"], "choose_engines": True, "guided": True})
        self.assertTrue(begin["choosing_engines"])
        self.assertFalse(begin["prepare_tools"])
        args = {key: begin[key] for key in ("operation", "session", "snapshot")}
        self.assertFalse(self.rpc({"action": "install", **args})["ok"])
        with mock.patch.object(self, "begin", return_value=begin):
            self.create_selected_studio()
        args["snapshot"] = self.rpc({})["snapshot"]
        self.assertFalse(self.rpc({"action": "engines", "ids": [], **args})["ok"])
        self.ctx.profile_name = "hermretro"
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)
        self.assertFalse(self.rpc({"action": "engines", "ids": [], **args, "operation": "other"})["ok"])
        ready = self.rpc({"action": "engines", "ids": [], **args})
        self.assertTrue(ready["ok"], ready)
        self.assertEqual(ready["state"], "ready")
        self.assertTrue(ready["play_only"])
        self.assertEqual(self.rpc({})["state"], "ready")
        self.assertFalse(self.rpc({"action": "engines", "ids": [], **args})["ok"])
        self.doctor.assert_not_called()
        self.ensure.assert_not_called()

    def fresh_profile(self, writer):
        start = self.begin()
        with (
            mock.patch.object(
                studio_profile.hermes_api,
                "prepare_profile",
                side_effect=self.prepare_profile,
            ),
            mock.patch.object(studio_profile.hermes_api, "seed_profile_config", side_effect=writer),
        ):
            first_run_profile.create(self.target, start["session"], run=self.run_command)
        return start

    def test_grouped_defaults_before_any_repair(self):
        def write(target, defaults):
            self.assertFalse(self.target.exists())
            for key, value in defaults.items():
                studio_profile.hermes_api.write_profile_config_key(target, key, value)
            return True

        start = self.fresh_profile(write)
        config = self.read_config(self.target)
        self.assertEqual([args for _, args in self.commands], [("plugins", "enable", paths.PLUGIN_ID)])
        self.assertEqual(config["agent"], {"disabled_toolsets": list(studio_profile.DISABLED_TOOLSETS)})
        self.assertNotIn("approvals", config)
        self.assertIs(config["curator"]["enabled"], False)
        self.assertIs(config["auxiliary"]["background_review"]["enabled"], False)
        self.assertIs(config["memory"]["memory_enabled"], False)
        self.assertIs(config["memory"]["user_profile_enabled"], False)
        self.assertEqual(config["compression"]["threshold_tokens"], 300000)
        self.assertEqual(config["terminal"]["cwd"], str(self.target / studio_profile.WORKSPACE))
        marker = json.loads((self.target / studio_profile.MARKER).read_text())
        self.assertEqual(marker["setup_session"], start["session"])

    def test_missing_writer_still_publishes_without_waiting_for_gateway_discovery(self):
        api = studio_profile.hermes_api
        with mock.patch.object(api, "_services", None):
            start = self.fresh_profile(api.seed_profile_config)
        self.profile_command.assert_not_called()
        self.assertEqual(
            self.read_config(self.target)["memory"], {"memory_enabled": False, "user_profile_enabled": False}
        )
        self.assertEqual(
            json.loads((self.target / studio_profile.MARKER).read_text())["setup_session"], start["session"]
        )

    def test_cli_fallback_leaves_approvals_to_hermes(self):
        def fallback(_target, defaults):
            self.assertFalse(any(key.startswith("approvals") for key in defaults))
            return False

        self.fresh_profile(fallback)
        settings = [args[2] for _, args in self.commands if args[:2] == ("config", "set")]
        self.assertIn("curator.enabled", settings)
        self.assertFalse(any(key.startswith("approvals") for key in settings))

    def test_a_successful_writer_that_saved_nothing_cannot_publish(self):
        with self.assertRaisesRegex(studio_profile.StudioProfileError, "agent.disabled_toolsets"):
            self.fresh_profile(lambda *_: True)
        self.assertFalse(self.target.exists())
        self.profile_command.assert_not_called()

    def test_cli_fallback_also_checks_persisted_settings(self):
        with mock.patch.dict(self.KEPT_SETTINGS, {**self.KEPT_SETTINGS, "curator.enabled": lambda _: True}):
            with self.assertRaisesRegex(studio_profile.StudioProfileError, "curator.enabled"):
                self.fresh_profile(lambda *_: False)
        self.assertFalse(self.target.exists())
        self.profile_command.assert_not_called()

    def test_memory_settings_due_before_seeding_require_boolean_false(self):
        def write(target, defaults):
            for key, value in defaults.items():
                studio_profile.hermes_api.write_profile_config_key(target, key, value)
            studio_profile.hermes_api.write_profile_config_key(target, "memory.memory_enabled", True)
            return True

        with self.assertRaisesRegex(studio_profile.StudioProfileError, "memory.memory_enabled"):
            self.fresh_profile(write)
        self.assertFalse(self.target.exists())
        self.profile_command.assert_not_called()

    def test_linked_staging_config_stops_before_the_first_command(self):
        outside = self.base / "outside"
        outside.write_text("{}")

        def prepare(staging, **kwargs):
            (staging / "config.yaml").symlink_to(outside)

        with mock.patch.object(self, "prepare_profile", prepare), self.assertRaisesRegex(ValueError, "private studio"):
            self.fresh_profile(lambda *_: False)
        self.assertFalse(self.commands)
        self.assertFalse(self.target.exists())
        self.assertEqual(outside.read_text(), "{}")

    def test_remote_backend_never_defaults_to_a_local_write(self):
        api = studio_profile.hermes_api
        with (
            mock.patch.dict(os.environ, HERMES_CONFIG_BACKEND="remote"),
            mock.patch.object(api.profile_config, "patch") as write,
        ):
            self.assertFalse(api.seed_profile_config(self.target, {"curator.enabled": False}))
            write.assert_not_called()

    def test_failed_grouped_write_does_not_publish(self):
        with self.assertRaisesRegex(OSError, "failed write"):
            self.fresh_profile(OSError("failed write"))
        self.assertFalse(self.target.exists())
        self.profile_command.assert_not_called()

    def test_managed_defaults_fall_back_to_cli_before_writing(self):
        managed = mock.Mock()
        self.enterContext(mock.patch.object(studio_profile.hermes_api, "_services", SimpleNamespace(policy=managed)))
        defaults = {"curator.enabled": False}
        with mock.patch.object(studio_profile.hermes_api.profile_config, "patch") as write:
            for managed.is_managed.return_value in (True, None):
                self.assertFalse(studio_profile.hermes_api.seed_profile_config(self.target, defaults))
            write.assert_not_called()
            managed.is_managed.return_value = False
            # Only the local file backend has no additional per-profile key locks.
            with mock.patch.dict("os.environ", HERMES_CONFIG_BACKEND="remote"):
                self.assertFalse(studio_profile.hermes_api.seed_profile_config(self.target, defaults))
                write.assert_not_called()
            self.assertTrue(studio_profile.hermes_api.seed_profile_config(self.target, defaults))
            write.assert_called_once_with(self.target, defaults)
            write.side_effect = ImportError("inside a write")
            with self.assertRaisesRegex(ImportError, "inside a write"):
                studio_profile.hermes_api.seed_profile_config(self.target, defaults)

    def test_old_pending_setup_is_settled_without_replaying_an_import(self):
        record = store.new(self.target, "before", legacy=False)
        record.update(
            completed=True,
            image_decision="pending",
            provider_before="legacy",
            provider_visit="old",
            provider_import={"connections": ["old"]},
            profile=None,
            deletion=None,
            deletion_path=str(self.target),
        )
        store.record_path().parent.mkdir(parents=True, exist_ok=True)
        store.save(record)
        current = store.read()
        self.assertEqual(current["provider_decision"], "legacy")
        self.assertEqual(current["image_decision"], "skipped")
        self.assertTrue(current["completed"])
        self.assertNotIn("provider_import", current)
        self.assertNotIn("provider_visit", current)

    def test_replayed_begin_does_not_queue_behind_activation(self):
        started = self.begin()
        with mock.patch.object(first_run.profile_publication, "lock_profiles", side_effect=AssertionError("blocked")):
            self.assertEqual(self.begin(), started)
        self.created()
        self.assertFalse(self.rpc({"action": "begin", "snapshot": started["snapshot"]})["ok"])

    def test_draft_flags_are_available_before_the_studio_is_ready(self):
        self.assertEqual(self.rpc({})["flags"], [])
        with mock.patch.object(flags, "read", return_value=flags.Selection(("guided",))):
            self.assertEqual(self.begin()["flags"], ["guided"])
        self.doctor.assert_not_called()
        self.ensure.assert_not_called()

    def test_status_has_no_side_effects_and_begin_is_replayable(self):
        opened = self.rpc({})
        self.assertEqual(opened["state"], "welcome")
        self.assertGreater(opened["manifest"]["bytes"], 0)
        self.assertFalse(paths.hermretro_home().exists())
        self.assertFalse(self.target.exists())
        with ThreadPoolExecutor(4) as pool:
            replies = list(pool.map(lambda _: self.begin(), range(4)))
        self.assertEqual(len({item["session"] for item in replies}), 1)
        self.assertEqual(replies[0]["state"], "installing")
        self.assertEqual(self.rpc({})["operation"], replies[0]["operation"])
        self.assertFalse(self.target.exists())
        self.doctor.assert_not_called()
        self.ensure.assert_not_called()

    def test_session_and_replacements_are_private(self):
        self.begin()
        path = store.record_path()
        self.assertEqual(path.parent.stat().st_mode & 0o777, 0o700)
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)
        with store.locked():
            store.save(store.read())
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)

    def test_unreadable_record_or_foreign_profile_cannot_begin_or_verify(self):
        self.created("An unrelated profile")
        self.ctx.profile_name = "hermretro"
        self.assertEqual(self.rpc({})["state"], "conflict")
        self.assertFalse(self.begin()["ok"])
        self.assertFalse(self.rpc({"action": "verify"})["ok"])
        with store.locked():
            store.record_path().write_text("{")
        self.assertEqual(self.rpc({})["code"], "STATE_UNAVAILABLE")

    def test_new_profile_skips_inheritance_and_can_complete_after_route_and_probe(self):
        start = self.create_selected_studio()
        self.assertEqual(self.rpc({})["state"], "installing")
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertEqual(self.rpc({"action": "verify", **args})["code"], "STUDIO_REQUIRED")
        self.assertTrue(self.finish_models(args)["ok"])
        self.enable_verification()
        self.doctor.reset_mock()
        self.assertEqual(self.rpc({"action": "verify", "operation": "other", **args})["code"], "SETUP_CHANGED")
        self.doctor.assert_not_called()
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "ready")
        self.assertEqual(self.rpc({})["state"], "ready")
        paths.setup_root().rename(self.base / "old-tools")
        self.assertEqual(self.rpc({})["state"], "repair")
        self.assertTrue(store.read()["completed"])

    def test_clearing_redundant_download_keeps_verified_studio_ready_without_reading_player(self):
        import hashlib

        self.finish(create=True)
        self.enable_verification(player=False)
        body = b"expected player"
        digest = hashlib.sha256(body).hexdigest()
        with mock.patch.object(toolchain.player_runtime, "WASM_SHA", digest):
            root = paths.setup_root()
            vendor = root / "toolchain/.local/vendor/gb-studio/appData/wasm/binjgb/binjgb.wasm"
            cache = root / "downloads" / (digest + "-binjgb.wasm")
            for file in (vendor, cache):
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_bytes(body)
            answer = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
            self.assertEqual(answer["state"], "ready")
            cache.unlink()
            with mock.patch.object(toolchain.player_runtime, "verified", side_effect=AssertionError):
                self.assertEqual(self.rpc({})["state"], "ready")
                vendor.unlink()
                self.assertEqual(self.rpc({})["state"], "repair")

    def test_legacy_app_needs_a_verified_player_before_admission_and_after_cache_loss(self):
        import hashlib

        self.finish(create=True)
        self.enable_verification(player=False)
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        root = paths.setup_root()
        app = root / "toolchain/.local/apps/GB Studio.app/Contents/Resources/app"
        runtime = app / "appData/wasm/binjgb/binjgb.wasm"
        runtime.parent.mkdir(parents=True)
        runtime.write_bytes(b"another version")
        body = b"expected player"
        digest = hashlib.sha256(body).hexdigest()
        with mock.patch.object(toolchain.player_runtime, "WASM_SHA", digest):
            repair = self.rpc(verify)
            self.assertEqual(repair["state"], "repair")
            verify["session"] = repair["session"]
            cache = root / "downloads" / (digest + "-binjgb.wasm")
            self.assertFalse(cache.exists())
            cache.parent.mkdir(exist_ok=True)
            cache.write_bytes(body)
            self.assertEqual(self.rpc(verify)["state"], "ready")
            cache.unlink()
            self.assertEqual(self.rpc({})["state"], "repair")
            runtime.write_bytes(body)
            self.assertEqual(self.rpc(verify)["state"], "ready")
            runtime.unlink()
            self.assertEqual(self.rpc({})["state"], "repair")

    def test_legacy_installs_require_probe_and_a_replacement_profile_is_detected(self):
        self.finish(create=True)
        marker = self.target / studio_profile.MARKER
        data = json.loads(marker.read_text())
        data = {key: data[key] for key in ("made_by", "version", "from_profile", "at", "disabled_toolsets")}
        marker.write_text(json.dumps(data))
        self.assertEqual(self.rpc({})["state"], "verify")
        self.enable_verification()
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        self.doctor.return_value["components"][-1]["probe"] = "fail"
        self.assertEqual(self.rpc(verify)["state"], "repair")
        self.assertEqual(self.rpc({})["state"], "repair")
        verify["session"] = store.read()["session"]
        self.doctor.return_value["components"][-1]["probe"] = "pass"
        self.assertEqual(self.rpc(verify)["state"], "ready")
        original = self.base / "archived"
        self.target.rename(original)
        shutil.copytree(original, self.target, symlinks=True)
        self.assertNotEqual(self.rpc({})["state"], "ready")

    def test_deletion_fences_delayed_profile_and_broker_requests(self):
        start = self.begin()
        deleted = studio_profile.hermes_api.profile_tombstone(self.target)
        deleted.parent.mkdir(parents=True)
        deleted.touch()
        with self.assertRaises(store.FirstRunError):
            with store.admission(start["session"], start["operation"]):
                self.fail("stale admission")
        self.assertFalse(self.rpc({"action": "profile", "session": start["session"]})["ok"])
        self.assertFalse(self.target.exists())

    def test_install_is_admitted_while_profile_activation_is_outstanding(self):
        start = self.begin()
        args = {key: start[key] for key in ("session", "operation", "snapshot")}
        self.ensure.side_effect = None
        self.ensure.return_value = FakeBrokerClient(bare_broker(None).control)

        def activate(target, *commands):
            if commands[:2] == ("plugins", "enable"):
                self.assertFalse(self.target.exists())
                reply = self.rpc({"action": "install", **args})
                self.assertEqual(reply["install"]["run_id"], start["operation"])
            self.run_command(target, *commands)

        with mock.patch("backend.broker.toolchain_install.threading.Thread.start") as launch:
            first_run_profile.create(self.target, start["session"], run=activate)
            self.assertTrue(self.rpc({})["admitted"])
            self.assertEqual(self.rpc({"action": "install", **args})["install"]["run_id"], start["operation"])
            launch.assert_called_once()

    def test_guided_profile_publishes_without_reading_the_installing_profile(self):
        start = self.rpc({"action": "begin", "guided": True, "snapshot": self.rpc({})["snapshot"]})
        with (
            mock.patch.object(host, "profile_home", side_effect=AssertionError("read the installing profile")),
            mock.patch.object(studio_profile, "run_hermes", self.run_command),
        ):
            published = self.rpc({"action": "profile", "session": start["session"]})
        self.assertEqual(published.get("profile_state"), "owned", published)
        self.assertEqual(self.commands[0][1], ("plugins", "enable", paths.PLUGIN_ID))
        marker = first_run_profile.marker_at(self.target)
        self.assertEqual(marker["from_profile"], "hermretro")
        self.assertEqual(marker["setup_session"], start["session"])

    def test_early_worker_survives_activation_failure_and_profile_publication(self):
        start = self.begin()
        self.assertTrue(start["prepare_tools"])
        args = {key: start[key] for key in ("session", "operation", "snapshot")}
        install = {"action": "install", **args}
        for key in args:
            self.assertEqual(self.rpc({**install, key: "different"})["code"], "SETUP_CHANGED")
        self.ensure.assert_not_called()
        broker = bare_broker(None)
        self.ensure.side_effect = None
        self.ensure.return_value = FakeBrokerClient(broker.control)
        with mock.patch("backend.broker.toolchain_install.threading.Thread.start") as launch:
            self.assertEqual(self.rpc(install)["install"]["run_id"], start["operation"])
            self.assertFalse(self.target.exists())
            self.assertEqual(self.rpc({"action": "finish_models", **args})["code"], "SETUP_CHANGED")
            self.assertEqual(self.rpc({"action": "verify_build", **args})["code"], "STUDIO_REQUIRED")
            with self.assertRaises(OSError):
                first_run_profile.create(self.target, start["session"], run=mock.Mock(side_effect=OSError))
            self.assertTrue(self.rpc({})["admitted"])
            self.assertEqual(self.rpc(install)["install"]["state"], "running")
            first_run_profile.create(self.target, start["session"], run=self.run_command)
            owned = self.rpc({})
            self.assertFalse(owned["prepare_tools"])
            self.assertTrue(owned["admitted"])
            self.assertEqual(owned["operation"], start["operation"])
            self.assertEqual(owned["profile_state"], "owned")
            self.assertEqual(self.rpc(install)["install"]["run_id"], start["operation"])
            launch.assert_called_once()

    def test_recreating_a_deleted_studio_publishes_before_admission(self):
        deleted = studio_profile.hermes_api.profile_tombstone(self.target)
        deleted.parent.mkdir(parents=True)
        deleted.touch()
        start = self.begin()
        self.assertFalse(start["prepare_tools"])
        args = {key: start[key] for key in ("session", "operation", "snapshot")}
        self.assertEqual(self.rpc({"action": "install", **args})["code"], "SETUP_CHANGED")
        self.ensure.assert_not_called()

    def test_lost_worker_reply_attaches_only_to_the_accepted_operation(self):
        start = self.begin()
        broker = bare_broker(None)
        request = {"op": "first_run_install", "session": start["session"], "operation": start["operation"]}
        with mock.patch("backend.broker.toolchain_install.threading.Thread.start") as launch:
            running = broker.control(request)["install"]
            self.assertEqual(running["run_id"], start["operation"])
            broker.installer.state["state"] = "done"
            self.assertEqual(broker.control(request)["install"]["state"], "done")
            launch.assert_called_once()

    def test_failed_probe_invalidates_health_but_preserves_completion(self):
        self.finish(create=True)
        self.enable_verification()
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        first = self.rpc(verify)
        self.assertEqual(first["state"], "ready")
        verify["session"] = first["session"]
        self.doctor.return_value["components"][-1]["probe"] = "fail"
        self.assertEqual(self.rpc(verify)["state"], "repair")
        self.assertEqual(self.rpc({})["state"], "repair")
        self.assertTrue(store.read()["completed"])

    def test_external_install_cannot_be_claimed_or_retried_by_onboarding(self):
        start = self.begin()
        broker = bare_broker(None)
        broker.installer.state = {"state": "running", "run_id": "external"}
        with self.assertRaises(Denied) as refused:
            broker.control({"op": "first_run_install", "session": start["session"], "operation": start["operation"]})
        self.assertEqual(refused.exception.code, "OPERATION_IN_PROGRESS")
        self.assertFalse(store.read()["admitted"])
        self.assertEqual(broker.installer.state["run_id"], "external")

    def test_restart_after_durable_admission_before_worker_requires_explicit_retry(self):
        start = self.begin()
        with store.admission(start["session"], start["operation"]) as claim:
            claim["admitted"] = True
            store.save(claim)
        broker = bare_broker(None, generation="after-restart")
        request = {"op": "first_run_install", "session": start["session"], "operation": start["operation"]}
        with mock.patch("backend.broker.toolchain_install.threading.Thread.start") as launch:
            self.assertEqual(broker.control(request)["install"]["state"], "interrupted")
            launch.assert_not_called()
            retried = broker.control({**request, "retry": True})
            self.assertNotEqual(retried["operation"], start["operation"])
            self.assertEqual(retried["operation"], self.rpc({})["operation"])
            launch.assert_called_once()

    def test_first_run_uses_lexical_parent_and_can_recover_a_publication(self):
        profiles = self.target.parent
        relocated = self.base / "another-place"
        profiles.rename(relocated)
        profiles.symlink_to(relocated, target_is_directory=True)
        start = self.create_selected_studio()
        self.assertTrue(all(folder.parent == profiles for folder, _ in self.commands))
        # Simulate publication winning but the final record write being lost.
        with store.locked():
            record = store.read()
            record["profile"] = None
            store.save(record)
        self.assertEqual(self.rpc({})["state"], "recover")
        self.assertEqual(self.rpc({"action": "profile", "session": start["session"]})["state"], "installing")

    def test_old_page_can_create_a_new_studio_after_deletion(self):
        self.create_selected_studio()
        self.target.rename(self.base / "removed")
        deleted = studio_profile.hermes_api.profile_tombstone(self.target)
        deleted.parent.mkdir(exist_ok=True)
        deleted.touch()
        self.assertTrue(self.finish(create=True)["ok"])
        self.assertEqual(self.rpc({})["state"], "verify")
        self.enable_verification()
        view = self.rpc({})
        self.assertEqual(
            self.rpc({"action": "verify", "session": view["session"], "snapshot": view["snapshot"]})["state"], "ready"
        )

    def test_studio_with_its_own_installed_copy_verifies_on_that_route(self):
        self.finish(create=True)
        installed = self.target / "plugins" / paths.PLUGIN_ID
        self.assertTrue(installed.is_symlink())
        installed.unlink()
        installed.mkdir()
        (installed / "plugin.yaml").write_text("name: hermretro")
        self.enable_verification()
        args = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        self.assertEqual(self.rpc(args)["code"], "STUDIO_REQUIRED")
        with mock.patch.object(paths, "PLUGIN_ROOT", installed):
            self.assertEqual(self.rpc(args)["state"], "ready")
            self.assertIs(self.rpc({})["private_experiments"], True)
        self.assertEqual(self.rpc({})["state"], "connect")

    def test_in_place_tool_change_invalidates_readiness_and_fences_old_probe(self):
        self.finish(create=True)
        self.enable_verification()
        header = paths.setup_root() / "toolchain/.local/gbdk/include/gbdk/version.h"
        header.parent.mkdir(parents=True)
        header.write_text("version one")
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        completed = self.rpc(verify)
        self.assertEqual(completed["state"], "ready")
        header.write_text("version two")
        self.assertEqual(self.rpc({})["state"], "repair")

        def remove_during_probe(_params):
            header.unlink()
            return self.doctor.return_value

        self.doctor.side_effect = remove_during_probe
        self.assertEqual(self.rpc({**verify, "session": completed["session"]})["code"], "SETUP_CHANGED")

    def test_failed_probe_allows_explicit_repair_of_finished_installer(self):
        start = self.create_selected_studio()
        self.enable_verification()
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertTrue(self.finish_models(args)["ok"])
        self.doctor.return_value["ready"]["play"] = False
        self.doctor.return_value["components"][-1]["status"] = "broken"
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "repair")
        self.assertEqual(self.rpc({})["state"], "repair")
        with store.admission(start["session"], start["operation"]) as record:
            record["admitted"] = True
            store.save(record)
        broker = bare_broker(None)
        broker.installer.state = {"state": "done", "run_id": start["operation"]}
        with mock.patch("backend.broker.toolchain_install.threading.Thread.start") as launch:
            retried = broker.control(
                {"op": "first_run_install", "session": start["session"], "operation": start["operation"], "retry": True}
            )
            self.assertEqual(retried["install"]["state"], "running")
            self.assertNotEqual(retried["operation"], start["operation"])
            launch.assert_called_once()

        self.assertEqual(self.rpc({})["state"], "installing")
        new_run = {"session": start["session"], "operation": retried["operation"]}
        self.ensure.side_effect = None
        self.ensure.return_value = FakeBrokerClient(broker.control)
        self.assertEqual(self.rpc({"action": "install", **new_run})["install"]["state"], "running")
        self.assertEqual(self.verify_through_broker(broker, args)["code"], "INSTALL_IN_PROGRESS")
        broker.installer.state["state"] = "done"
        broker.installer.prepare_lock.release()  # the stubbed worker has finished
        self.assertEqual(self.rpc({"action": "install", **new_run})["install"]["state"], "done")
        with self.assertRaises(Denied) as rejected:
            broker.control({"op": "first_run_install", "retry": True, **new_run})
        self.assertEqual(rejected.exception.code, "INSTALL_UNCONFIRMED")
        self.doctor.return_value["ready"]["play"] = True
        self.doctor.return_value["components"][-1]["status"] = "ready"
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "ready")

    def test_legacy_link_repair_is_distinct_from_tool_repair(self):
        self.finish(create=True)
        plugin = self.target / "plugins" / paths.PLUGIN_ID
        self.assertTrue(plugin.is_symlink())
        plugin.unlink()
        plugin.symlink_to(self.base / "removed-installation")
        self.assertEqual(self.rpc({})["state"], "repair_profile")
        self.assertTrue(self.finish()["ok"])
        self.assertEqual(self.rpc({})["state"], "verify")

    def test_repair_from_installing_profile_requires_the_current_owned_studio(self):
        profiles = self.target.parent
        relocated = profiles.with_name("relocated")
        profiles.rename(relocated)
        profiles.symlink_to(relocated, target_is_directory=True)
        self.finish(create=True)
        view = self.rpc({})
        self.assertEqual(view["state"], "verify")
        repair = {"action": "repair_profile", "snapshot": view["snapshot"]}
        caller = profiles / "other"
        caller.mkdir()
        (caller / ".env").write_text("OPENAI_API_KEY=other-test-key\n")
        studio_env = self.target / ".env"
        studio_env.write_text("OPENAI_API_KEY=studio-test-key\n")
        marker = self.target / studio_profile.MARKER
        original_source = json.loads(marker.read_text())["from_profile"]
        with (
            mock.patch.object(studio_profile, "run_hermes", self.run_command),
            mock.patch.object(host, "data_dir", return_value=caller / "data" / "hermretro"),
        ):
            self.commands.clear()
            self.assertEqual(self.rpc({**repair, "snapshot": "stale"})["code"], "SETUP_CHANGED")
            self.assertFalse(self.commands)
            self.assertTrue(self.rpc(repair)["ok"])
            self.assertIn(("plugins", "enable", "hermretro"), [args for _, args in self.commands])
            self.assertTrue(all(path.parent == profiles for path, _ in self.commands))
            self.assertEqual(studio_env.read_text(), "OPENAI_API_KEY=studio-test-key\n")
            self.assertEqual(json.loads(marker.read_text())["from_profile"], original_source)

    def test_toolchain_reset_before_adoption_preserves_the_explicit_pause(self):
        from backend.setup.reset import parts as reset

        self.finish(create=True)
        self.assertEqual(self.rpc({})["state"], "verify")
        self.assertIsNone(store.read())
        with throwaway_deps(paths.hermretro_home()):
            self.assertTrue(reset.clear("toolchain", self.home, [])["ok"])
            paused = self.rpc({})
            self.assertEqual(paused["state"], "repair")
            self.assertTrue(paused["repair_paused"])
            self.enable_verification()
            self.doctor.return_value["ready"]["play"] = False
            after = self.rpc({"action": "verify", "snapshot": paused["snapshot"], "session": paused["session"]})
            self.assertEqual(after["state"], "repair")
            self.assertTrue(after["repair_paused"])
            self.assertEqual(after["session"], paused["session"])

    def test_changed_tools_in_a_completed_studio_can_be_repaired_once_before_reverification(self):
        self.finish(create=True)
        self.enable_verification()
        view = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
        paths.setup_root().rename(self.base / "removed-toolchain")
        self.assertEqual(self.rpc({})["state"], "repair")
        broker = bare_broker(None)
        self.ensure.side_effect = None
        self.ensure.return_value = FakeBrokerClient(broker.control)
        action = {"session": view["session"], "operation": view["operation"]}
        with mock.patch("backend.broker.toolchain_install.threading.Thread.start") as launch:
            self.assertEqual(self.rpc({"action": "retry_install", **action})["install"]["state"], "running")
            self.assertTrue(store.read()["completed"])
            self.assertEqual(self.rpc({})["state"], "installing")
            broker.installer.state["state"] = "done"
            broker.installer.prepare_lock.release()
            self.assertEqual(self.rpc({"action": "install", **action})["install"]["state"], "done")
            with self.assertRaises(Denied):
                broker.control({"op": "first_run_install", "retry": True, **action})
            launch.assert_called_once()

    def verify_through_broker(self, broker, args):
        def request(message):
            try:
                return broker.control(message)
            except Denied as denial:
                return {"ok": False, "denied": {"code": denial.code, "message": str(denial)}}

        client = FakeBrokerClient(request)
        with mock.patch.object(host, "ensure_broker", return_value=client):
            return rpc_first_run(self.ctx)({"action": "verify", **args})

    def test_verification_waits_for_an_install_that_predates_first_run(self):
        self.finish(create=True)
        self.enable_verification()
        args = {"snapshot": self.rpc({})["snapshot"]}
        engine = mock.Mock()
        broker = bare_broker(engine)
        with mock.patch("backend.broker.toolchain_install.threading.Thread.start"):
            broker.installer.start_install()  # the legacy Setup page
        self.assertEqual(self.verify_through_broker(broker, args)["code"], "INSTALL_IN_PROGRESS")
        self.assertEqual(self.rpc({})["state"], "verify")
        self.assertIsNone(store.read())
        engine.call_tool.assert_not_called()
        broker.installer.state["state"] = "done"
        broker.installer.prepare_lock.release()
        with broker.installer.prepare_lock:  # a chat preparing the toolchain
            self.assertEqual(self.verify_through_broker(broker, args)["code"], "INSTALL_IN_PROGRESS")
        self.assertIsNone(store.read())

    def test_guard_excludes_new_installs_during_probe_and_releases_on_failure(self):
        self.finish(create=True)
        self.enable_verification()
        engine = mock.Mock()
        broker = bare_broker(engine)
        outcomes = []

        def probe(*args, **kwargs):
            try:
                broker.installer.start_install()
            except Denied as denial:
                outcomes.append(denial.code)
            raise RuntimeError("probe interrupted")

        engine.call_tool.side_effect = probe
        result = self.verify_through_broker(broker, {"snapshot": self.rpc({})["snapshot"]})
        self.assertEqual(outcomes, ["OPERATION_IN_PROGRESS"])
        self.assertEqual(result["code"], "VERIFY_UNAVAILABLE")
        self.assertFalse(broker.installer.prepare_lock.locked())
        engine.close.assert_called_once()
        self.assertIsNone(store.read())

    def test_lost_verification_connection_is_unavailable_and_preserves_health(self):
        self.finish(create=True)
        self.enable_verification()
        view = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
        before = store.read()
        client = FakeBrokerClient(mock.Mock(side_effect=ConnectionLost("connection closed")))
        with mock.patch.object(host, "ensure_broker", return_value=client):
            reply = rpc_first_run(self.ctx)(
                {"action": "verify", "snapshot": view["snapshot"], "session": view["session"]}
            )
        self.assertEqual(reply["code"], "VERIFY_UNAVAILABLE")
        self.assertEqual(store.read(), before)

    def test_engine_broken_reaches_the_first_run_rpc_as_repair(self):
        self.finish(create=True)
        self.enable_verification()
        report = self.doctor.return_value
        components = [{**item, "probeStatus": "pass"} for item in report["components"]]
        components[-1].update(status="broken", probeStatus="skipped")
        reply = {
            "roots": {"setupRoot": report["setup_root"]},
            "tasks": {"play": {"ready": False}, "projectBuild": {"ready": True}},
            "components": components,
        }
        broker = FakeBrokerClient({"ok": True, "result": {"structuredContent": reply}})
        with mock.patch.object(host, "ensure_broker", return_value=broker):
            rpc = rpc_first_run(self.ctx)
            self.assertEqual(rpc({"action": "verify", "snapshot": rpc({})["snapshot"]})["state"], "repair")
            self.assertEqual(rpc({})["state"], "repair")

    def test_old_pages_cannot_start_unattended_updates(self):
        self.assertEqual(self.rpc({"action": "maintain"})["code"], "UNKNOWN_ACTION")
