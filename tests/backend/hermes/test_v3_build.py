"""The explicit V3 build shortcut has the same authority and failure modes as the two separate tools."""

import json
import shutil
import subprocess
import sys
import unittest
from dataclasses import replace
from pathlib import Path
from unittest.mock import Mock, patch

from backend.hermes import catalog, contracts, guides, host, scope
from backend.publish.gateway.tools import PUBLISH_TOOL
from backend.system import engines, paths, script_runner
from tests.support import isolated_home, make_c_game


class ConvertAndBuild(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = self.game("owner", engines.HERMRETRO_V3)
        self.art = self.root / "assets/art/make.py"
        self.output = self.root / "src/baked/game_extra.c"
        self.ctx = Mock()
        self.ctx.get_config = lambda _key, default=None: default
        self.tool = host.make_tool_handler(self.ctx, {"name": "rom_build"})
        self.compile = self.enterContext(patch.object(host, "engine_call"))
        self.compile.return_value = ({"ok": True, "result": {"structuredContent": {"success": True}}}, None)
        self.runner = script_runner.run
        self.script = self.enterContext(patch.object(script_runner, "run", side_effect=self.convert))

    def game(self, chat, engine):
        root = make_c_game(self.home.base, chat)
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", root, dirs_exist_ok=True)
        registry = host.registry()
        row = registry.upsert(str(root), engine=engine)
        registry.bind(row["id"], chat, host.profile_identity())
        return root

    def convert(self, work, script, args, prefer_art, runtime, error_detail, game_modules):
        self.assertFalse(game_modules)
        self.assertNotEqual(work, self.root)
        self.assertEqual((script, args, runtime), ("assets/art/make.py", [], True))
        self.assertEqual((work / script).read_bytes(), self.art.read_bytes())
        (work / "src/baked/game_extra.c").write_text("int sky;")
        return 0, "converted"

    def invoke(self, args, chat="owner"):
        return json.loads(self.tool(args, session_id=chat, conversation_id=chat))

    def test_conversion_commits_before_a_normal_build_and_never_forwards_the_host_option(self):
        def build(name, args, kwargs, policy):
            self.assertEqual(self.output.read_text(), "int sky;")
            self.assertEqual((name, args, kwargs["session_id"]), ("rom_build", {"detail": "full"}, "owner"))
            self.assertEqual(policy["converted_game"], scope.current("owner").source_identity)
            return {"ok": True, "result": {"structuredContent": {"success": True}}}, None

        self.compile.side_effect = build
        arguments = {"convert": True, "detail": "full"}
        answer = self.invoke(arguments)
        self.assertTrue(answer["structuredContent"]["success"])
        self.assertTrue(answer["buildRef"])
        self.assertEqual(
            answer["conversion"], {"output": "converted", "changed": 1, "files": ["src/baked/game_extra.c"]}
        )
        self.assertEqual(arguments, {"convert": True, "detail": "full"})
        self.script.assert_called_once()
        self.compile.assert_called_once()

    def test_compact_error_locates_the_recipe_and_full_detail_preserves_the_traceback(self):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.script.side_effect = self.runner
        self.art.write_text("def paint():\n    raise ValueError('missing ink')\npaint()\n")
        result = self.invoke({"convert": True})
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertEqual(result["code"], "SCRIPT_FAILED")
        self.assertEqual(result["error"].strip(), "assets/art/make.py:2: ValueError: missing ink")
        self.assertFalse(result["dispatched"])
        self.assertIn('detail="full"', result["nextStep"])
        full = self.invoke({"convert": True, "detail": "full"})
        self.assertIn("Traceback", full["error"])
        self.assertIn("ValueError: missing ink", full["error"])
        self.art.write_text("print('a' * 20000)\nraise TypeError('bad brush')\n")
        noisy = self.invoke({"convert": True})
        self.assertLess(len(noisy["error"]), 2100)
        self.assertIn("assets/art/make.py:2: TypeError: bad brush", noisy["error"])
        detailed = self.invoke({"convert": True, "detail": "full"})
        self.assertIn("Traceback", detailed["error"])
        self.assertIn("TypeError: bad brush", detailed["error"])
        self.art.write_text("raise RuntimeError('internal error')\n")
        unexpected = self.invoke({"convert": True})
        self.assertIn("Traceback", unexpected["error"])
        self.assertIn("RuntimeError: internal error", unexpected["error"])
        self.compile.assert_not_called()

    def test_default_false_and_known_preconverted_builds_never_start_a_script(self):
        for args in ({}, {"convert": False}, {"detail": "full"}):
            self.assertNotIn("conversion", self.invoke(args))
            self.assertNotIn("convert", self.compile.call_args.args[1])
            self.assertNotIn("converted_game", self.compile.call_args.args[3])
        self.script.assert_not_called()

    def test_compiler_timeouts_survive_conversion(self):
        for value in (1_000, 120_000, 600_000):
            with self.subTest(value=value):
                result = self.invoke({"convert": True, "detail": "full", "timeoutMs": value})
                self.assertEqual(result["conversion"]["output"], "converted")
                self.assertEqual(self.compile.call_args.args[1], {"detail": "full", "timeoutMs": value})

    def test_pocket_companion_survives_conversion_and_compact_verdict(self):
        pair = {"success": False, "diagnostics": [{"code": "POCKET_BUILD_FAILED"}]}
        payload = {"success": True, "pocket": pair, "verification": "passed"}
        self.compile.return_value = ({"ok": True, "result": {"structuredContent": payload}}, None)
        result = self.invoke({"convert": True, "pocket": True})
        self.assertTrue(result["structuredContent"]["success"])
        self.assertEqual(result["structuredContent"]["pocket"], pair)
        self.assertEqual(self.compile.call_args.args[1], {"pocket": True})
        self.script.assert_called_once()

    def test_web_is_shared_and_pocket_is_advertised_only_in_the_v3_guide(self):
        chosen = scope.current("owner")
        content = (paths.PLUGIN_ROOT / "skills/hermretro-game-uploading/SKILL.md").read_text()
        args = {"name": "hermretro:hermretro-game-uploading"}
        for engine in engines.PROFILES:
            policy = replace(chosen, engine=engine)
            offered = catalog._schema(PUBLISH_TOOL["name"], PUBLISH_TOOL, policy)
            extra = ["pocket"] if engine == engines.HERMRETRO_V3 else []
            self.assertEqual(offered["parameters"]["properties"]["mode"]["enum"], ["source", "game", "web", *extra])
            text = guides.filter_view({"content": content}, args, engine, True)["content"]
            self.assertIn('mode: "web"', text)
            for example in ('mode "pocket"', 'chromatic_rom_build {"pocket":true}'):
                self.assertEqual(example in text, bool(extra), (engine, example))

    def test_v3_project_and_recording_hints_match_the_runtime_without_changing_v2(self):
        chosen = scope.current("owner")
        for tool, key, markers in (
            ("project_create", "foundation", ("runtime", "bare", "assets/art/make.py", "src/main.c", "g.helper")),
            ("emulator_run", "verify", ("game check", "finishRun")),
        ):
            schema = contracts.hermes_schema(next(item for item in contracts.agent_tools() if item["name"] == tool))
            original = schema["parameters"]["properties"][key]["description"]
            for engine in (engines.HERMRETRO_V3, engines.HERMRETRO_V2):
                view = catalog._schema(schema["name"], schema, replace(chosen, engine=engine))
                hint = view["parameters"]["properties"][key]["description"]
                if engine == engines.HERMRETRO_V3:
                    self.assertNotIn("V2", hint)
                    for phrase in markers:
                        self.assertIn(phrase, hint)
                else:
                    self.assertEqual(hint, original)
            self.assertEqual(schema["parameters"]["properties"][key]["description"], original)

    def test_only_parent_v3_can_discover_and_request_conversion(self):
        self.game("other", engines.HERMRETRO_V2)
        chosen = scope.current("owner")
        tool = next(tool for tool in contracts.agent_tools() if tool["name"] == "rom_build")
        schema = contracts.hermes_schema(tool)
        for engine in engines.PROFILES:
            for child in (True, False):
                access = replace(chosen, engine=engine, child=child)
                show = engine == engines.HERMRETRO_V3 and not child
                offered = catalog._schema(schema["name"], schema, access)
                self.assertEqual("convert" in offered["parameters"]["properties"], show, (engine, child))
                self.assertEqual(scope.permitted(access, schema["name"], {"convert": True}), show)
                self.assertEqual("pocket" in offered["parameters"]["properties"], show, (engine, child))
                self.assertEqual(scope.permitted(access, schema["name"], {"pocket": True}), show)
        for chat in ("unknown", "other"):
            self.assertFalse(self.invoke({"convert": True}, chat)["dispatched"])
        with patch.object(host, "is_child", return_value=True):
            self.assertFalse(self.invoke({"convert": True})["dispatched"])
        (self.root / "gbdk.json").write_text("{}")
        self.assertEqual(self.invoke({"convert": True})["code"], "SCRIPT_REFUSED")
        self.script.assert_not_called()
        self.compile.assert_not_called()

    def test_bad_build_options_do_not_publish_sources(self):
        for bad in (
            {"convert": 1},
            {"convert": "true"},
            {"convert": None},
            {"detail": "bogus"},
            {"timeoutMs": True},
            {"timeoutMs": None},
            {"timeoutMs": 999},
            {"timeoutMs": 600_001},
            {"timeoutMs": 1000.5},
            {"timeoutMs": "120000"},
            {"projectPath": ".."},
            {"sourcePath": "probe.c"},
            {"outputPath": "build/probe.gbc"},
            {"script": "scratch/test.py"},
            {"args": ["accept", "local.custom"]},
            {"quickCheck": {}},
            {"replayChecks": "yes"},
            {"pocket": "true"},
            {"pocket": 1},
            {"pocket": True, "outputPath": "build/out.gbc"},
        ):
            self.assertEqual(self.invoke({"convert": True, **bad})["code"], "INVALID_ARGUMENTS", bad)
        self.script.assert_not_called()
        self.compile.assert_not_called()

    def test_staged_changes_are_discarded_when_the_source_changes_or_the_script_fails(self):
        def edit(*args):
            result = self.convert(*args)
            self.art.write_text("# concurrent edit")
            return result

        for effect, code in (
            (edit, "SCRIPT_REFUSED"),
            (lambda *args: (1, "bad rules"), "SCRIPT_FAILED"),
            (subprocess.TimeoutExpired("helper", 30), "SCRIPT_FAILED"),
        ):
            self.script.side_effect = effect
            response = self.invoke({"convert": True})
            self.assertEqual(response["code"], code)
            self.assertFalse(response["dispatched"])
            self.assertFalse(self.output.exists())
        self.assertEqual(self.art.read_text(), "# concurrent edit")
        self.compile.assert_not_called()

    def test_held_review_blocks_the_combined_action_before_conversion(self):
        entry = host.registry().game_for_root(str(self.root))
        registry = host.registry()
        with registry.locked():
            data = registry.load()
            stages = {"guided": True, "approved": ["brief", "style", "art"], "held": True, "shown": "level"}
            data["games"][entry["id"]].update(stages=stages, mode="guided", initialPlan=True)
            registry.save(data)
        self.assertEqual(self.invoke({"convert": True})["code"], "REVIEW_REQUIRED")
        self.script.assert_not_called()
        self.compile.assert_not_called()

    def test_a_broker_refusal_keeps_the_conversion_receipt(self):
        self.compile.return_value = ({"denied": {"message": "Project changed.", "code": "PROJECT_CHANGED"}}, None)
        response = self.invoke({"convert": True})
        self.assertEqual(response["conversion"], {"output": "converted", "changed": 1})
        self.assertIn("Conversion finished", response["nextStep"])
        self.assertEqual(response["code"], "PROJECT_CHANGED")
        self.assertEqual(self.output.read_text(), "int sky;")
