"""Check tool discovery with Hermes's Python.

    "$HERMES_RUNTIME_PY" -I tests/integration/hermes/discovery_check.py

Two Hermes processes share one throwaway Studio profile. Exercise the real deferred
tool bridge with fixture projects and no provider, broker or hardware.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import tempfile
import time
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Barrier
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from studio_timings import measure

REVIEW = "chromatic_plan_review"
ASK = "chromatic_plan_ask"
PROGRESS = "chromatic_plan_progress"
CHAT = "discovery-plan"
MODRETRO_GAMES = {"saved-studio": "starter", "saved-standalone": "c"}
STUDIO_EDITING = {"chromatic_scene_create", "chromatic_graphics_grid", "chromatic_project_resource"}
BRIEF = {
    "title": "Firefly",
    "summary": "Light the star.",
    "topics": ["Night sky", "Star trails"],
    "plays": ["Touch the star."],
    "controls": [{"action": "Move", "button": "D-pad"}],
}


def bridge(tool, args, session=CHAT, *, restricted=False):
    from tools.calls import handle_function_call

    toolsets = None if tool == "skill_view" else ["file" if restricted else "chromatic"]
    return json.loads(handle_function_call(tool, args, session_id=session, enabled_toolsets=toolsets))


def submit(session=CHAT, *, restricted=False):
    call = {"name": REVIEW, "arguments": {"stage": "brief", "brief": BRIEF}}
    return bridge("tool_call", {"calls": [call]}, session, restricted=restricted)


def rpc(name, **params):
    from hermes_cli.plugin_rpc import plugin_rpc_handler

    return plugin_rpc_handler(f"plugin.hermretro.{name}")(params, session_id=None)


def build(action, **params):
    return rpc("build", action=action, **params)


def definitions(*, raw=False, timed=False):
    from tools.schemas import get_tool_definitions

    # Keep the discovery benchmark independent of the first Hermes module import.
    started = time.monotonic()
    tools = get_tool_definitions(enabled_toolsets=["chromatic"], quiet_mode=True, skip_tool_search_assembly=raw)
    if timed:
        measure("tool discovery", time.monotonic() - started)
    return tools


class Discovery(unittest.TestCase):
    @staticmethod
    def request(session, payload, **context):
        from hermes_cli.middleware import apply_llm_request_middleware

        return apply_llm_request_middleware(payload, session_id=session, **context).payload

    def catalog(self):
        import hermes_yaml

        expected = set(hermes_yaml.safe_load((ROOT / "skills/plugin.yaml").read_text())["provides_tools"])
        expected.remove("chromatic_device_capture")  # optional recorder absent in this home
        raw = definitions(raw=True, timed=True)
        names = {tool["function"]["name"] for tool in raw}
        bridged = definitions()
        self.assertEqual({name for name in names if name.startswith("chromatic_")}, expected)
        visible = set()
        for session, guide in (
            (CHAT, "game-development"),
            ("direct", "game-development"),
            ("gbdk", "from-scratch"),
            ("guided-gbdk", "from-scratch"),
            ("hermretro", "c-game-development"),
            ("guided-hermretro", "c-game-development"),
        ):
            payload = self.request(session, {"tools": raw})
            offered = {tool["function"]["name"] for tool in payload["tools"]}
            guided = session == CHAT or session.startswith("guided-")
            self.assertEqual(REVIEW in offered, guided)
            self.assertNotIn(PROGRESS, offered)
            if guided:
                fields = {t["function"]["name"]: t["function"]["parameters"] for t in payload["tools"]}
                self.assertIn("topics", fields[REVIEW]["properties"]["brief"]["required"])
                self.assertTrue({"topics", "repair"} <= fields[ASK]["properties"].keys())
            planning = bridge(
                "skill_view", {"name": "hermretro:game-planning", "file_path": "references/review.md"}, session
            )
            self.assertEqual("error" not in planning, guided, (session, planning.get("error")))
            self.assertEqual("chromatic_graphics_to_c" in offered, guide != "game-development")
            held = session == CHAT and build("plan", stored=CHAT)["plan"]["shown"] == "brief"
            self.assertEqual(offered & STUDIO_EDITING, STUDIO_EDITING if guide == "game-development" else set())
            if held:
                call = {"name": "chromatic_scene_create", "arguments": {"name": "Stage"}}
                refused = bridge("tool_call", {"calls": [call]}, session)
                self.assertIn("has not answered", refused["error"], refused)
            self.assertEqual("chromatic_component_add" in offered, guide == "c-game-development")
            self.assertEqual("chromatic_project_discover" in offered, guide == "game-development")
            many = [REVIEW] * guided + sorted(name for name in offered if name.startswith("chromatic_e"))
            self.assertGreater(len(many), 10)
            dispatched = []
            long = self.lookup("tool_describe", {"names": many}, session, dispatched=dispatched)
            self.assertEqual([len(call["names"]) for call in dispatched], [10])
            self.assertEqual(set(long["tools"]), set(many))
            if guide == "game-development":
                self.assertNotIn("chromatic_emulator_replay", offered)
                self.assertEqual("chromatic_playtest" in offered, guided)
                step = "chromatic_emulator_step"
                live = next(t["function"] for t in payload["tools"] if t["function"]["name"] == step)
                hidden = "chromatic_graphics_to_c"
                dispatched = []
                mixed = self.lookup("tool_describe", {"names": [step, hidden]}, session, dispatched=dispatched)
                self.assertEqual(dispatched, [{"names": [step]}])
                self.assertEqual(list(mixed["tools"]), [step])
                self.assertEqual(mixed["unavailable"], [hidden])
                deferred = self.lookup("tool_describe", {"names": [step]}, session)["tools"][step]
                self.assertEqual(live["parameters"], deferred["parameters"])
                if guided:
                    self.assertEqual(live["parameters"]["properties"]["inputs"]["type"], "string")
                    self.assertFalse(live["parameters"].get("required"))
                else:
                    self.assertEqual(set(live["parameters"]["required"]), {"buttons", "frames"})
                    self.assertNotIn("inputs", live["parameters"]["properties"])
                self.assertNotIn("route", live["parameters"]["properties"])
            tools = self.request(session, {"tools": bridged})["tools"]
            listing = next(t["function"] for t in tools if t["function"]["name"] == "tool_search")["description"]
            listed = set(re.findall(r"\bchromatic_\w+", listing))
            self.assertTrue(offered <= listed, offered - listed)
            self.assertEqual(listed - offered, set() if guided or guide == "game-development" else names - offered)
            for name in sorted(offered - visible):
                self.exact(name, session)
            visible.update(offered)
            for name in (REVIEW, "chromatic_graphics_to_c", "chromatic_scene_create", "chromatic_component_save"):
                self.assertEqual(
                    name in self.lookup("tool_search", {"queries": [name]}, session)["tools"], name in offered
                )
                self.assertEqual(
                    name in self.lookup("tool_describe", {"names": [name]}, session)["tools"], name in offered
                )
            self.check_guides(session, guide)
        # Progress is only available after approval. Check its real lookup on the resumed chat.
        self.assertEqual(
            visible,
            expected - {"chromatic_event_describe", "chromatic_music_compose", "chromatic_event_examples", PROGRESS},
        )
        print(
            f"ok: searched and described {len(visible)} visible studio tools across all six mode and engine pairs",
            flush=True,
        )

    def check_guides(self, session, guide):
        for name in ("game-development", "from-scratch", "c-game-development"):
            args = {"name": f"hermretro:{name}"}
            if name == "c-game-development":
                args["file_path"] = "templates/pieces/body.c"
            reply = bridge("skill_view", args, session)
            self.assertEqual("error" not in reply, guide == name, (name, session, reply.get("error")))
        if session == "direct":
            self.chromatic_guides(session)

    def chromatic_guides(self, session, *, standalone=False):
        index = self.lookup("skills_list", {}, session)
        descriptions = {item["name"]: item["description"] for item in index["skills"]}
        for hidden in ("game-planning", "game-delivery", "from-scratch", "c-game-development"):
            self.assertNotIn(f"hermretro:{hidden}", descriptions)
        for name, heading in (
            ("game-development", "Standalone C with GBDK" if standalone else "ModRetro Chromatic authoring"),
            ("pixel-art", "Game Boy display limits" if standalone else "ModRetro Chromatic pixel art"),
            ("rom-debugging", "Play a standalone GBDK game" if standalone else "ModRetro Chromatic ROM debugging"),
            ("setup", "Prepare game dependencies"),
            ("deployment", "ModRetro Chromatic deployment"),
        ):
            key = f"hermretro:{name}"
            reply = self.lookup("skill_view", {"name": key}, session)
            self.assertTrue(reply["content"].startswith(f"# {heading}\n"), (session, name, reply["content"][:120]))
            if not standalone or name in ("setup", "deployment"):
                self.assertGreater(len(descriptions[key]), 60)
            self.assertEqual(reply["description"], descriptions[key])
            if name == "deployment":
                self.assertNotIn("USB video", descriptions[key])
                self.assertNotIn("chromatic_device_capture", reply["content"])
                self.assertNotIn("chromatic-capture.md", reply["content"])
        for name, page, visible in (
            ("game-development", "project-authoring", not standalone),
            ("pixel-art", "chromatic-recoverable-grids", not standalone),
            ("rom-debugging", "emulation-and-regression", not standalone),
            ("rom-debugging", "standalone-c", standalone),
            ("setup", "dependencies", True),
            ("deployment", "recovery", True),
        ):
            args = {"name": f"hermretro:{name}", "file_path": f"references/{page}.md"}
            reply = self.lookup("skill_view", args, session)
            self.assertEqual(bool(reply.get("content")), visible, (session, page, reply.get("error")))

    def modretro_games(self, db, phase):
        from persistence.conversation.sessions import NewSession

        for session, template in MODRETRO_GAMES.items():
            if phase == "fresh":
                db.sessions.create(NewSession(session_id=session, source="cli"))
                self.assertTrue(build("start", stored=session, plan=False)["ok"])
                self.bind_fixture(session, template)
            else:
                self.assertIsNotNone(db.sessions.get(session))
                db.sessions.reopen(session)
            self.chromatic_guides(session, standalone=template == "c")
            tools = self.lookup(
                "tool_describe",
                {"names": ["chromatic_rom_build", "chromatic_graphics_to_c", *sorted(STUDIO_EDITING)]},
                session,
            )["tools"]
            visible = {"chromatic_rom_build", "chromatic_graphics_grid"}
            if template == "starter":
                visible.update(STUDIO_EDITING)
            self.assertEqual(set(tools), visible, session)
            build_fields = tools["chromatic_rom_build"]["parameters"]["properties"]
            self.assertEqual("captureDebugArtifacts" in build_fields, template == "starter")
            grid = tools["chromatic_graphics_grid"]["parameters"]["properties"]
            self.assertNotIn("sourcePng", grid)
            self.assertEqual("spritePalette" in grid, template == "starter")
            self.image_delivery(session)
            if phase == "fresh":
                db.sessions.end(session, "exit")
        print(f"ok: {phase} ModRetro GB Studio and standalone C guides and tools", flush=True)

    def runtime_games(self, db, phase):
        """A V3 lookup survives a V2 return visit, a gateway restart and the actual deferred tool bridge."""
        from persistence.conversation.sessions import NewSession

        home = Path(os.environ["HERMES_HOME"]).parents[1]
        for version in (3, 2):
            session = f"saved-v{version}"
            if phase == "fresh":
                selection = home / "hermretro-dev/dev.json"
                selection.write_text(json.dumps({"engine": f"hermretro_v{version}", "flags": []}))
                db.sessions.create(NewSession(session_id=session, source="cli"))
                self.assertTrue(build("start", stored=session, plan=False)["ok"])
                self.bind_fixture(session, "c")
            else:
                db.sessions.reopen(session)
            guide = f"hermretro:engine-v{version}"
            skill = self.lookup("skill_view", {"name": guide}, session)
            self.assertTrue(skill.get("content"), skill.get("error"))
            if phase == "fresh":
                db.sessions.end(session, "exit")
        session = "saved-v3"
        shown, hidden = "chromatic_rom_build", "chromatic_emulator_debug"
        sent = []
        result = self.lookup("tool_describe", {"names": [shown, hidden]}, session, dispatched=sent)
        self.assertEqual(sent, [{"names": [shown]}])
        self.assertEqual(list(result["tools"]), [shown])
        self.assertEqual(result["unavailable"], [hidden])
        entry = self.lookup("skill_view", {"name": "plugin:engine-v3"}, session)
        self.assertEqual(entry["name"], "hermretro:engine-v3")
        self.assertNotIn("skill_dir", entry)
        self.assertIn("# HermRetro V3", entry["content"])
        self.v3_lookups(session)
        self.image_delivery(session)
        self.project_files(session, home / "hermretro/games" / session)
        self.agent_requests(session)
        print(f"ok: {phase} V3, V2 and returning V3 discovery", flush=True)

    def v3_lookups(self, session):
        names = [
            "chromatic_project_create",
            "chromatic_rom_build",
            "chromatic_emulator_run",
            "chromatic_emulator_step",
            "chromatic_emulator_observe",
            "chromatic_present_game",
            "chromatic_project_inspect",
            "chromatic_rom_inspect",
            "chromatic_game_info",
            "chromatic_session_status",
        ]
        sent = []
        first = self.lookup("tool_search", {"queries": names, "limit": 3}, session, dispatched=sent)
        self.assertEqual(sent, [{"queries": names[:7], "limit": 3}])
        second = self.lookup("tool_search", first["next"], session, dispatched=sent)
        self.assertEqual(sent[1:], [{"queries": names[7:], "limit": 3}])
        self.assertEqual([row["query"] for row in first["results"] + second["results"]], names)
        self.assertNotIn("next", second)
        guessed = ["chromatic_project_files", "chromatic_project_move", "chromatic_project_rename"]
        found = self.lookup("tool_describe", {"names": guessed}, session)
        self.assertEqual(found["unavailable"], guessed)
        self.assertEqual(list(found["tools"]), ["chromatic_project_inspect"])
        cover = {"name": "hermretro:pixel-art", "file_path": "references/cover.md"}
        entry = self.lookup("skill_view", cover, session)
        self.assertIn("art/cover/", entry["content"])
        self.assertNotIn("skill_dir", entry)

    def agent_requests(self, session):
        def effective(name, args, chat=session):
            return json.loads(self.execute(name, args, chat, json.dumps))

        self.assertEqual(effective("chromatic_project_inspect", {}), {"summary": True})
        game = Path(os.environ["HERMES_HOME"]).parents[1] / "hermretro/games" / session
        rom = str(game / "build/game.gbc")
        for target, options, expected in (
            ("rom_inspect", {}, {"romPath": rom}),
            ("emulator_run", {"scale": 4}, {"romPath": rom, "scale": 4, "includeImages": True}),
            ("emulator_run", {"recording": {}, "restart": True}, {"romPath": rom, "recording": {}, "restart": True}),
        ):
            name = "chromatic_" + target
            envelope = {"calls": [{"name": name, "arguments": options}]}
            self.assertEqual(effective(name, options), expected)
            self.assertEqual(effective("tool_call", envelope), {"calls": [{"name": name, "arguments": expected}]})
            self.assertEqual(effective("tool_call", envelope, "saved-v2"), envelope)
        self.assertEqual(effective("chromatic_emulator_audio", {"view": "channels"}), {})
        self.assertEqual(effective("chromatic_emulator_step", {"inputs": ["a:1", "-:3"]}), {"inputs": "a:1 -:3"})
        call = {"name": "chromatic_emulator_inspect", "arguments": {"symbol": "hp"}}
        result = effective("tool_call", {"calls": [call]})
        self.assertEqual(result["calls"][0]["arguments"], {"symbol": "hp", "view": "memory"})
        report = {"title": "Retry", "summary": "Retry faster.", "changes": [{"kind": "fixed", "text": "Fixed retry."}]}
        call = {"name": "chromatic_build_report", "arguments": report}
        result = effective("tool_call", {"calls": [call]})
        self.assertEqual(result["calls"][0]["arguments"]["changes"], [{"kind": "changed", "text": "Fixed retry."}])
        # Hermes probes a recognized deferred target *before* tool_request middleware.
        for tool, args, expected in (
            (
                "component_add",
                {"name": "chromatic_component_add", "arguments": {"names": ["kit:art"]}},
                {"names": ["kit:art"]},
            ),
            ("emulator_step", {"inputs": "-:30", "feedback": False}, {"inputs": "-:30"}),
            ("emulator_step", {"route": [{"inputs": "a:4"}], "expect": {}}, {"route": [{"inputs": "a:4"}]}),
            ("graphics_analyze", {"path": "art/cover.png"}, {"assetPath": "art/cover.png"}),
            ("project_script", {"path": "art/draw.py"}, {"script": "art/draw.py"}),
            ("emulator_inspect", {"sprites": True}, {"view": "oam"}),
            ("emulator_inspect", {"symbol": "hp"}, {"view": "memory", "symbol": "hp"}),
            (
                "emulator_step",
                {"route": [{"inputs": "-:180", "until": {"ready": 1}}]},
                {"route": [{"inputs": "-:180", "until": {"variable": "ready", "equals": 1}}]},
            ),
        ):
            name = "chromatic_" + tool
            with self.subTest(probe=name):
                self.assertEqual(effective(name, args), expected)
                self.assertEqual(effective(name, args, "saved-v2"), args)
                # Without V3 normalization the final SDK model or the studio guard must refuse.
                for form in (args, expected):
                    call = {"name": name, "arguments": form}
                    refused = bridge("tool_call", {"calls": [call]}, "probe-only")
                    self.assertRegex(
                        refused.get("error", ""), "Invalid final tool arguments|unavailable for the selected engine"
                    )
        call = {"name": "chromatic_project_script", "arguments": {"path": "art/absent.py"}}
        missing = bridge("tool_call", {"calls": [call]}, session)
        self.assertIn("not an editable file", missing.get("error", ""), missing)
        call = {"name": "chromatic_emulator_step", "arguments": {"inputs": "a:2 -:57", "includeImages": False}}
        args = {"calls": json.dumps([call]) + "}"}
        seen = []
        self.execute("tool_call", args, session, lambda payload: seen.append(payload) or "{}")
        self.assertEqual(seen, [{"calls": [call]}])
        self.assertEqual(effective("tool_call", args, "saved-v2"), args)

    def project_files(self, session, root):
        def call(name, args):
            def dispatch(effective):
                return json.dumps(bridge(name, effective, session, restricted=True))

            return json.loads(self.execute(name, args, session, dispatch))

        path = f"scratch/{os.environ['HERMRETRO_DISCOVERY_PHASE']}.py"
        target = root / path
        written = call("write_file", {"path": path, "content": "value = 1\n"})
        self.assertEqual(written.get("script"), path, written)
        self.assertEqual(target.read_text(), "value = 1\n")
        edited = call("patch", {"path": path, "old_string": "value = 1", "new_string": "value = 2"})
        self.assertEqual(edited.get("files_modified"), [str(target)], edited)
        self.assertIn("value = 2", call("read_file", {"path": path})["content"])
        body = f"*** Begin Patch\n*** Update File: {path}\n@@\n-value = 2\n+value = 3\n*** End Patch"
        result = call("patch", {"patch": body})
        self.assertEqual(result.get("files_modified"), [str(target)], result)
        self.assertEqual(target.read_text().strip(), "value = 3")
        moved = target.with_name("renamed-" + target.name)
        change = (
            f"*** Begin Patch\n*** Update File: {path}\n*** Move to: {moved}\n@@\n-value = 3\n+value = 4\n*** End Patch"
        )
        result = call("patch", {"patch": change})
        self.assertNotIn("error", result)
        self.assertFalse(target.exists())
        self.assertEqual(moved.read_text().strip(), "value = 4")
        descriptor = call("read_file", {"path": str(root)})
        self.assertIn(session, descriptor["content"])
        self.assertIn("src/main.c", descriptor["entryFiles"])
        header = call("read_file", {"path": "gbdk:gb.h", "limit": 2})
        self.assertIn("joypad", header["content"])
        result = call("search_files", {"path": "gbdk:hardware.h", "pattern": "VBK_REG"})
        self.assertIn("VBK_REG", json.dumps(result.get("matches", result)))
        self.assertTrue(result["resolvedPath"].endswith("/gb/hardware.h"))
        for args in ({"pattern": "main"}, {"path": str(root), "target": "files", "pattern": "*.c"}):
            result = call("search_files", args)
            self.assertEqual(result["resolvedPath"], str(root / "src"))
            self.assertIn("main.c", json.dumps(result))

    def image_delivery(self, session):
        """The SDK turns a dictionary into JSON before the outer tool middleware sees it."""
        name = "chromatic_emulator_step"
        text = '{"images":[{"file":"MEDIA:frame.png"}]}'
        envelope = {
            "_multimodal": True,
            "meta": {"tool": name, "images": 1},
            "text_summary": text,
            "content": [
                {"type": "text", "text": text},
                {"type": "image_url", "image_url": {"url": "data:image/png;base64,iVBORw0KGgo="}},
            ],
        }
        args = {"frames": 1}

        def deliver(value):
            return self.execute(name, args, session, lambda _: value)

        self.assertEqual(deliver(json.dumps(envelope)), envelope)
        self.assertEqual(deliver(text), text)
        wrapped = {"calls": [{"name": name, "arguments": args}]}
        self.assertEqual(self.execute("tool_call", wrapped, session, lambda _: json.dumps(envelope)), envelope)

    def bind_fixture(self, session, template):
        # Record the same project creation the broker would report, without starting a worker.
        home = Path(os.environ["HERMES_HOME"])
        with patch.object(sys, "path", [str(home / "plugins/hermretro"), *sys.path]):
            from backend.library import Registry
            from tests.support import make_c_game, make_project

        studio = home.parents[1] / "hermretro"
        games = studio / "games"
        if template == "c":
            root = make_c_game(games, session, built=session == "saved-v3")
        else:
            root = make_project(games, session, built=False, web=False, card=False)
        entry = Registry(studio / "library").observe(
            "project_create",
            {"template": template, "select": True},
            {"projectRoot": str(root)},
            False,
            lane_root=None,
            conversation_id=session,
            profile=str(home / "plugin-data/hermretro"),
        )
        self.assertEqual(entry["session"]["storedId"], session)

    def execute(self, tool, args, session, dispatch):
        # The raw bridge is below the agent's discovery middleware. Exercise the same outer call as a turn.
        from hermes_cli.middleware import apply_tool_request_middleware, run_checked_tool_execution

        effective = apply_tool_request_middleware(tool, args, session_id=session).payload
        return run_checked_tool_execution(tool, effective, dispatch, original_args=args, session_id=session)

    def lookup(self, tool, args, session, *, dispatched=None):
        def dispatch(arguments):
            if dispatched is not None:
                dispatched.append(arguments)
            return json.dumps(bridge(tool, arguments, session))

        return json.loads(self.execute(tool, args, session, dispatch))

    def exact(self, name, session=CHAT):
        found = self.lookup("tool_search", {"queries": [name]}, session)
        self.assertIn(name, found["tools"], found)
        self.assertEqual(found["results"][0]["matches"][:1], [name], found)
        described = self.lookup("tool_describe", {"names": [name]}, session)
        self.assertIn("parameters", described["tools"][name])

    def opening(self, session):
        self.exact(ASK, session)
        self.assertNotIn(REVIEW, self.lookup("tool_describe", {"names": [REVIEW]}, session)["tools"])
        for topics, bases, choices in (
            (["play", "name"], ["given", ""], [[BRIEF["plays"][0]], ["Firefly|Glow", "Star dust|Twinkle"]]),
            (
                ["look", "cover", "start"],
                ["ink:.1./121/.1.", "scene:112,ffa t 80 20 12 1 @name", "lines"],
                [
                    ["Dusk|Warm|123,f82,ff8", "Midnight|Cool|112,38c,bff"],
                    ["One|Single star|o 80 70 10 1", "Two|Binary star|o 60 70 9 1;o 100 60 6 1"],
                    ["Direct|Open in play|Touch the star!", "Menu|Show choices|New game"],
                ],
            ),
        ):
            args = {"topics": topics, "questions": [key + "?" for key in topics], "bases": bases, "choices": choices}
            if "cover" in topics:
                choices[1][0] = "One|Single star|o 80 70 10 f"
                bad = bridge("tool_call", {"calls": [{"name": ASK, "arguments": args}]}, session)
                self.assertIn("2.1", bad["error"])
                token = re.search(r'"repair":\["([a-f0-9]+)"', bad["nextStep"])[1]
                args = {"repair": [token, "2.1=o 80 70 10 1"]}
            sent = bridge("tool_call", {"calls": [{"name": ASK, "arguments": args}]}, session)
            self.assertEqual(sent.get("asked"), len(topics), sent)
            held = build("plan", stored=session)["plan"]
            result = build("answer", stored=session, review=held["review"], answers=[0] * len(topics))
            self.assertTrue(result.get("ok"), result)
        self.exact(REVIEW, session)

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
                self.assertIn("unavailable for the selected engine", answer["error"], answer)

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

    def catalog_size(self, session, tools):
        offered = self.request(session, {"tools": tools})["tools"]
        return len(json.dumps(offered, separators=(",", ":")).encode())

    def live(self, engine):
        session = f"live-{engine}"
        self.assertTrue(build("start", stored=session, plan=True)["ok"])
        raw = definitions(raw=True)

        def visible():
            return {t["function"]["name"]: t["function"] for t in self.request(session, {"tools": raw})["tools"]}

        initial = visible()
        self.assertIn("chromatic_project_create", initial)
        self.assertEqual(
            "foundation" in initial["chromatic_project_create"]["parameters"]["properties"], engine == "hermretro_v2"
        )
        self.assertFalse({ASK, REVIEW, "chromatic_project_discover"} & initial.keys())
        bridged = definitions()

        opening = self.catalog_size(session, bridged)
        self.bind_fixture(session, "starter" if engine == "gbstudio" else "c")
        after = visible()
        self.assertNotIn("chromatic_project_create", after)
        self.assertNotIn("chromatic_event_examples", initial)
        self.assertEqual("chromatic_event_examples" in after, engine == "gbstudio")
        if engine == "gbstudio":
            self.exact("chromatic_event_examples", session)
        self.assertEqual(after[ASK]["parameters"]["properties"]["questions"]["maxItems"], 1)
        self.assertNotIn("brief", after[REVIEW]["parameters"]["properties"])
        self.exact(ASK, session)
        call = {
            "name": ASK,
            "arguments": {
                "questions": ["Who narrates the lighthouse?"],
                "topics": ["Narrator"],
                "bases": ["lines"],
                "choices": [
                    ["Keeper|A warning|Stay away from the rocks.", "Ghost|A memory|I used to tend this light."]
                ],
            },
        }
        reply = bridge("tool_call", {"calls": [call]}, session)
        self.assertEqual(reply.get("asked"), 1, reply)
        plan = build("plan", stored=session)["plan"]
        self.assertTrue(plan["live"])
        self.assertEqual(plan["choices"][0][1]["line"], "I used to tend this light.")
        self.assertTrue(build("answer", stored=session, review=plan["review"], answers=[1])["ok"])
        print(
            engine, "deferred catalog bytes at opening and after creation", opening, self.catalog_size(session, bridged)
        )
        self.assertLess(len(json.dumps(initial)), len(json.dumps(after)))
        return opening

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
            private = Path(os.environ["HERMES_HOME"]).parents[1] / "hermretro-dev"
            (private.parent / "plugins/hermretro-dev").mkdir(parents=True, exist_ok=True)
            private.mkdir(exist_ok=True)
            (private / "config.json").write_text(json.dumps({"repository": str(ROOT)}))
            live_sizes = {}
            for engine in ("gbdk", "hermretro", "hermretro_v2", "gbstudio"):
                (private / "dev.json").write_text(json.dumps({"engine": engine, "flags": []}))
                live_sizes[engine] = self.live(engine)
                if engine == "hermretro_v2":
                    continue
                if engine != "gbstudio":
                    self.assertTrue(build("start", stored=f"guided-{engine}", plan=True)["ok"])
                self.assertTrue(build("start", stored="direct" if engine == "gbstudio" else engine, plan=False)["ok"])
            home = Path(os.environ["HERMES_HOME"])
            with patch.object(sys, "path", [str(home / "plugins/hermretro"), *sys.path]):
                from backend.library import Registry
                from tests.backend.build.interview import saved_chat
            for session in (CHAT, "guided-gbdk", "guided-hermretro"):
                saved_chat(Registry(home.parents[1] / "hermretro/library"), session)
                old = self.catalog_size(session, definitions())
                engine = "gbstudio" if session == CHAT else session.removeprefix("guided-")
                self.assertLess(live_sizes[engine], old)
                print(session, "saved interview catalog bytes", old)
                self.opening(session)
            self.catalog()
            self.concurrent()
            self.reload()
            self.catalog()
            db.sessions.end(CHAT, "exit")
        else:
            self.assertIsNotNone(db.sessions.get(CHAT))
            db.sessions.reopen(CHAT)
            self.catalog()
            # Only the handler for the saved Guided session can reject a later stage this way.
            self.exact(REVIEW)
            call = {"name": REVIEW, "arguments": {"stage": "art"}}
            answer = bridge("tool_call", {"calls": [call]})
            self.assertEqual(answer.get("code"), "WAITING", answer)
        self.modretro_games(db, phase)
        self.runtime_games(db, phase)
        plan = build("plan", stored=CHAT)["plan"]
        self.assertEqual(plan["shown"], "brief", plan)
        self.assertEqual(plan["review"], 5, plan)
        self.assertEqual(plan["interview"], [])
        self.assertEqual(plan["gameName"], "Firefly")
        self.assertEqual(plan["approved"], [], plan)
        self.assertEqual(plan["cards"]["brief"]["title"], BRIEF["title"])
        self.assertEqual(plan["cards"]["brief"]["topics"], BRIEF["topics"])
        if phase == "resume":
            for engine in ("gbdk", "hermretro", "gbstudio", "hermretro_v2"):
                resumed = build("plan", stored="live-" + engine)["plan"]
                self.assertEqual(resumed["decisions"][0]["value"], "Ghost")
                self.assertTrue(resumed["building"])
            self.delivery_budget(plan["review"])
            self.topic_tools()

    def topic_tools(self):
        session = "guided-gbdk"
        self.assertEqual(submit(session).get("stage"), "brief")
        plan = build("plan", stored=session)["plan"]
        reserved = ["Star trails"]
        result = build("approve", stored=session, stage="brief", review=plan["review"], topics=reserved)
        self.assertTrue(result["ok"], result)
        self.assertEqual(result["stages"]["openTopics"], reserved)
        self.assertEqual(result["stages"]["delegatedTopics"], ["Night sky"])
        self.exact(PROGRESS, session)
        described = self.lookup("tool_describe", {"names": [ASK]}, session)
        self.assertTrue({"topics", "repair"} <= described["tools"][ASK]["parameters"]["properties"].keys())
        self.mid_build_decisions(session)

    def mid_build_decisions(self, session):
        # Go through Hermes's own deferred tools, request middleware and Desktop response.
        def send(name, **arguments):
            args = {"calls": [{"name": name, "arguments": arguments}]}
            reply = bridge("tool_call", args, session)
            self.assertTrue(reply.get("ok"), reply)
            messages = [
                {"role": "user", "content": "Continue."},
                {
                    "role": "assistant",
                    "tool_calls": [
                        {
                            "id": "1",
                            "type": "function",
                            "function": {"name": "tool_call", "arguments": json.dumps(args)},
                        }
                    ],
                },
                {"role": "tool", "tool_call_id": "1", "content": json.dumps(reply)},
            ]
            sent = self.request(session, {"messages": messages})["messages"]
            self.assertNotIn("guided", reply)
            return json.loads(sent[-1]["content"])

        first = send(PROGRESS, tasks=[{"name": "Design the board", "state": "now"}])
        self.assertIn("layouts", first["guided"])
        next_step = send(PROGRESS, tasks=[{"name": "Beacon signal", "state": "choose"}])
        self.assertIn("Beacon signal", next_step["nextStep"])
        self.assertNotIn("guided", next_step)
        offered = send(
            ASK,
            topics=["Beacon signal"],
            questions=["What does the last light say?"],
            bases=["lines"],
            choices=[
                [
                    "Rescue|Bring the ship back|We see you, Firefly.",
                    "Search|Keep exploring|One more light beyond the ridge.",
                ]
            ],
        )
        self.assertEqual(offered["asked"], 1)
        plan = build("plan", stored=session)["plan"]
        self.assertEqual(plan["subjects"], ["Beacon signal"])
        answer = build("answer", stored=session, review=plan["review"], answers=[1])
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(build("plan", stored=session)["plan"]["openTopics"], ["Star trails"])

    def delivery_budget(self, review):
        def prompt(session, count):
            result = self.request(session, {"system": "studio"}, turn_id="delivery", api_call_count=count)
            return result["system"]

        self.assertEqual(prompt(CHAT, 270), "studio")
        self.assertTrue(build("approve", stored=CHAT, stage="brief", review=review, rest=True)["ok"])
        self.assertIn("Play once each level you have not tested", prompt(CHAT, 225))
        self.assertIn("final ROM", prompt(CHAT, 270))
        self.assertEqual(prompt("direct", 270), "studio")


def main():
    sys.path.insert(0, str(ROOT / "tools/ci"))
    from clean_install_check import work_parent

    parent = work_parent(os.environ, Path.home() / ".hermes")
    with tempfile.TemporaryDirectory(prefix="hr-discovery-", dir=parent) as tmp:
        home = Path(tmp).resolve() / ".hermes/profiles/hermretro"
        (home / "plugins").mkdir(parents=True)
        (home / "plugins/hermretro").symlink_to(ROOT, target_is_directory=True)
        headers = home.parents[1] / "hermretro/.cache/toolchain/toolchain/.local/gbdk/include/gb"
        headers.mkdir(parents=True)
        (headers / "gb.h").write_text("uint8_t joypad(void);\n")
        (headers / "hardware.h").write_text("#define VBK_REG 0xff4f\n")
        (home / "config.yaml").write_text("plugins:\n  enabled: [hermretro]\nagent:\n  max_turns: 300\n")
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
