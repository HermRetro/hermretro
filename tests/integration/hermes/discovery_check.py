"""Check tool discovery with Hermes's Python.

    "$HERMES_RUNTIME_PY" -I tests/integration/hermes/discovery_check.py

Two Hermes processes share one throwaway Studio profile. Exercise the real deferred
tool bridge without a provider, a game, a broker or hardware.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Barrier
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
REVIEW = "chromatic_plan_review"
CHAT = "discovery-plan"
BRIEF = {
    "title": "Firefly",
    "summary": "Light the star.",
    "plays": ["Touch the star."],
    "controls": [{"action": "Move", "button": "D-pad"}],
}


def bridge(tool, args, session=CHAT, *, restricted=False):
    from tools.calls import handle_function_call

    return json.loads(
        handle_function_call(tool, args, session_id=session, enabled_toolsets=["file" if restricted else "chromatic"])
    )


def submit(session=CHAT, *, restricted=False):
    call = {"name": REVIEW, "arguments": {"stage": "brief", "brief": BRIEF}}
    return bridge("tool_call", {"calls": [call]}, session, restricted=restricted)


def build(action, **params):
    from hermes_cli.plugin_rpc import plugin_rpc_handler

    return plugin_rpc_handler("plugin.hermretro.build")({"action": action, **params}, session_id=None)


class Discovery(unittest.TestCase):
    def catalog(self):
        import hermes_yaml
        from tools.schemas import get_tool_definitions

        expected = set(hermes_yaml.safe_load((ROOT / "plugin.yaml").read_text())["provides_tools"])
        expected.remove("chromatic_device_capture")  # optional recorder absent in this home
        raw = get_tool_definitions(enabled_toolsets=["chromatic"], quiet_mode=True, skip_tool_search_assembly=True)
        names = {tool["function"]["name"] for tool in raw}
        self.assertEqual({name for name in names if name.startswith("chromatic_")}, expected)
        for name in sorted(expected):
            self.exact(name)
        print(f"ok: searched and described {len(expected)} studio tools", flush=True)

    def exact(self, name):
        found = bridge("tool_search", {"queries": [name]})
        self.assertIn(name, found["tools"], found)
        self.assertEqual(found["results"][0]["matches"][:1], [name], found)
        described = bridge("tool_describe", {"names": [name]})
        self.assertIn("parameters", described["tools"][name])

    def concurrent(self):
        self.assertTrue(build("start", stored="ordinary", plan=False)["ok"])
        denied = bridge(
            "tool_call",
            {
                "calls": [
                    {
                        "name": "chromatic_graphics_to_c",
                        "arguments": {"sourcePath": "art.png", "outputPath": "src/art.c", "kind": "sprite"},
                    }
                ]
            },
        )
        self.assertIn("unavailable for the selected engine", denied["error"], denied)
        start = Barrier(2, timeout=10)

        def lookup(restricted):
            session = "restricted" if restricted else "ordinary"
            start.wait()
            found = bridge("tool_search", {"queries": [REVIEW]}, session, restricted=restricted)
            described = bridge("tool_describe", {"names": [REVIEW]}, session, restricted=restricted)
            self.assertEqual(REVIEW in found["tools"], not restricted, found)
            self.assertEqual(REVIEW in described["tools"], not restricted, described)
            answer = submit(session, restricted=restricted)
            if restricted:
                self.assertIn("not available in this session", answer["error"], answer)
            else:
                # A real plugin response proves dispatch, with no Plan to mutate.
                self.assertEqual(answer.get("code"), "NO_PLAN", answer)

        with ThreadPoolExecutor(max_workers=2) as pool:
            list(pool.map(lookup, [True, False]))

    def reload(self):
        from hermes_cli.plugins import get_plugin_manager

        manager = get_plugin_manager()
        load = manager._discover_and_load_inner
        during = []

        def observe():
            during.append(submit())
            return load()

        # Enter after unload, with Hermes's reentrancy guard set so the call's hooks
        # cannot start a second discovery pass. Leave all registry operations intact.
        self.exact(REVIEW)
        with patch.object(manager, "_discover_and_load_inner", observe):
            manager.discover_and_load(force=True)
        self.assertEqual(len(during), 1)
        answer = during[0]
        if not answer.get("ok"):
            self.assertIn(f"'{REVIEW}' is not a known tool name", answer["error"], answer)
            self.assertIsNone(build("plan", stored=CHAT)["plan"]["shown"])
            print("reload: Hermes rejected the known name before dispatch", flush=True)
            self.exact(REVIEW)
            answer = submit()
        self.assertEqual(answer.get("stage"), "brief", answer)

    def test_studio(self):
        phase = os.environ["HERMRETRO_DISCOVERY_PHASE"]
        from hermes_cli.plugins import discover_plugins
        from persistence.conversation.sessions import NewSession
        from persistence_assembly import open_persistence, profile_scope

        discover_plugins()
        db = open_persistence(profile_scope())
        self.addCleanup(db.close)
        if phase == "fresh":
            self.assertTrue(build("prepare")["ok"])
            db.sessions.create(NewSession(session_id=CHAT, source="cli"))
            self.assertTrue(build("start", stored=CHAT, plan=True)["ok"])
            self.catalog()
            self.concurrent()
            self.reload()
            self.catalog()
            db.sessions.end(CHAT, "exit")
        else:
            self.assertIsNotNone(db.sessions.get(CHAT))
            db.sessions.reopen(CHAT)
            self.catalog()
            # Only the handler for the saved Plan can reject a later stage this way.
            self.exact(REVIEW)
            call = {"name": REVIEW, "arguments": {"stage": "art"}}
            answer = bridge("tool_call", {"calls": [call]})
            self.assertEqual(answer.get("code"), "WRONG_STAGE", answer)
        plan = build("plan", stored=CHAT)["plan"]
        self.assertEqual(plan["shown"], "brief", plan)
        self.assertEqual(plan["review"], 1, plan)
        self.assertEqual(plan["approved"], [], plan)
        self.assertEqual(plan["cards"]["brief"]["title"], BRIEF["title"])


def main():
    sys.path.insert(0, str(ROOT / "tools/ci"))
    from clean_install_check import work_parent

    parent = work_parent(os.environ, Path.home() / ".hermes")
    with tempfile.TemporaryDirectory(prefix="hr-discovery-", dir=parent) as tmp:
        home = Path(tmp).resolve() / ".hermes/profiles/hermretro"
        (home / "plugins").mkdir(parents=True)
        (home / "plugins/hermretro").symlink_to(ROOT, target_is_directory=True)
        (home / "config.yaml").write_text("plugins:\n  enabled: [hermretro]\n")
        for phase in ("fresh", "resume"):
            print(f"Checking {phase} Studio discovery", flush=True)
            env = dict(
                PATH=os.environ["PATH"],
                HOME=tmp,
                HERMES_HOME=str(home),
                HERMES_DISABLE_LAZY_INSTALLS="1",
                HERMRETRO_DISCOVERY_PHASE=phase,
            )
            command = [sys.executable, "-I", __file__, "--studio"]
            try:
                subprocess.run(command, env=env, cwd=tmp, stdin=subprocess.DEVNULL, timeout=120, check=True)
            except (subprocess.CalledProcessError, subprocess.TimeoutExpired) as error:
                raise SystemExit(
                    f"{phase} discovery failed: {error}\nFIX: use Hermes's Python and check the failed "
                    "lookup against its tool bridge (.agents/skills/hermretro-dev-testing/references/testing.md)."
                ) from error


if __name__ == "__main__":
    if sys.argv[1:] == ["--studio"]:
        # Run the precise case. A missing or renamed test must fail both CI and local runs.
        unittest.main(argv=[__file__, "Discovery.test_studio"])
    else:
        main()
