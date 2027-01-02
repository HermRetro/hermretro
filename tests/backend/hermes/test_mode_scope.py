"""Exercise the same chat through discovery, authorization, project claim and restoration."""

import json
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.build.gateway import build_rpcs
from backend.build.gateway.report_tools import BUILD_REPORT_TOOL
from backend.hermes import catalog, contracts, guides, host, scope, workflow
from backend.library import Access
from backend.library.gateway import hooks
from backend.system import engines, flags, paths
from tests.support import isolated_home, make_library_game

PLAN = "hermretro:game-planning"
REVIEW = "chromatic_plan_review"
COMPONENT = "chromatic_component_add"
SCENE = "chromatic_scene_create"


class ModeScope(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        from backend.system import official_engines

        official_engines.choose(list(official_engines.catalog()))
        self.enterContext(patch.object(host, "profile_identity", return_value="studio"))
        self.registry = host.registry()
        self.build = build_rpcs.rpc_build(None)

    def start(self, engine):
        chat = f"new-{engine}"
        with patch.object(flags, "read", return_value=flags.Selection(engine=engine)):
            result = self.build({"action": "start", "stored": chat, "engine": "ignored"})
        self.assertTrue(result["ok"], result)
        return chat

    def check_catalog(self, chat, engine):
        names = [REVIEW, "chromatic_plan_progress", "chromatic_plan_ask", COMPONENT, SCENE, "chromatic_graphics_to_c"]
        expected = {SCENE} if engines.of(engine).format == "gbstudio" else {"chromatic_graphics_to_c"}
        if engine in (engines.HERMRETRO, engines.HERMRETRO, engines.HERMRETRO):
            expected.add(COMPONENT)
        system = "\n".join([PLAN, *dict.fromkeys(f"hermretro:{e.guide}" for e in engines.ENGINES.values())])
        raw = {"system": system, "tools": [{"name": name} for name in names]}
        filtered = catalog.request(raw, session_id=chat)["request"]
        self.assertEqual({item["name"] for item in filtered["tools"]}, expected)
        self.assertEqual(filtered["system"].splitlines(), [f"hermretro:{engines.of(engine).guide}"])
        payload = json.dumps(
            {"tools": dict.fromkeys(names, {}), "results": [{"matches": names, "loaded": names, "query": "all"}]}
        )
        for tool in ("tool_search", "tool_describe"):
            reply = json.loads(catalog.discovery(tool, {}, lambda _: payload, session_id=chat))
            self.assertEqual(set(reply["tools"]), expected)
            if tool == "tool_search":
                self.assertEqual(set(reply["results"][0]["loaded"]), expected)
        listed = json.loads(catalog.discovery("skills_list", {}, None, session_id=chat))
        self.assertNotIn(PLAN, {s["name"] for s in listed["skills"]})
        for name in names:
            for tool, args in [
                (name, {}),
                ("tool_describe", {"names": [name]}),
                ("tool_call", {"calls": [{"name": name}]}),
            ]:
                allowed = name in expected
                self.assertEqual(scope.authorize(tool, args, chat, None) is None, allowed, (chat, tool, name))
        self.assertIsNotNone(scope.authorize("skill_view", {"name": PLAN}, chat, None))

    def test_all_engine_and_mode_pairs_survive_a_changed_default_claim_rotation_and_reopening(self):
        for engine in engines.ENGINES:
            with self.subTest(engine=engine):
                chat = self.start(engine)
                expected = modes.BUILD
                kind, pending = self.registry.binding_for("studio", [chat])
                self.assertEqual((pending["engine"], pending["mode"]), (engine, expected))
                text = workflow.context(kind, pending, "studio")
                self.assertIn("Mode: Build It", text)
                self.check_catalog(chat, engine)
                game, _ = make_library_game(self.home, chat, c=engines.of(engine).format == "gbdk")
                self.registry.claim_pending(game, "studio", [chat])
                rotated = chat + "-rotated"
                hooks.follow_rotation(old_session_id=chat, session_id=rotated)
                self.check_catalog(rotated, engine)
                self.registry.unbind(game, chat, "studio")
                entry = self.registry.bind(game, chat + "-reopened", "studio")
                self.assertEqual((entry["engine"], entry["mode"]), (engine, expected))
                self.check_catalog(chat + "-reopened", engine)

    def test_v2_plays_the_brief_across_modes_and_shared_guides(self):
        for mode in (modes.BUILD, modes.UNATTENDED):
            engine = engines.HERMRETRO
            for skill, page, expected in (
                ("game-design", "SKILL.md", "Decide what the player notices"),
                ("game-delivery", "SKILL.md", "Deliver the tested ROM"),
                ("rom-debugging", "SKILL.md", "Verify the final ROM"),
                ("rom-debugging", "references/finish.md", "Verify the final ROM"),
                ("rom-debugging", "references/quality.md", "Check the experience on the final ROM"),
            ):
                text = (paths.PLUGIN_ROOT / "skills" / skill / page).read_text()
                args = {"name": f"hermretro:{skill}", "file_path": page}
                shown = guides.filter_view({"content": text}, args, engine, True, mode)["content"]
                self.assertIn(expected, shown)
                self.assertNotIn("For a requested complete game", shown)
                self.assertNotIn("levels played separately", shown)
            schema = catalog._schema("chromatic_build_report", BUILD_REPORT_TOOL, Access(engine, mode=mode))
            self.assertIn("agreed continuous run", schema["description"])
            self.assertNotIn("levels played separately", schema["description"])

    def test_v2_planning_describes_checks_without_assuming_a_genre(self):
        engine = engines.HERMRETRO
        for page in ("references/documents.md", "templates/TEST-PLAN.md"):
            args = {"name": PLAN, "file_path": page}
            text = (paths.PLUGIN_ROOT / "skills/game-planning" / page).read_text()
            plan = guides.filter_view({'content': text}, args, engine, True, modes.UNATTENDED)['content']
            self.assertIn("what must stay absent", plan)
            self.assertIn("Evidence kind", plan)
            self.assertNotRegex(plan, r"seed|jump|pickup")
            local = {"name": "hermretro:engine-v2", "file_path": "references/plan.md"}
            self.assertFalse(guides.allowed(engine, local, mode=modes.BUILD))

    def test_modretro_search_lists_only_this_chat_and_uses_its_own_summaries(self):
        rows = [
            "Search 99 additional tools.",
            "",
            "chromatic tools (99):",
            "- chromatic_emulator_step: Use inputs, route or find.",
            "- chromatic_graphics_to_c: Convert art.",
            "- session_search: Find chats.",
            "- chromatic_playtest",
            f"{SCENE}, chromatic_graphics_to_c, chromatic_rom_build",
        ]
        text = "\n".join(rows)
        tool = {"type": "function", "function": {"name": "tool_search", "description": text, "parameters": {}}}
        for engine in (engines.ORIGINAL, engines.ORIGINAL_C):
            for mode in (modes.BUILD, modes.UNATTENDED):
                policy = Access(engine, mode=mode)
                with self.subTest(engine=engine, mode=mode), patch.object(scope, "current", return_value=policy):
                    shown = catalog.request({"tools": [tool]})["request"]["tools"][0]["function"]["description"]
                    for hidden in ("99", "Use inputs", "chromatic_graphics_to_c", "session_search"):
                        self.assertNotIn(hidden, shown)
                    self.assertIn("- chromatic_emulator_step: ", shown)
                    self.assertIn("chromatic_rom_build", shown)
                    self.assertEqual(SCENE in shown, engine == engines.ORIGINAL)
                    self.assertEqual("chromatic_playtest" in shown, mode != modes.BUILD)
        self.assertEqual(tool["function"]["description"], text)

    def test_modretro_lookups_drop_unavailable_names_before_hermes_locks_the_call(self):
        def describe(args):
            self.assertEqual(args, {"names": [SCENE]})
            return json.dumps({"tools": {SCENE: {"description": ""}}})

        wanted = {"names": [SCENE, "chromatic_graphics_to_c"]}
        for mode in (modes.BUILD, modes.UNATTENDED):
            policy = Access(engines.ORIGINAL, mode=mode)
            with self.subTest(mode=mode), patch.object(scope, "current", return_value=policy):
                sent = catalog.describe_request(wanted, "chat", None, {})
                self.assertEqual(sent, {"names": [SCENE]})
                self.assertIsNone(scope.authorize("tool_describe", sent, "chat", None))
                answer = json.loads(catalog.discovery("tool_describe", sent, describe, original_args=wanted))
                self.assertEqual(list(answer["tools"]), [SCENE])
                self.assertEqual(answer["unavailable"], ["chromatic_graphics_to_c"])
                invalid = catalog.discovery("tool_describe", {"names": [SCENE, {}]}, self.fail)
                self.assertEqual(json.loads(invalid), {"error": engines.REFUSAL})

    def test_modretro_validation_uses_the_advertised_schema_even_before_dispatch(self):
        step = contracts.hermes_schema(next(t for t in contracts.pinned_tools() if t["name"] == "emulator_step"))
        name = "chromatic_emulator_step"
        said = f"tool_call to '{name}' failed argument validation at arguments.sampleCount (maximum): use inputs."
        refusal = json.dumps({"error": f"{said} Parameters schema: {json.dumps(step['parameters'])}. Retry tool_call."})
        nested = json.dumps({"error": json.dumps({"error": said, "parameters": step["parameters"]})})
        call = {"calls": [{"name": name, "arguments": {"sampleCount": 9}}]}
        block = {"type": "tool_result", "content": [{"type": "text", "text": nested}]}
        payload = {
            "tools": [step],
            "messages": [
                {"role": "tool", "content": refusal},
                {"role": "user", "content": [block, {"type": "text", "text": refusal}]},
            ],
            "input": [{"type": "function_call_output", "output": nested}],
        }
        for mode in (modes.BUILD, modes.UNATTENDED):
            policy = Access(engines.ORIGINAL, mode=mode)
            with self.subTest(mode=mode), patch.object(scope, "current", return_value=policy):
                shown = catalog.request(payload)["request"]
                own = shown["tools"][0]["parameters"]
                self.assertIn("sampleCount", own["properties"])
                self.assertNotIn("inputs", own["properties"])
                result = catalog.discovery("tool_call", call, lambda _: refusal)
                self.assertEqual(shown["messages"][0]["content"], result)
                error = json.loads(result)["error"]
                self.assertIn("arguments.sampleCount (maximum)", error)
                self.assertNotIn("use inputs", error)
                self.assertEqual(
                    json.loads(error.split("Parameters schema: ")[1].removesuffix(". Retry tool_call.")), own
                )
                blocks = shown["messages"][1]["content"]
                self.assertEqual(blocks[1]["text"], refusal)
                wrapped = shown["input"][0]["output"]
                self.assertEqual(blocks[0]["content"][0]["text"], wrapped)
                self.assertEqual(json.loads(json.loads(wrapped)["error"])["parameters"], own)
        self.assertIn("inputs", step["parameters"]["properties"])
        self.assertEqual(payload["messages"][0]["content"], refusal)
        self.assertEqual(block["content"][0]["text"], nested)

    def test_modretro_validation_cannot_recommend_a_hidden_field_or_tool(self):
        policy = Access(engines.ORIGINAL_C, mode=modes.BUILD)
        with patch.object(scope, "current", return_value=policy):

            def answer(name):
                message = f"tool_call to '{name}' failed argument validation at arguments.route (type): expected array."
                data = {"error": message, "path": "arguments.route", "parameters": {"properties": {"route": {}}}}
                raw = json.dumps(data)
                return json.loads(catalog.discovery("tool_call", {"calls": [{"name": name}]}, lambda _: raw))

            step = answer("chromatic_emulator_step")
            self.assertEqual(step["path"], "arguments")
            self.assertNotIn("route", step["error"])
            self.assertNotIn("route", step["parameters"]["properties"])
            self.assertEqual(answer(SCENE), {"error": engines.REFUSAL})

    def test_editable_runtimes_advertise_the_art_generator_and_structured_build_routes(self):
        names = {"rom_build", "emulator_step"}
        tools = [contracts.hermes_schema(item) for item in contracts.pinned_tools() if item["name"] in names]
        tools.append({"name": "chromatic_project_script", "description": "Run a helper."})
        original = json.dumps(tools)
        for engine in (engines.HERMRETRO, engines.HERMRETRO, engines.HERMRETRO, engines.HERMRETRO):
            chat = self.start(engine)
            scoped = catalog.request({"tools": tools}, session_id=chat)["request"]["tools"]
            helper = next((item for item in scoped if item["name"] == "chromatic_project_script"), {})
            self.assertEqual('"view":"screen"' in helper.get("description", ""), engine == engines.HERMRETRO)
            for hint in ("assets/art/make.py", "actors[2].state", "inspect and screens"):
                self.assertEqual(
                    hint in json.dumps(scoped), engine in (engines.HERMRETRO, engines.HERMRETRO), (engine, hint)
                )
            self.assertEqual(json.dumps(tools), original)

    def test_a_missing_engine_cannot_convert_a_component_game_to_scratch(self):
        chat = self.start(engines.HERMRETRO)
        data = self.registry.load()
        del data["pending"][chat]["engine"]
        del data["pending"][chat]["engineRelease"]
        self.registry.save(data)
        self.assertIsNone(scope.current(chat).engine)
        self.assertIn("Stop authoring", workflow.context("pending", data["pending"][chat], "studio"))

    def test_missing_or_conflicting_authority_cannot_grant_tools(self):
        chat = self.start(engines.HERMRETRO)
        data = self.registry.load()
        record = data["pending"][chat]
        for bad in (
            {"mode": "guided"},
            {"mode": "unattended"},
            {"stages": None},
            {"stages": {"approved": [], "profile": "other"}},
        ):
            data["pending"][chat] = {**record, **bad}
            self.registry.save(data)
            self.assertIsNone(scope.current(chat).engine)
            self.assertIn("Stop authoring", workflow.context("pending", data["pending"][chat], "studio"))
            self.assertIsNotNone(scope.authorize(COMPONENT, {}, chat, None))

    def test_nested_helpers_inherit_mode_without_approval_authority(self):
        chat = self.start(engines.HERMRETRO)
        for parent, child in ((chat, "helper"), ("helper", "nested")):
            host.on_subagent_start(child, parent)
            self.addCleanup(host.on_subagent_stop, child)
        hooks.follow_rotation(old_session_id="nested", session_id="continued")
        for child in ("helper", "nested", "continued"):
            context = hooks.make_chat_context(None)(session_id=child)["context"]
            self.assertIn("Mode: Build It", context)
            self.assertIn("HermRetro Engine", context)
            self.assertIsNotNone(scope.authorize("tool_describe", {"names": [REVIEW]}, child, None))
            self.assertIsNotNone(scope.authorize(COMPONENT, {}, child, None))
            self.assertIsNotNone(scope.authorize(SCENE, {}, child, None))
