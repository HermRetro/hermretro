"""Exercise the checkout and two small SDK fixtures with real Hermes and simulated decisions.

    "$HERMES_RUNTIME_PY" -I tests/integration/hermes/sdk_check.py

The plugin fixtures have no manifests until assembled under a temporary home.
The worker uses the real discovery, plugin host, RPC and tool dispatch paths.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from uuid import uuid4

ROOT = Path(__file__).resolve().parents[3]
FIXTURES = Path(__file__).with_name("sdk")
TOOL = "chromatic_sdk_probe"
MANIFEST = """name: hermretro
version: 0.0.1
manifest_version: 2
description: HermRetro SDK probe
config_schema:
  hardware_enabled:
    type: bool
    default: false
"""
STUDIO = """provides_tools: [chromatic_sdk_probe]
provides_hooks: [post_tool_call, pre_tool_call]
provides_middleware: [llm_request, tool_execution]
"""


def assemble(package, mode):
    sys.path.insert(0, str(ROOT))
    from backend.setup.profile import studio_settings

    studio = package / "studio"
    for entry, folder, extra in (("installer", package, ""), ("studio", studio, STUDIO)):
        folder.mkdir(parents=True)
        (folder / "plugin.yaml").write_text(MANIFEST + extra)
        shutil.copyfile(FIXTURES / f"{entry}.py", folder / "__init__.py")
        shutil.copyfile(FIXTURES / "page.py", folder / "page.py")
    shutil.copyfile(ROOT / "backend/hermes/dispatch.py", studio / "dispatch.py")
    shutil.copyfile(ROOT / "backend/system/safe_io.py", package / "safe_io.py")
    shutil.copyfile(ROOT / "profile/SOUL.md", package / "SOUL.md")
    guide = Path("skills/game-design/SKILL.md")
    (studio / guide.parent).mkdir(parents=True)
    shutil.copyfile(ROOT / guide, studio / guide)
    defaults = studio_settings.first_defaults({}, Path("workspace"))
    defaults.update(dict.fromkeys(studio_settings.memory_keys_due({}), False))
    defaults.update({"plugins.enabled": ["hermretro"], "plugins.isolation": mode})
    (package / "defaults.json").write_text(json.dumps(defaults))


def rpc(name, **params):
    from hermes_cli.plugin_rpc import plugin_rpc_handler

    return plugin_rpc_handler(f"plugin.hermretro.{name}")(params, session_id=None)


def offered():
    from hermes_cli.middleware import apply_llm_request_middleware

    request = {"tools": [{"type": "function", "function": {"name": name}} for name in ("read_file", TOOL)]}
    filtered = apply_llm_request_middleware(request, session_id="probe").payload
    return [entry["function"]["name"] for entry in filtered["tools"]]


def invoke():
    from tools.calls import handle_function_call

    return json.loads(
        handle_function_call(
            TOOL,
            {"label": "test"},
            session_id="probe",
            tool_call_id=uuid4().hex,
            enabled_toolsets=["chromatic"],
        )
    )


class Probe(unittest.TestCase):
    def test_profile(self):
        home = Path(os.environ["HERMES_HOME"])
        root = Path.cwd() / ".hermes"
        self.assertEqual(Path.home(), Path.cwd())
        self.assertTrue((root / ".sdk-test").is_file())
        self.assertIn(home, (root, root / "profiles/hermretro"))
        from hermes_cli.plugins import get_plugin_manager
        from tools.registry import registry

        studio = home != root
        manager = get_plugin_manager()
        self.addCleanup(manager.unload)
        manager.discover_and_load(force=True)
        self.assertFalse(manager.failed_loads())
        if os.environ["PROBE_PHASE"] == "legacy":
            self.assertTrue(studio)
            self.assertEqual(rpc("status")["profile"]["name"], "hermretro")
            self.assertIn("game-design", manager.list_plugin_skills("hermretro"))
            self.assertIsNotNone(registry.get_entry("chromatic_project_create"))
            self.assertIsNotNone(registry.get_entry("chromatic_flash"))
            return
        if os.environ["PROBE_PHASE"] == "installed":
            self.check_installed(root, manager, get_plugin_manager, registry)
            return
        status = rpc("status")
        self.assertEqual(status["profile"], "hermretro" if studio else "default")
        self.assertEqual(status["pid"] != os.getpid(), os.environ["PROBE_MODE"] == "host")
        self.assertEqual(Path(status["data"]), home / "plugin-data/hermretro")
        self.assertFalse(status["enabled"])
        self.assertEqual(status["dispatches"], 0)
        self.assertEqual(manager.list_plugin_skills("hermretro"), ["game-design"] if studio else [])
        sections = [s.id for s in manager.render_system_prompt_sections({}) if s.plugin == "hermretro"]
        self.assertEqual(sections, ["hermretro.guide"] if studio else [])
        self.assertEqual(registry.get_entry(TOOL) is not None, studio)
        self.assertEqual(offered(), ["read_file"] if studio else ["read_file", TOOL])
        if not studio:
            self.assertFalse(manager.invoke_hook("pre_tool_call", tool_name=TOOL, args={"label": "test"}))
            if os.environ["PROBE_PHASE"] == "create":
                # A missing asset midway through setup must leave the name available for retry.
                defaults = root / "plugins/hermretro/defaults.json"
                missing = defaults.with_suffix(".missing")
                defaults.rename(missing)
                self.assertEqual(rpc("studio_profile"), {"ok": False, "code": "MISSING", "file": defaults.name})
                self.assertEqual(list((root / "profiles").iterdir()), [])
                missing.rename(defaults)
                self.assertEqual(rpc("studio_profile"), {"ok": True})
            else:
                self.check_shared_process(root, status, get_plugin_manager, registry)
            self.assertEqual(rpc("studio_profile"), {"ok": False, "code": "OCCUPIED"})
            return

        self.check_dispatch(manager, registry)

    def check_installed(self, root, manager, get_plugin_manager, registry):
        """The real checkout, including private staging, upgrade and profile routing."""
        from hermes_constants import reset_hermes_home_override, set_hermes_home_override

        sys.path.insert(0, str(ROOT))
        from backend.features import FEATURES
        from backend.hermes import api, declare, deferred_forms

        mode = os.environ["PROBE_MODE"]
        status = rpc("status")
        self.assertTrue(status.get("ok"), status)
        self.assertEqual(status["profile"]["name"], "default")
        self.assertEqual(status["process"] != os.getpid(), mode == "host")
        self.assertEqual(rpc("plugin_setting", key="hardware_enabled", value=True)["code"], "NOT_STUDIO")
        self.assertFalse(manager.list_plugin_skills("hermretro"))
        self.assertIsNone(registry.get_entry("chromatic_flash"))
        if mode == "in_process":
            from hermes_sdk import Plugin

            package = next(
                m
                for m in list(sys.modules.values())
                if getattr(m, "__file__", None) and Path(m.__file__).resolve() == ROOT / "__init__.py"
            )
            self.assertIsInstance(package.plugin, Plugin)
            self.assertFalse(callable(getattr(package, "register", None)))
        created = rpc("studio_profile", create=True)
        self.assertTrue(created.get("ok"), created)
        studio = root / "profiles/hermretro"
        self.assertEqual((studio / "plugins/hermretro").resolve(), ROOT / "skills")
        self.assertEqual((studio / "SOUL.md").read_bytes(), (ROOT / "profile/SOUL.md").read_bytes())
        self.assertNotIn("root-only", (studio / "config.yaml").read_text())
        personal = "Personal studio instructions"
        (studio / "SOUL.md").write_text(personal)
        api.write_profile_config_key(studio, "plugins.isolation", mode)
        api.write_profile_config_key(studio, "agent.max_turns", 73)
        manager.discover_and_load(force=True)
        self.assertFalse(manager.failed_loads())
        self.assertTrue(rpc("studio_profile", create=True)["already"])
        repaired = rpc("studio_profile")
        self.assertTrue(repaired.get("ok"), repaired)
        token = set_hermes_home_override(studio)
        try:
            agent = get_plugin_manager()
            self.addCleanup(agent.unload)
            agent.discover_and_load(force=True)
            self.assertFalse(agent.failed_loads())
            here = rpc("status")
            self.assertEqual(here["profile"]["name"], "hermretro")
            self.assertEqual(here["process"] != os.getpid(), mode == "host")
            self.assertIn("game-design", agent.list_plugin_skills("hermretro"))
            self.assertTrue(rpc("plugin_setting", key="live_player", value=False)["ok"])
            self.assertIs(rpc("status")["live_player"], False)
            declared = declare.collect("backend", FEATURES)
            self.check_durations(next(item for item in declared.tools if item.name == "chromatic_play"))
            for item in declared.tools:
                entry = registry.get_entry(item.name)
                # Hermes probes deferred tools before a chat is known. Verify the registered
                # alternatives and the narrower schema restored for the conversation.
                actual = {"name": entry.name, **entry.schema}
                params = item.schema["parameters"]
                probe = deferred_forms.probe(item.name, params)
                wire = {**item.schema, "parameters": {"required": [], **probe}}
                self.assertEqual(actual, wire, item.name)
                expected = {**item.schema, "parameters": {"required": [], **params}}
                self.assertEqual(deferred_forms.canonical(item.name, actual), expected, item.name)
        finally:
            reset_hermes_home_override(token)
        self.assertEqual((studio / "SOUL.md").read_text(), personal)
        self.assertEqual(api.read_profile_config(studio)["agent"]["max_turns"], 73)
        back = rpc("status")
        self.assertEqual(back["profile"]["name"], "default")
        self.assertIs(back["live_player"], True)
        self.assertIsNone(registry.get_entry("chromatic_flash"))

    def check_durations(self, item):
        from types import SimpleNamespace
        from backend.hermes import sdk

        handler = unittest.mock.Mock(return_value="simulated")
        approval = sdk.dispatch.Approvals()
        resolve = unittest.mock.Mock(return_value=handler)
        activation = SimpleNamespace(approvals=approval, guarded=lambda *_: True, tool=resolve)
        invoke = sdk._tool(lambda _: activation, item)
        call = SimpleNamespace(session_id="test", conversation_id=None, task_id=None, user_task=None)
        for duration in (60, 1.5):
            args = dict(
                deviceToken="fixture",
                romPath="demo.gb",
                expectedSha256="0" * 64,
                expectedSizeBytes=1024,
                requestId="test",
                confirm=True,
                durationSeconds=duration,
            )
            event = SimpleNamespace(session_id="test", tool_call_id="demo", tool_name=item.name, args=args)
            arguments = invoke.__annotations__["arguments"](**args)
            self.assertEqual(invoke(call, arguments), sdk.dispatch.changed())
            resolve.assert_not_called()
            approval.proposed(event)
            with approval.executing(event) as allowed:
                self.assertTrue(allowed)
                with patch("backend.hermes.scope.authorize", return_value=None):
                    self.assertEqual(invoke(call, arguments), "simulated")
                resolve.assert_called_once_with(item)
                handler.assert_called_once()
                self.assertIs(type(handler.call_args.args[0]["durationSeconds"]), type(duration))
            resolve.reset_mock()

    def check_shared_process(self, root, status, get_plugin_manager, registry):
        # A gateway can serve both profiles in the same process. Only the
        # external driver selects profiles. Each package sees its own services.
        from hermes_constants import reset_hermes_home_override, set_hermes_home_override

        token = set_hermes_home_override(root / "profiles/hermretro")
        try:
            studio = get_plugin_manager()
            self.addCleanup(studio.unload)
            studio.discover_and_load(force=True)
            self.assertFalse(studio.failed_loads())
            current = rpc("status")
            self.assertEqual(current["profile"], "hermretro")
            self.assertTrue(current["enabled"])
            self.assertEqual(current["dispatches"], 3)
            self.assertIsNotNone(registry.get_entry(TOOL))
        finally:
            reset_hermes_home_override(token)
        self.assertEqual(rpc("status"), status)
        self.assertIsNone(registry.get_entry(TOOL))
        self.assertFalse(get_plugin_manager().list_plugin_skills("hermretro"))

    def check_dispatch(self, manager, registry):
        with patch("approval.gate.request_tool_approval") as gate:
            self.assertIn("Probe disabled", invoke()["error"])
            gate.assert_not_called()
            self.assertTrue(rpc("plugin_setting", enabled=True)["ok"])
            self.assertEqual(offered(), ["read_file", TOOL])
            gate.return_value = {"approved": False, "message": "Denied"}
            self.assertIn("Denied", invoke()["error"])
            gate.side_effect = TimeoutError
            self.assertIn("gate failed", invoke()["error"])
            self.assertEqual(rpc("status")["dispatches"], 0)
            gate.side_effect = None
            gate.return_value = {"approved": True}
            self.assertEqual(invoke(), {"label": "test", "count": 1})
            old = registry.get_entry(TOOL).handler
            manager.discover_and_load(force=True)
            self.assertFalse(manager.failed_loads())
            hosted = os.environ["PROBE_MODE"] == "host"
            with self.assertRaisesRegex(LookupError if hosted else RuntimeError, "released" if hosted else "disposed"):
                old({"label": "stale"}, session_id="probe")
            self.assertEqual(rpc("status")["dispatches"], 1)
            self.assertEqual(invoke(), {"label": "test", "count": 2})

            def reload_during_approval(*args, **kwargs):
                manager.discover_and_load(force=True)
                return {"approved": True}

            gate.side_effect = reload_during_approval
            changed = invoke()
            self.assertEqual(changed.get("code"), "TOOL_CHANGED", changed)
            self.assertIs(changed["dispatched"], False)
            self.assertEqual(rpc("status")["dispatches"], 2)
            gate.side_effect = None
            self.assertEqual(invoke(), {"label": "test", "count": 3})
            self.assertFalse(manager.failed_loads())
            self.assertEqual(gate.call_count, 6)
            keys = [call.kwargs["rule_key"] for call in gate.call_args_list]
            self.assertTrue(all(key.startswith("hermretro:probe:request:") for key in keys))
            self.assertEqual(len(set(keys)), 6)


def exercise(tmp, mode, *, installed=False):
    root = tmp / ".hermes"
    root.mkdir()
    (root / ".sdk-test").touch()
    (tmp / "empty").mkdir()
    package = root / "plugins/hermretro"
    if installed:
        package.parent.mkdir()
        package.symlink_to(ROOT, target_is_directory=True)
    else:
        assemble(package, mode)
    config = f"plugins:\n  enabled: [hermretro]\n  isolation: {mode}\nmodel: root-only\n"
    (root / "config.yaml").write_text(config)
    env = dict(
        PATH=str(Path(sys.executable).parent) + os.pathsep + os.environ["PATH"],
        HOME=str(tmp),
        TMPDIR=str(tmp),
        HERMES_HOME=str(root),
        HERMES_BUNDLED_PLUGINS=str(tmp / "empty"),
        HERMES_DISABLE_LAZY_INSTALLS="1",
        HERMES_GATEWAY_PROFILE_PIN="1",
        PROBE_MODE=mode,
    )
    command = [sys.executable, "-I", "-B"]
    if not installed and mode == "in_process":
        for path in (package, package / "studio"):
            subprocess.run(
                [*command, "-m", "hermes_cli.main", "plugins", "validate", str(path), "--require-sdk"],
                cwd=tmp,
                env=env,
                check=True,
                timeout=60,
                stdin=subprocess.DEVNULL,
            )
    studio = root / "profiles/hermretro"
    phases = [("installed", root)] if installed else [("create", root), ("studio", studio), ("reopen", root)]
    if installed:
        phases.append(("legacy", studio))
    for phase, home in phases:
        if phase == "legacy":
            # Earlier studios linked the full checkout. Load it in a fresh
            # process so the companion's registered tools cannot mask a failure.
            link = studio / "plugins/hermretro"
            if not link.is_symlink() or link.resolve() != ROOT / "skills":
                raise AssertionError("Unexpected studio installation")
            link.rename(tmp / "companion")
            link.symlink_to(ROOT, target_is_directory=True)
        print(f"Checking {mode} {phase}", flush=True)
        subprocess.run(
            [*command, __file__, "--worker"],
            cwd=tmp,
            env=dict(env, HERMES_HOME=str(home), PROBE_PHASE=phase),
            timeout=120,
            check=True,
            stdin=subprocess.DEVNULL,
        )
        if "root-only" in (studio / "config.yaml").read_text() or (root / "config.yaml").read_text() != config:
            raise AssertionError("Studio settings escaped their profile")
        if not installed and (studio / "SOUL.md").read_bytes() != (package / "SOUL.md").read_bytes():
            raise AssertionError("Studio template changed")


def main():
    sys.path.insert(0, str(ROOT / "tools/ci"))
    from clean_install_check import work_parent

    parent = work_parent(os.environ, Path.home() / ".hermes")
    for mode in ("in_process", "host"):
        for installed in (True, False):
            with tempfile.TemporaryDirectory(prefix="hr-sdk-", dir=parent) as folder:
                exercise(Path(folder).resolve(), mode, installed=installed)
    print("ok: SDK validation, profile setup and isolation, simulated approvals and reload in both modes")


if __name__ == "__main__":
    if sys.argv[1:] == ["--worker"]:
        unittest.main(argv=[__file__, "Probe.test_profile"])
    else:
        main()
