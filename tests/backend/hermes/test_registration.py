"""The plugin's tools, skills, hooks and prompt exist only in the hermretro profile; the page's RPCs answer
in every profile the plugin is on (the profile it was installed into sets the studio profile up)."""

import hashlib
import importlib.util
import json
import os
import re
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from .sdk_recorder import load_plugin as load_plugin
from tests.support import fake_profile_config, isolated_home

ROOT = Path(__file__).resolve().parents[3]
DECLARED_TOOLS = re.findall(r"^  - (chromatic_\w+)$", (ROOT / "skills/plugin.yaml").read_text(encoding="utf-8"), re.M)


def plugin_module(plugin, dotted: str):
    return importlib.import_module(f"{plugin.__name__}.{dotted}")


def plugin_storage(plugin, base: Path):
    """Patch the loaded copy's view of Hermes storage into ``base`` (its profile home): tests.support's isolated_home
    patches the repository's own host module, not this copy's. Use it around every register()."""
    host_mod = plugin_module(plugin, "backend.hermes.host")
    return mock.patch.object(host_mod, "data_dir", lambda: base / "plugin-data" / "hermretro")


MEMORY_OFF = {"memory": {"memory_enabled": False, "user_profile_enabled": False}}


class Recorder:
    """A fake plugin ctx: ``calls``, the names registered by kind, and ``given``, what each call handed Hermes."""

    def __init__(self, profile):
        self.profile_name = profile
        self.calls = {"tool": [], "skill": [], "rpc": [], "hook": [], "section": [], "middleware": []}
        self.given = {kind: [] for kind in self.calls}
        self.checks = {}

    def get_config(self, _key, default=None):
        return default

    def _note(self, kind, name, detail):
        self.calls[kind].append(name)
        self.given[kind].append((name, detail))

    def register_tool(self, name, toolset=None, emoji=None, handler=None, check_fn=None, **_kwargs):
        if check_fn:
            self.checks[name] = check_fn
        self._note("tool", name, handler)

    def register_skill(self, name, path, *, description=""):
        self._note("skill", name, (Path(path), description))

    def register_rpc(self, name, handler):
        self._note("rpc", name, handler)

    def register_middleware(self, name, handler):
        self._note("middleware", name, handler)

    def register_hook(self, name, handler):
        self._note("hook", name, handler)

    def register_system_prompt_section(self, name, text, **options):
        self._note("section", name, (text, options))


class Registration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.plugin = load_plugin()

    def setUp(self):
        self.profile_home = isolated_home(self).base / "profile"
        patch = plugin_storage(self.plugin, self.profile_home)
        patch.start()
        self.addCleanup(patch.stop)
        # Registering never writes a config through a Hermes these tests may run beside.
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        patch = mock.patch.object(studio.hermes_api, "write_profile_config_key")
        patch.start()
        self.addCleanup(patch.stop)

    def recorded(self, profile, env=None):
        ctx = Recorder(profile)
        clean = {k: v for k, v in os.environ.items() if k != "HERMRETRO_EVERY_PROFILE"}
        with mock.patch.dict(os.environ, {**clean, **(env or {})}, clear=True):
            self.plugin.register(ctx)
        return ctx

    def register(self, profile, env=None):
        return self.recorded(profile, env).calls

    def test_sdk_and_feature_handlers_share_the_isolated_host(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        host = plugin_module(self.plugin, "backend.hermes.host")
        scope = plugin_module(self.plugin, "backend.hermes.scope")
        self.assertIs(scope.host, host)
        self.assertEqual(scope.host.profile_home(), self.profile_home)
        with mock.patch.object(host, "needs_hardware_approval", return_value=True) as guarded:
            self.assertTrue(sdk.Activation.guarded(None, "flash", {}))
            guarded.assert_called_once_with("flash", {})

    def test_page_handlers_load_once_per_activation_and_expire_on_cleanup(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        with mock.patch.object(sdk, "import_module", wraps=sdk.import_module) as load:
            first = self.recorded("default")
            second = self.recorded("default")
            load.assert_not_called()
            method = dict(first.given["rpc"])["first_run"]
            method({})
            method({})
            load.assert_called_once_with(self.plugin.__name__ + ".backend.setup.first_run_rpcs")
            for close in reversed(first.cleanups):
                close()
            with self.assertRaisesRegex(RuntimeError, "reloaded"):
                method({})
            dict(second.given["rpc"])["first_run"]({})
            self.assertEqual(load.call_count, 2)

    def test_page_does_not_bind_a_factory_from_a_replacement_install(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        ctx = self.recorded("default")
        handlers = dict(ctx.given["rpc"])
        with (
            mock.patch.object(sdk.fingerprint, "code_fingerprint", return_value="new build"),
            mock.patch.object(sdk, "import_module") as load,
        ):
            self.assertTrue(handlers["status"]({"restart_only": True})["restart_needed"])
            answer = handlers["first_run"]({"action": "begin"})
            self.assertFalse(answer["ok"])
            self.assertEqual(answer["code"], "RESTART_REQUIRED")
            load.assert_not_called()

    def test_studio_cleanup_keeps_install_and_benchmark_handlers_lazy_and_revision_checked(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        handlers = dict(self.recorded("hermretro").given["rpc"])
        stale = dict(self.recorded("hermretro").given["rpc"])
        for name, module in (("game_jobs", "install.gateway.install_rpcs"), ("benchmark", "benchmark.rpcs")):
            with self.subTest(name=name), mock.patch.object(sdk, "import_module", wraps=sdk.import_module) as load:
                with mock.patch.object(sdk.fingerprint, "code_fingerprint", return_value="updated"):
                    self.assertEqual(stale[name]({})["code"], "RESTART_REQUIRED")
                load.assert_not_called()
                for _ in range(2):
                    answer = handlers[name]({})
                    if name == "benchmark":
                        self.assertEqual(answer["code"], "FLAG_OFF")
                    else:
                        self.assertTrue(answer["ok"])
                load.assert_called_once_with(f"{self.plugin.__name__}.backend.{module}")

    def test_deferred_tools_keep_approvals_and_resolve_once_per_activation(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        scope = plugin_module(self.plugin, "backend.hermes.scope")
        host = plugin_module(self.plugin, "backend.hermes.host")
        tools = dict(self.recorded("hermretro").given["tool"])
        another = dict(self.recorded("hermretro").given["tool"])
        with (
            mock.patch.object(
                sdk.fingerprint, "activation_fingerprint", wraps=sdk.fingerprint.activation_fingerprint
            ) as revision,
            mock.patch.object(scope, "authorize", return_value=None),
            mock.patch.object(host, "is_child", return_value=True),
        ):
            for action in ("push", "export"):
                refused = json.loads(tools["chromatic_game_publish"]({"action": action}))
                self.assertFalse(refused["dispatched"])
            revision.assert_not_called()
            for name, params, code in (
                ("chromatic_game_publish", {"action": "check"}, "PARENT_ONLY"),
                ("chromatic_game_contribute", {"action": "status"}, "PARENT_ONLY"),
                ("chromatic_present_game", {}, "PARENT_ONLY"),
                ("chromatic_playtest", {}, "PARENT_ONLY"),
                ("chromatic_build_report", {}, "PARENT_ONLY"),
                ("chromatic_project_script", {"script": "scratch/test.py"}, "SCRIPT_REFUSED"),
            ):
                with self.subTest(name=name):
                    revision.reset_mock()
                    for _ in range(2):
                        self.assertEqual(json.loads(tools[name](params))["code"], code)
                    self.assertEqual(revision.call_count, 2)
                    self.assertEqual(json.loads(another[name](params))["code"], code)
                    self.assertEqual(revision.call_count, 4)

    def test_deferred_tool_refuses_an_update_before_or_during_its_first_import(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        scope = plugin_module(self.plugin, "backend.hermes.scope")
        implementations = plugin_module(self.plugin, "backend.publish.gateway.publish_tools")
        with (
            mock.patch.object(sdk.fingerprint, "activation_fingerprint", return_value="original") as revision,
            mock.patch.object(scope, "authorize", return_value=None),
            mock.patch.object(implementations, "publish_handler") as publish,
        ):
            invoke = dict(self.recorded("hermretro").given["tool"])["chromatic_game_publish"]
            for values in (["replaced"], ["original", "replaced"]):
                revision.side_effect = values
                refused = json.loads(invoke({"action": "check"}))
                self.assertEqual(refused["code"], "TOOL_CHANGED")
                self.assertFalse(refused["dispatched"])
            publish.assert_not_called()

    def test_model_and_discovery_share_one_checked_catalog_per_activation(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        model = SimpleNamespace(request={}, session_id="s", turn_id="t", api_call_count=0)
        tool = SimpleNamespace(
            tool_name="tool_describe", args={}, session_id="s", conversation_id="c", original_args={}
        )
        downstream = mock.Mock(return_value=SimpleNamespace(value="scoped"))
        with mock.patch.object(sdk, "import_module", wraps=sdk.import_module) as load:
            first = dict(self.recorded("hermretro").given["middleware"])
            second = dict(self.recorded("hermretro").given["middleware"])
            load.assert_not_called()
            first["tool_request"](tool)
            first["llm_request"](model)
            first["tool_execution"](tool, downstream)
            load.assert_called_once_with(self.plugin.__name__ + ".backend.hermes.catalog")
            second["llm_request"](model)
            self.assertEqual(load.call_count, 2)

    def test_replaced_catalog_cannot_forward_an_unfiltered_model_or_tool_call(self):
        sdk = plugin_module(self.plugin, "backend.hermes.sdk")
        with mock.patch.object(sdk.fingerprint, "activation_fingerprint", return_value="old") as revision:
            middleware = dict(self.recorded("hermretro").given["middleware"])
            tool = SimpleNamespace(tool_name="tool_describe", args={})
            revision.side_effect = ["old", "new", "new", "new"]
            with (
                mock.patch.object(sdk.middleware, "BlockRequest") as block,
                mock.patch.object(sdk.middleware, "Return") as refuse,
            ):
                self.assertIs(middleware["llm_request"](SimpleNamespace()), block.return_value)
                block.assert_called_once()
                self.assertIsNone(middleware["tool_request"](tool))
                self.assertIs(middleware["tool_execution"](tool, self.fail), refuse.return_value)
                refuse.assert_called_once_with(sdk.dispatch.changed())

    def test_the_studio_profile_gets_everything(self):
        calls = self.register("hermretro")
        self.assertEqual(len(calls["tool"]), len(DECLARED_TOOLS))
        self.assertIn("chromatic_present_game", calls["tool"])
        self.assertEqual(
            len(calls["skill"]), len([p for p in (ROOT / "skills").iterdir() if (p / "SKILL.md").is_file()])
        )
        # Collection (one name, every callback chained in order) is tested by tests/backend/hermes/test_declare.py.
        self.assertEqual(calls["section"], ["hermretro.guide"])
        self.assertIn("status", calls["rpc"])

    def test_guards_outlive_tools_and_a_retained_handler_stops_at_unload(self):
        ctx = Recorder("hermretro")
        register = ctx.register_tool

        def track(name, **kwargs):
            self.assertIn("pre_tool_call", ctx.calls["hook"])
            register(name, **kwargs)

        ctx.register_tool = track
        self.plugin.register(ctx)
        host = plugin_module(self.plugin, "backend.hermes.host")
        call = dict(ctx.given["tool"])["chromatic_session_status"]
        with mock.patch.object(host, "engine_call", return_value=({"ok": True, "result": {}}, None)) as engine:
            with mock.patch.object(host, "_attach_images", return_value=False):
                call({})
            engine.assert_called_once()
            for cleanup in reversed(ctx.cleanups):
                cleanup()
            with self.assertRaisesRegex(RuntimeError, "reloaded"):
                call({})
            engine.assert_called_once()

    def test_only_verified_recorders_offer_the_physical_tool(self):
        ctx = self.recorded("hermretro")
        check = ctx.checks["chromatic_device_capture"]
        self.assertEqual(len(ctx.checks), 1)
        recorder = plugin_module(self.plugin, "backend.toolchain.recorder")
        with mock.patch.object(recorder, "selected", return_value=None) as selected:
            self.assertFalse(check())
            ctx.get_config = lambda *args: True
            handler = dict(ctx.given["tool"])["chromatic_device_capture"]
            self.assertFalse(json.loads(handler({"action": "connect"}))["dispatched"])
            selected.return_value = {"version": "1.0.0"}
            self.assertTrue(check())
            selected.return_value = None
            self.assertFalse(check())

    def test_what_hermes_runs_is_usable(self):
        """Hermes stores each handler and calls it later, resolves skill_view by the registered name, runs every hook
        entry it was given, and drops a prompt section longer than its max_chars: each must hold at registration."""
        given = self.recorded("hermretro").given
        for kind in ("tool", "rpc", "hook"):
            broken = [name for name, handler in given[kind] if not callable(handler)]
            self.assertEqual(broken, [], f"{kind}s registered without a callable handler")
        hooks = [name for name, _ in given["hook"]]
        self.assertEqual(sorted(hooks), sorted(set(hooks)), "a hook registered twice runs twice")
        shipped = {
            path.name: path / "SKILL.md" for path in (ROOT / "skills").iterdir() if (path / "SKILL.md").is_file()
        }
        index = plugin_module(self.plugin, "backend.hermes.prompt").SKILL_DESCRIPTIONS
        self.assertEqual(set(index), set(shipped))
        self.assertEqual({name: path for name, (path, _) in given["skill"]}, shipped)
        for name, (path, description) in given["skill"]:
            with self.subTest(skill=name):
                self.assertTrue(description.strip())
                self.assertLessEqual(len(description), 60)  # default Hermes index limit
                head = path.read_text().split("\n---\n", 1)[0]
                self.assertIn(f"\ndescription: {json.dumps(description, ensure_ascii=False)}\n", head + "\n")
        for name, (text, options) in given["section"]:
            self.assertLessEqual(len(text), options["max_chars"], f"{name}: Hermes skips a section over max_chars")
            named = set(re.findall(r"hermretro:([\w-]+)", text))
            self.assertTrue(named, f"{name} names the skills to load")
            self.assertLessEqual(named, set(shipped), f"{name} names skills that are not registered")

    def test_any_other_profile_gets_the_page_rpcs_and_nothing_an_agent_sees(self):
        studio = self.register("hermretro")
        for profile in ("default", "work", "custom", None):
            calls = self.register(profile)
            self.assertEqual(calls["rpc"], studio["rpc"], profile)
            self.assertEqual(
                (calls["tool"], calls["skill"], calls["hook"], calls["section"]), ([], [], [], []), profile
            )

    def test_the_studio_profile_gets_this_releases_soul_in_place_of_an_older_one(self):
        soul = self.profile_home / "SOUL.md"
        older = b"the SOUL an earlier release shipped"
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        with mock.patch.object(studio, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})):
            soul.write_bytes(older)
            self.register("default")
            self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
            self.assertEqual(soul.read_bytes(), older, "only the hermretro profile's own SOUL, even when opted in")
            self.register("hermretro")
            self.assertEqual(soul.read_bytes(), studio.SOUL_FILE.read_bytes())
            soul.write_text("edited by the user")
            self.register("hermretro")
            self.assertEqual(soul.read_text(), "edited by the user")

    def configure(self, config: dict) -> None:
        (self.profile_home / "config.yaml").write_text(json.dumps(config))

    def config(self) -> dict:
        return json.loads((self.profile_home / "config.yaml").read_text())

    def test_the_studio_profile_gets_this_releases_compaction_cap_in_place_of_an_older_one(self):
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        written = fake_profile_config(self, api=studio.hermes_api)
        self.configure({"compression": {"threshold_tokens": 200000}, **MEMORY_OFF})
        self.register("default")
        self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(written, [], "only the hermretro profile's own config, even when opted in")
        self.register("hermretro")
        self.assertEqual(self.config(), {"compression": {"threshold_tokens": studio.COMPACT_AT_TOKENS}, **MEMORY_OFF})
        self.configure({"compression": {"threshold_tokens": None}, **MEMORY_OFF})  # the user's: the ratio alone decides
        self.register("hermretro")
        self.assertEqual(written, [("compression.threshold_tokens", studio.COMPACT_AT_TOKENS)])
        with mock.patch.object(studio.hermes_api, "read_profile_config", side_effect=ImportError("no Hermes")):
            self.assertEqual(len(self.register("hermretro")["tool"]), len(DECLARED_TOOLS))

    def test_the_studio_profile_gets_this_releases_disabled_toolsets_in_place_of_an_older_one(self):
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        older = ["tts", "connections", "computer_use", "cronjob"]
        (self.profile_home / studio.MARKER).parent.mkdir(parents=True, exist_ok=True)
        (self.profile_home / studio.MARKER).write_text(json.dumps({"made_by": "hermretro"}))
        written = fake_profile_config(self, api=studio.hermes_api)
        self.configure({"compression": {"threshold_tokens": None}, "agent": {"disabled_toolsets": older}, **MEMORY_OFF})
        self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(written, [], "only the hermretro profile's own config, even when opted in")
        self.register("hermretro")
        self.assertEqual(written, [("agent.disabled_toolsets", list(studio.DISABLED_TOOLSETS))])
        self.configure({"compression": {"threshold_tokens": None}, "agent": {"disabled_toolsets": older}, **MEMORY_OFF})
        self.register("hermretro")
        self.assertEqual(self.config()["agent"]["disabled_toolsets"], older, "once: the user took code_execution off")

    def test_the_studio_profile_gets_hermes_memory_turned_off(self):
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        written = fake_profile_config(self, api=studio.hermes_api)
        self.configure({"compression": {"threshold_tokens": None}})
        self.register("default")
        self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(written, [], "only the hermretro profile's own config, even when opted in")
        self.register("hermretro")
        self.assertEqual(self.config(), {"compression": {"threshold_tokens": None}, **MEMORY_OFF})
        self.register("hermretro")
        self.assertEqual(written, [("memory.memory_enabled", False), ("memory.user_profile_enabled", False)], "once")

    def test_registration_goes_on_when_hermes_storage_cannot_be_asked(self):
        def no_storage():
            raise ImportError("no plugins.plugin_storage")

        with mock.patch.object(plugin_module(self.plugin, "backend.hermes.host"), "data_dir", no_storage):
            calls = self.register("hermretro")
        self.assertEqual(len(calls["tool"]), len(DECLARED_TOOLS))

    def test_plugin_development_can_opt_every_profile_in(self):
        calls = self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(len(calls["tool"]), len(DECLARED_TOOLS))
