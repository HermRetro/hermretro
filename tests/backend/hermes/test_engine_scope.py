"""The three authoring workflows can share a gateway and two project formats."""

import json
import os
import unittest
from functools import partial
from unittest.mock import Mock, patch

from backend.build import modes
from backend.build.gateway.playtest_schema import PLAYTEST_TOOL
from backend.features import FEATURES
from backend.hermes import catalog, contracts, declare, host, image_access, scope, results
from backend.library.gateway import component_tools, hooks
from backend.runs import batches, kinds
from backend.system import engines
from backend.system import flags as experiments
from tests.support import isolated_home, make_c_game, make_library_game, registered_hook


class EngineScope(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(patch.object(host, "profile_identity", return_value="studio"))
        self.games = host.registry()
        _, self.studio = make_library_game(self.home, "Studio", chat="one")
        _, self.scratch = make_library_game(self.home, "Scratch", chat="two", c=True)
        self.games.build_start("three", "studio", kind=lambda: "hermretro")
        self.custom = make_c_game(self.home.base, "Third")
        self.games.observe(
            "project_create",
            {"template": "c", "select": True},
            {"projectRoot": str(self.custom)},
            False,
            lane_root=None,
            conversation_id="three",
            profile="studio",
        )

    def allowed(self, session, tool, **args):
        return scope.guard_engine(tool_name=tool, args=args, session_id=session) is None

    def test_malformed_wrappers_explain_shape_without_weakening_scope(self):
        def guard(calls):
            return scope.guard_engine(tool_name="tool_call", session_id="one", args={"calls": calls})

        item = {"name": "chromatic_emulator_status", "arguments": {}}
        for calls in [json.dumps([item]), [], [item, item], [{**item, "arguments": "{}"}], [None]]:
            blocked = guard(calls)
            self.assertEqual(blocked["action"], "block")
            self.assertIn('"calls":[{', blocked["message"])
        self.assertIsNone(guard([item]))
        for name in ("chromatic_emulator_input_test", "tool_call", "terminal"):
            self.assertEqual(guard([{"name": name}])["message"], engines.REFUSAL)

    def test_shared_schemas_and_nested_dispatch_obey_the_same_engine(self):
        tools = [contracts.hermes_schema(t) for t in contracts.agent_tools() if t["name"] in engines.COMMON]
        for session in ("one", "two", "three"):
            shown = catalog.request({"tools": tools}, session_id=session)["request"]["tools"]
            schema = {item["name"]: item["parameters"] for item in shown}
            run = schema["chromatic_emulator_run"]
            studio = session == "one"
            self.assertNotIn("testStart", run["properties"])
            self.assertIn("romPath", run["required"])
            self.assertEqual("symbol" in schema["chromatic_emulator_inspect"]["properties"], not studio)
            for tool, args in [
                ("emulator_run", {"testStart": {"sceneId": "cellar", "x": 4, "y": 6}}),
                ("playtest", {"bindings": [{"expect": {"scene": "Outside"}}]}),
                ("emulator_replay", {"expect": {"scene": "Outside"}}),
            ]:
                name = "chromatic_" + tool
                self.assertFalse(self.allowed(session, name, **args))
                self.assertFalse(self.allowed(session, "tool_call", calls=[{"name": name, "arguments": args}]))
            self.assertEqual(self.allowed(session, "chromatic_emulator_inspect", symbol="lives"), not studio)
            if not studio:
                for term in ("GB Studio", "emulator_debug", "testStart", ".gbsproj"):
                    self.assertNotIn(term, str(shown))

    def test_the_worker_hears_of_every_option_an_agent_is_not_shown(self):
        contract = {tool["name"]: tool["inputSchema"]["properties"].keys() for tool in contracts.agent_tools()}
        tools = [contracts.hermes_schema(tool) for tool in contracts.agent_tools()]
        for session, engine in (("one", engines.MODRETRO), ("two", engines.SCRATCH), ("three", engines.HERMRETRO)):
            shown = {
                item["name"].removeprefix(contracts.PREFIX): item["parameters"]["properties"].keys()
                for item in catalog.request({"tools": tools}, session_id=session)["request"]["tools"]
            }
            unseen = {f"{name}.{option}" for name in shown for option in contract[name] - shown[name]}
            heard = engines.withheld(engine, {tool["name"]: tool for tool in contracts.agent_tools()})
            with self.subTest(engine=engine):
                self.assertEqual(set(heard), (contract.keys() - shown.keys()) | unseen)

    def test_finite_run_notices_use_model_calls_and_do_not_mutate_the_prompt(self):
        batch = batches.create("1" * 16, {"text": "A game"}, [{"model": "m", "provider": "p"}], "high", 100)
        batches.set_active(batch["id"], "limited", batch["runs"][0]["folder"])
        request = {"messages": [{"role": "system", "content": "studio"}, {"role": "user", "content": "game"}]}

        def show(session, count):
            messages = catalog.request(request, session_id=session, api_call_count=count)["request"]["messages"]
            self.assertEqual(messages[1], request["messages"][1])
            return messages[0]["content"]

        self.assertEqual(show("limited", 74), "studio")
        self.assertIn("three quarters", show("limited", 75))
        self.assertIn("final ROM", show("limited", 90))
        self.assertEqual(show("one", 95), "studio")
        self.assertEqual(show("limited", None), "studio")
        self.assertEqual(request["messages"][0]["content"], "studio")

    def test_only_hermretro_suggests_project_inspection_for_denied_reads(self):
        for session, root in (("one", self.studio), ("two", self.scratch), ("three", self.custom)):
            for name in ("read_file", "search_files"):
                args = {"path": str(root)}
                for tool, options in ((name, args), ("tool_call", {"calls": [{"name": name, "arguments": args}]})):
                    block = scope.guard_engine(tool_name=tool, session_id=session, args=options)
                    self.assertEqual(block["action"], "block")
                    if session == "three":
                        self.assertIn("chromatic_project_inspect", block["message"])
                        self.assertNotIn(str(root), block["message"])
                    else:
                        self.assertNotIn("chromatic_project_inspect", block["message"])

    def test_trials_are_exclusive_to_hermretro_even_in_wrapped_calls(self):
        name = "chromatic_emulator_trials"
        for session, engine in [("one", engines.MODRETRO), ("two", engines.SCRATCH), ("three", engines.HERMRETRO)]:
            expected = session == "three"
            self.assertEqual(self.allowed(session, name), expected)
            self.assertEqual(self.allowed(session, "tool_describe", names=[name]), expected)
            self.assertEqual(
                self.allowed(session, "tool_call", calls=[{"name": name, "arguments": {"inputs": "-:1"}}]), expected
            )
            self.assertEqual(engines.permits(engine, "emulator_trials", {}), expected)
            self.assertEqual(bool(list(catalog._tools([{"name": name}], scope.current(session)))), expected)

    def test_report_capacity_tracks_the_chat_without_mutating_a_shared_schema(self):
        tools = declare.collect("backend", FEATURES).tools
        report = next(t for t in tools if t.name == "chromatic_build_report")
        registered = {"name": report.name, **report.schema}
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3, engines.MODRETRO, engines.HERMRETRO_V3):
            shown = catalog._schema(report.name, registered, catalog.Access(engine))
            fields = shown["parameters"]["properties"]
            expected = (320, 320, 8) if engine == engines.HERMRETRO_V3 else (100, 80, 6)
            self.assertEqual(
                (
                    fields["changes"]["items"]["properties"]["text"]["maxLength"],
                    fields["tested"]["items"]["maxLength"],
                    fields["tested"]["maxItems"],
                ),
                expected,
            )
        self.assertEqual(registered["parameters"]["properties"]["tested"]["maxItems"], 8)

    def test_short_emulator_help_gives_a_complete_symbol_read_and_matching_limits(self):
        tools = [
            contracts.hermes_schema(t)
            for t in contracts.agent_tools()
            if t["name"] in ("emulator_step", "emulator_inspect")
        ]
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3):
            with self.subTest(engine=engine):
                items = {item["name"]: item for item in catalog._tools(tools, catalog.Access(engine))}
                inspect = items["chromatic_emulator_inspect"]["description"]
                example = json.loads(inspect[inspect.index("{") : inspect.rindex("}") + 1])
                expected = {"view": "memory", "symbol": "hp"}
                if engine == engines.HERMRETRO_V2:
                    expected["length"] = 1
                self.assertEqual(example, expected)
                self.assertEqual("view:symbols" in inspect, engine == engines.HERMRETRO_V3)
                views = items["chromatic_emulator_inspect"]["parameters"]["properties"]["view"]["enum"]
                self.assertEqual("symbols" in views, engine == engines.HERMRETRO_V3)
                self.assertEqual("screen" in views, engine == engines.HERMRETRO_V3)
                self.assertEqual(
                    "rect" in items["chromatic_emulator_inspect"]["parameters"]["properties"], "screen" in views
                )
                self.assertEqual(engines.permits(engine, "emulator_inspect", {"view": "screen"}), "screen" in views)
                self.assertEqual(engines.permits(engine, "emulator_inspect", {"view": "symbols"}), "symbols" in views)
                step = items["chromatic_emulator_step"]
                fields = step["parameters"]["properties"]
                for kind in ("watch", "debug"):
                    limit = fields[kind]["properties"]["variableNames"]["maxItems"]
                    self.assertIn(f"{limit} ", step["description"])
                self.assertIn("expect.variables", step["description"])

    def test_v3_live_probes_and_frame_limits_leave_older_engines_unchanged(self):
        tools = {
            tool["name"]: contracts.hermes_schema(tool)
            for tool in contracts.agent_tools()
            if tool["name"] in ("emulator_run", "emulator_step", "emulator_observe", "rom_build")
        }
        for engine in (engines.HERMRETRO_V3, engines.HERMRETRO_V2, engines.HERMRETRO_V3):
            with self.subTest(engine=engine):
                fields = {
                    name: catalog._schema(tool["name"], tool, catalog.Access(engine))["parameters"]["properties"]
                    for name, tool in tools.items()
                }
                steps, scale, frames = (16, 6, 240) if engine == engines.HERMRETRO_V3 else (8, 4, 60)
                self.assertEqual(fields["emulator_step"]["route"]["maxItems"], steps)
                self.assertEqual(fields["emulator_step"]["routeSteps"]["maximum"], steps)
                self.assertEqual(fields["emulator_step"]["sampleCount"]["maximum"], 8)
                run = tools["emulator_run"]
                params = catalog._schema(run["name"], run, catalog.Access(engine))["parameters"]
                self.assertEqual("romPath" in params.get("required", []), engine != engines.HERMRETRO_V3)
                self.assertEqual(fields["emulator_step"]["sampleCount"]["minimum"], int(engine == engines.HERMRETRO_V3))
                for name in ("emulator_step", "emulator_observe"):
                    self.assertEqual(fields[name]["scale"]["maximum"], scale)
                if engine == engines.HERMRETRO_V3:
                    self.assertEqual(fields["emulator_run"]["scale"]["maximum"], scale)
                else:
                    self.assertNotIn("scale", fields["emulator_run"])
                for name, option in (("rom_build", "quickCheck"), ("emulator_run", "tryInput")):
                    self.assertEqual(fields[name][option]["properties"]["within"]["maximum"], frames)

    def test_only_editable_runtimes_can_choose_a_foundation(self):
        tool = next(contracts.hermes_schema(t) for t in contracts.agent_tools() if t["name"] == "project_create")
        for engine in (*engines.ENGINES, None):
            with self.subTest(engine=engine):
                schema = catalog._schema(tool["name"], tool, catalog.Access(engine))
                expected = engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3)
                self.assertEqual("foundation" in schema["parameters"]["properties"], expected)
                for choice in ("bare", "runtime", "other", None, {}, "../v2"):
                    args = {"template": "c", "foundation": choice}
                    self.assertEqual(
                        engines.permits(engine, "project_create", args), expected and choice in ("bare", "runtime")
                    )
                    self.assertFalse(engines.permits(engine, "project_create", dict(args, template="starter")))
        self.assertIn("foundation", tool["parameters"]["properties"])

    def test_automated_final_recording_is_available_only_in_editable_runtimes(self):
        tool = next(contracts.hermes_schema(t) for t in contracts.agent_tools() if t["name"] == "emulator_run")
        args = {"romPath": "build/game.gbc", "verify": "finish"}
        for engine in (*engines.ENGINES, None):
            with self.subTest(engine=engine):
                schema = catalog._schema(tool["name"], tool, catalog.Access(engine))
                expected = engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3)
                self.assertEqual("verify" in schema["parameters"]["properties"], expected)
                self.assertEqual(engines.permits(engine, "emulator_run", args), expected)
                self.assertFalse(engines.permits(engine, "emulator_run", {**args, "initialFrames": 15}))
        self.assertIn("verify", tool["parameters"]["properties"])

    def test_saved_routes_are_hermretro_only(self):
        name = "chromatic_emulator_step"
        tool = {"name": name, "parameters": {"properties": {"savedRoute": {"type": "string"}}}}
        for session, engine in [("one", engines.MODRETRO), ("two", engines.SCRATCH), ("three", engines.HERMRETRO)]:
            allowed = engine == engines.HERMRETRO
            self.assertEqual(self.allowed(session, name, savedRoute="jump"), allowed)
            schema = next(catalog._tools([tool], scope.current(session)))
            self.assertEqual("savedRoute" in schema["parameters"]["properties"], allowed)

    def test_build_probes_and_live_trial_paths_are_hermretro_only(self):
        for name, field, value in [
            ("chromatic_rom_build", "quickCheck", {"button": "a", "variable": "hp"}),
            ("chromatic_emulator_step", "trialPath", "a12345678901"),
            ("chromatic_emulator_step", "find", {"inputs": "a:3", "explore": {"hit": "hp"}}),
        ]:
            tool = {"name": name, "parameters": {"properties": {field: {}}}}
            for session, engine in [("one", engines.MODRETRO), ("two", engines.SCRATCH), ("three", engines.HERMRETRO)]:
                enabled = engine == engines.HERMRETRO
                args = {field: value}
                self.assertEqual(self.allowed(session, name, **args), enabled)
                self.assertEqual(self.allowed(session, "tool_call", calls=[{"name": name, "arguments": args}]), enabled)
                schema = next(catalog._tools([tool], scope.current(session)))
                self.assertEqual(field in schema["parameters"]["properties"], enabled)

    def test_early_checks_only_in_c_workflows(self):
        for tool in ("chromatic_c_check", "chromatic_emulator_input_test"):
            self.assertFalse(self.allowed("one", tool))
            self.assertTrue(self.allowed("two", tool))
            self.assertTrue(self.allowed("three", tool))

    def test_control_chat_retains_c_without_components_after_delegation_and_compaction(self):
        batch = batches.create("0" * 16, {"text": "A game"}, [{"model": "m", "provider": "p"}], "high", 100, trial=True)
        for run in batch["runs"]:
            batches.set_active(batch["id"], run["condition"], run["folder"])
        control = "hermretro_no_components"
        name = "chromatic_component_search"
        guide = {"name": "hermretro:c-game-development"}
        self.assertTrue(self.allowed("hermretro", name))
        hooks.follow_rotation(old_session_id=control, session_id="continued")
        host.on_subagent_start(child_session_id="assistant", parent_session_id="continued")
        self.addCleanup(host.on_subagent_stop, "assistant")
        for session in (control, "continued", "assistant"):
            self.assertEqual(scope.current(session).engine, "hermretro")
            self.assertTrue(self.allowed(session, "chromatic_graphics_to_c"))
            self.assertFalse(self.allowed(session, name))
            self.assertFalse(self.allowed(session, "tool_describe", names=[name]))
            self.assertFalse(self.allowed(session, "tool_call", calls=[{"name": name, "arguments": {}}]))
            self.assertFalse(self.allowed(session, "skill_view", **guide, file_path="templates/pieces/body.c"))
            self.assertFalse(self.allowed(session, "skill_view", **guide, file_path="references/components.md"))
            self.assertTrue(self.allowed(session, "skill_view", **guide, file_path="references/game-loop.md"))
            self.assertEqual(catalog.request({"tools": [{"name": name}]}, session_id=session)["request"]["tools"], [])
            raw = json.dumps({"tools": {name: {}}, "results": [{"query": "game", "matches": [name], "loaded": [name]}]})
            self.assertNotIn(
                name, catalog.discovery("tool_search", {}, lambda _, answer=raw: answer, session_id=session)
            )
            source = json.dumps(
                {
                    "content": "C help\n" + name,
                    "linked_files": {
                        "references": ["references/starting.md", "references/game-loop.md"],
                        "templates": ["body.c"],
                    },
                }
            )
            filtered = json.loads(
                catalog.discovery("skill_view", guide, lambda _, answer=source: answer, session_id=session)
            )
            self.assertEqual(filtered["linked_files"], {"references": ["references/game-loop.md"]})
            self.assertEqual(filtered["content"], "C help\n")
        with self.assertRaises(ValueError):
            component_tools.dispatch("search", {}, control, None)

    def test_engine_survives_claim_reopen_rotation_and_global_changes(self):
        self.games.upsert(str(self.custom))
        hooks.follow_rotation(old_session_id="three", session_id="resumed")
        with patch.object(experiments, "read", return_value=experiments.Selection(engine="gbdk")):
            for chat, expected in (
                ("one", "gbstudio"),
                ("two", "gbdk"),
                ("three", "hermretro"),
                ("resumed", "hermretro"),
            ):
                self.assertEqual(scope.current(chat).engine, expected)
        self.assertEqual(self.games.binding_for("studio", ["three"])[1]["kind"], "gbdk")
        self.assertEqual(kinds.made_in(engines.snapshot("hermretro")), "hermretro")

    def test_guides_and_templates_are_per_engine(self):
        for engine in engines.ENGINES:
            for other in engines.ENGINES.values():
                self.assertEqual(
                    scope.skill_allowed(engine, {"name": f"hermretro:{other.guide}"}),
                    engines.of(engine).guide == other.guide,
                )
            self.assertTrue(scope.skill_allowed(engine, {"name": "hermretro:game-design"}))
            self.assertFalse(
                scope.skill_allowed(
                    engine,
                    {"name": "hermretro:game-design", "file_path": "../c-game-development/templates/pieces/body.c"},
                )
            )
        for session in ("one", "two", "three"):
            reply = scope.guard_engine(
                tool_name="skill_view",
                session_id=session,
                args={"name": "hermretro:c-game-development", "file_path": "templates/pieces/body.c"},
            )
            self.assertEqual(reply is None, session == "three")

    def test_direct_deferred_and_nested_calls_share_the_same_policy(self):
        for session in ("one", "two", "three"):
            for name in ("chromatic_scene_apply", "chromatic_graphics_to_c"):
                allowed = (session == "one") == (name == "chromatic_scene_apply")
                self.assertEqual(self.allowed(session, name), allowed)
                self.assertEqual(self.allowed(session, "tool_describe", names=[name]), allowed)
                self.assertEqual(self.allowed(session, "tool_call", calls=[{"name": name, "arguments": {}}]), allowed)
        self.assertFalse(self.allowed("two", "chromatic_project_create_blank"))
        self.assertFalse(self.allowed("two", "chromatic_rom_build", sourcePath="game.c"))
        self.assertTrue(self.allowed("one", "chromatic_project_create", template="c"))
        self.assertFalse(self.allowed("one", "chromatic_project_create", template="custom"))
        self.assertFalse(self.allowed("unknown", "chromatic_scene_apply"))
        self.assertFalse(self.allowed("two", "chromatic_future_tool"))

    def test_discovery_is_local_to_the_request(self):
        names = ["chromatic_scene_create", "chromatic_graphics_to_c", "chromatic_rom_build"]
        request = {
            "tools": [{"function": {"name": name}} for name in names],
            "instructions": "hermretro:game-development\nhermretro:from-scratch\n",
        }
        for session, hidden in (("one", names[1]), ("two", names[0])):
            result = catalog.request(request, session_id=session)["request"]
            self.assertEqual(len(request["tools"]), 3)
            self.assertNotIn(hidden, str(result))
            self.assertEqual(len(result["tools"]), 2)
            self.assertNotIn(
                "hermretro:from-scratch" if session == "one" else "hermretro:game-development", result["instructions"]
            )
            discovery = {"tools": dict.fromkeys(names, {}), "results": [{"query": "make", "matches": names}]}
            shown = catalog.discovery("tool_search", {}, lambda _, data=discovery: json.dumps(data), session_id=session)
            self.assertNotIn(hidden, shown)
            self.assertIn("chromatic_rom_build", shown)

    def test_children_follow_the_parent_without_gaining_file_writes(self):
        host.on_subagent_start(child_session_id="child", parent_session_id="three")
        host.on_subagent_start(child_session_id="nested", parent_session_id="child")
        hooks.follow_rotation(old_session_id="nested", session_id="rotated")
        for child in ("child", "nested", "rotated"):
            self.addCleanup(host.on_subagent_stop, child)
            self.assertEqual(scope.current(child).engine, "hermretro")
            self.assertFalse(self.allowed(child, "write_file", path=str(self.custom / "src/main.c")))
            self.assertFalse(self.allowed(child, "chromatic_project_script", script="scratch/test.py"))
            self.assertFalse(self.allowed(child, "chromatic_scene_apply"))

    def test_recovery_explains_file_arguments_and_only_visible_tools(self):
        for name, path, hint in [
            ("read_file", "src/main.c", "absolute path"),
            ("read_file", self.custom / "src/main.c", "absolute path"),
            ("read_file", self.studio / ".hermretro/settings.json", "Hidden"),
            ("read_file", self.studio / "project.gbsproj", "chromatic_project_inspect"),
            ("write_file", self.studio / "build/game.gbc", "managed"),
            ("search_files", self.studio, "subfolder"),
            ("search_files", self.studio / "audio.bin", "read_file"),
        ]:
            args = {"path": str(path)}
            for tool, options in [(name, args), ("tool_call", {"calls": [{"name": name, "arguments": args}]})]:
                result = scope.authorize(tool, options, "one", None)
                self.assertEqual(result["action"], "block")
                self.assertIn(hint, result["message"])
                self.assertNotIn(str(self.custom), result["message"])
        for tool, path, reason in [
            ("search_files", self.scratch / "src/main.c", "is a file"),
            ("read_file", self.scratch / "src", "is a folder"),
        ]:
            blocked = scope.authorize(tool, {"path": str(path)}, "two", None)
            self.assertIn(reason, blocked["message"])
        names = ["chromatic_project_inspect", "chromatic_component_add"]
        mixed = scope.authorize("tool_describe", {"names": names}, "one", None)
        self.assertEqual(mixed["action"], "block")
        self.assertIn(names[0], mixed["message"])
        self.assertNotIn(names[1], mixed["message"])
        self.assertIsNone(scope.authorize("tool_describe", {"names": names[:1]}, "one", None))
        self.assertNotIn(
            "chromatic_project_inspect",
            scope.authorize("read_file", {"path": str(self.scratch / "x.gbsproj")}, "two", None)["message"],
        )

    def test_files_stay_inside_the_game(self):
        owner = self.scratch / "src/main.c"
        self.assertTrue(self.allowed("two", "read_file", path=str(owner)))
        for path in (self.custom / "src/main.c", self.scratch / "../outside", self.scratch / ".hermretro/private"):
            self.assertFalse(self.allowed("two", "read_file", path=str(path)))
        link = self.scratch / "src/link.c"
        link.symlink_to(self.custom / "src/main.c")
        self.assertFalse(self.allowed("two", "read_file", path=str(link)))
        self.assertFalse(self.allowed("two", "search_files", path=str(link.parent)))
        for tool in ("terminal", "execute_code", "process_manage"):
            self.assertFalse(self.allowed("two", tool))
        self.assertFalse(self.allowed("two", "chromatic_graphics_reduce", sourcePath=str(self.custom / "art.png")))
        (self.scratch / "other.gbsproj").write_text("{}")
        self.assertIsNone(scope.current("two").engine)

    def test_generated_images_belong_to_the_issuing_chat_and_file(self):
        path = self.home.base / "cache/generated/images/picture.png"
        path.parent.mkdir(parents=True)
        path.write_bytes(b"picture")
        with patch.object(host, "profile_home", return_value=self.home.base):
            image_access.remember(tool_name="image_generate", session_id="two", result={"image": str(path)})
        self.assertTrue(self.allowed("two", "chromatic_graphics_reduce", sourcePath=str(path)))
        self.assertFalse(self.allowed("three", "chromatic_graphics_reduce", sourcePath=str(path)))
        self.assertFalse(self.allowed("three", "image_generate", reference_image_urls=[str(path)]))
        self.assertFalse(self.allowed("two", "read_file", path=str(path)))
        registered_hook("post_compaction")(old_session_id="two", session_id="continued")
        self.assertTrue(self.allowed("continued", "chromatic_graphics_reduce", sourcePath=str(path)))
        path.write_bytes(b"other")
        self.assertFalse(self.allowed("continued", "chromatic_graphics_reduce", sourcePath=str(path)))

    def test_grid_handoff_allows_only_a_selected_modretro_game_and_its_delivered_image(self):
        tool = "chromatic_graphics_grid"
        args = {"action": "template", "outputPath": "art/chart.png"}
        self.assertTrue(self.allowed("one", tool, **args))
        for chat in ("two", "three"):
            self.assertFalse(self.allowed(chat, tool, **args))
        generated = self.home.base / "cache/generated/images/sprite.png"
        generated.parent.mkdir(parents=True)
        generated.write_bytes(b"picture")
        source = {"sourcePath": str(generated)}
        self.assertFalse(self.allowed("one", tool, **source))
        with patch.object(host, "profile_home", return_value=self.home.base):
            image_access.remember(tool_name="image_generate", session_id="one", result={"image": str(generated)})
        self.assertTrue(self.allowed("one", tool, **source))
        self.assertFalse(self.allowed("one", tool, **args, **source))
        self.assertFalse(self.allowed("one", tool, **args, sourcePng="xxx"))
        self.assertFalse(self.allowed("one", "read_file", path=str(generated)))
        self.assertFalse(self.allowed("one", tool, sourcePath=str(self.custom / "src/main.c")))
        self.assertFalse(self.allowed("one", "tool_call", calls=[{"name": tool, "arguments": {"sourcePng": "xxx"}}]))

    def test_creation_schema_offers_only_the_templates_this_engine_accepts(self):
        template = {"type": "string", "enum": ["starter", "c"]}
        parameters = {"properties": {"template": template}}
        tool = {"name": "chromatic_project_create", "parameters": parameters}
        for session, expected in (("one", ["starter", "c"]), ("two", ["c"]), ("three", ["c"])):
            request = catalog.request({"tools": [tool]}, session_id=session)["request"]
            exposed = request["tools"][0]["parameters"]
            self.assertEqual(exposed["properties"]["template"]["enum"], expected)
            self.assertIn("template", exposed["required"])
        self.assertEqual(template["enum"], ["starter", "c"])

    def test_cover_review_and_recording_paths_are_owned_by_the_chat(self):
        # Both chats can review images. Ownership still restricts the paths.
        with self.games.locked():
            data = self.games.load()
            for game in data["games"].values():
                game.update(mode="guided", initialPlan=True, stages={"approved": ["brief"]})
            self.games.save(data)
        cover = self.custom / "cover.png"
        cover.write_bytes(b"picture")
        for chat in ("three", "two"):
            allowed = chat == "three"
            self.assertEqual(self.allowed(chat, "chromatic_game_info", cover=cover.as_uri()), allowed)
            for group in ("options", "title", "cover"):
                pictures = {group: [{"image": f"MEDIA:{cover}"}]}
                self.assertEqual(self.allowed(chat, "chromatic_plan_review", **pictures), allowed)
        folder = self.custom / "artifacts" / "record"
        folder.mkdir(parents=True)
        self.assertTrue(self.allowed("three", "chromatic_emulator_replay", recordingPath=str(folder)))
        self.assertFalse(self.allowed("two", "chromatic_emulator_replay", recordingPath=str(folder)))
        self.assertFalse(self.allowed("three", "chromatic_emulator_replay", recordingPath=str(cover)))

    def test_delivered_frames_are_visible_only_to_the_recipient_even_when_generation_is_off(self):
        with image_access.delivering("two"):
            frame = results.save_images(
                {"content": [{"type": "image", "data": "YWJj", "mimeType": "image/png"}]}, self.home.base / "frames"
            )[0]["path"]
        hook = registered_hook(
            "pre_tool_call", type("Settings", (), {"get_config": lambda _self, _key, _default: False})()
        )
        self.assertIsNone(hook(tool_name="vision_analyze", session_id="two", args={"image_url": frame}))
        self.assertFalse(self.allowed("three", "vision_analyze", image_url=frame))
        self.assertFalse(self.allowed("two", "read_file", path=frame))

    def test_two_recipients_keep_the_same_frame_across_cache_hits_and_rotation(self):
        content = {"content": [{"type": "image", "data": "YWJj", "mimeType": "image/png"}]}
        for chat in ("two", "three"):
            with image_access.delivering(chat):
                frame = results.save_images(content, self.home.base / "frames")[0]["path"]
        os.utime(frame, (1, 1))
        for chat in ("two", "three"):
            self.assertTrue(self.allowed(chat, "vision_analyze", image_url=frame))
        self.assertFalse(self.allowed("one", "vision_analyze", image_url=frame))
        registered_hook("post_compaction")(old_session_id="two", session_id="continued")
        self.assertTrue(self.allowed("continued", "vision_analyze", image_url=frame))
        self.assertFalse(self.allowed("two", "vision_analyze", image_url=frame))
        with open(frame, "wb") as changed:
            changed.write(b"xyz")
        self.assertFalse(self.allowed("continued", "vision_analyze", image_url=frame))
        self.assertFalse(self.allowed("three", "vision_analyze", image_url=frame))

    def test_rotating_a_delegate_keeps_frames_private_from_parent_and_siblings(self):
        for child in ("first", "second"):
            host.on_subagent_start(child_session_id=child, parent_session_id="three")
            self.addCleanup(host.on_subagent_stop, child)
        with image_access.delivering("first"):
            frame = results.save_images(
                {"content": [{"type": "image", "data": "YWJj", "mimeType": "image/png"}]}, self.home.base / "frames"
            )[0]["path"]
        registered_hook("post_compaction")(old_session_id="first", session_id="continued")
        self.assertTrue(self.allowed("continued", "vision_analyze", image_url=frame))
        for session in ("three", "second"):
            self.assertFalse(self.allowed(session, "vision_analyze", image_url=frame))

    def test_c_descriptor_may_be_edited_but_not_deleted_moved_or_shadowed(self):
        descriptor = self.custom / "gbdk.json"
        self.assertTrue(self.allowed("three", "write_file", path=str(descriptor)))
        self.assertFalse(self.allowed("three", "write_file", path=str(self.custom / "GBDK.json")))
        for action in (f"Delete File: {descriptor}", f"Move File: {descriptor} -> {self.custom}/old"):
            refusal = hooks.guard_patch(
                tool_name="patch", session_id="three", args={"patch": f"*** Begin Patch\n*** {action}\n*** End Patch"}
            )
            self.assertEqual(refusal["action"], "block")

    def test_rotated_children_share_one_lifetime_and_preserve_siblings(self):
        host.on_subagent_start(child_session_id="worker", parent_session_id="three")
        host.on_subagent_start(child_session_id="other", parent_session_id="three")
        self.addCleanup(host.on_subagent_stop, "other")
        hooks.follow_rotation(old_session_id="worker", session_id="new-worker")
        host.on_subagent_stop("new-worker")
        self.assertFalse(host.is_child("worker"))
        self.assertFalse(host.is_child("new-worker"))
        self.assertTrue(host.is_child("other"))

    def test_repair_launcher_binds_only_the_seeded_copy(self):
        game = make_c_game(self.home.base, "Repair")
        entry = self.games.upsert(str(game), engine="hermretro")
        self.games.bind(entry["id"], "trial", "studio")
        registered_hook("pre_llm_call")(session_id="trial", is_first_turn=True)
        self.assertEqual(scope.current("trial").root, game)
        self.assertEqual(scope.current("trial").engine, "hermretro")
        self.assertTrue(self.allowed("trial", "chromatic_project_select", projectPath=str(game / "gbdk.json")))
        self.assertFalse(self.allowed("trial", "chromatic_project_select", projectPath=str(self.custom)))

    def test_startup_probe_is_only_exposed_in_c_workflows(self):
        tool = next(contracts.hermes_schema(t) for t in contracts.agent_tools() if t["name"] == "emulator_run")
        for session in ("one", "two", "three"):
            shown = catalog.request({"tools": [tool]}, session_id=session)["request"]["tools"][0]
            self.assertEqual("tryInput" in shown["parameters"]["properties"], session != "one")
            self.assertEqual(
                self.allowed(session, "chromatic_emulator_run", tryInput={"button": "a", "variable": "x"}),
                session != "one",
            )

    def test_c_schemas_offer_only_variable_assertions(self):
        tools = [
            contracts.hermes_schema(t)
            for t in contracts.agent_tools()
            if t["name"] in ("emulator_step", "emulator_replay")
        ]
        tools.append(PLAYTEST_TOOL)
        shown = catalog.request({"tools": tools}, session_id="two")["request"]["tools"]
        self.assertEqual(len(shown), 3)
        for tool in shown:
            fields = tool["parameters"]["properties"]
            if "route" in fields:
                item = fields["route"]["items"]["properties"]
                self.assertIn("inputs", item)
                self.assertEqual(set(item["expect"]["properties"]), {"variables"})
                self.assertEqual(item["until"]["required"], ["variable"])
                self.assertNotIn("scene", fields["until"]["items"]["properties"])
                for name in ("watch", "debug"):
                    self.assertEqual(set(fields[name]["properties"]), {"variableNames"})
            else:
                groups = [fields]
                if "bindings" in fields:
                    groups.append(fields["bindings"]["items"]["properties"])
                for group in groups:
                    checks = group["expect"]["properties"]
                    self.assertEqual(set(checks), {"frames", "variables", "audio"})

    def test_components_are_exclusive_but_c_checks_are_shared(self):
        for session in ("one", "two", "three"):
            for tool in engines.COMPONENTS:
                self.assertEqual(self.allowed(session, "chromatic_" + tool), session == "three")
            self.assertEqual(
                self.allowed(session, "chromatic_emulator_step", until=[{"variable": "hp", "equals": 0}]),
                session != "one",
            )
            self.assertFalse(self.allowed(session, "chromatic_emulator_step", watch={"scene": True}))

    def test_denial_wins_even_after_an_approval(self):
        callback = declare.chain([lambda: {"action": "approve"}, lambda: {"action": "block", "message": "denied"}])
        self.assertEqual(callback()["action"], "block")
        self.assertEqual(
            registered_hook("pre_tool_call")(tool_name="terminal", session_id="two", args={})["action"], "block"
        )

    def test_brief_catalog_never_changes_validation_or_another_engine(self):
        def constraints(schema):
            if isinstance(schema, list):
                return [constraints(v) for v in schema]
            if isinstance(schema, dict):
                return {k: constraints(v) for k, v in schema.items() if k != "description"}
            return schema

        tool = contracts.hermes_schema(next(t for t in contracts.agent_tools() if t["name"] == "emulator_audio"))
        name = tool["name"]
        original = json.dumps(tool)
        request = {"tools": [{"type": "function", "function": tool}], "messages": [{"role": "tool", "content": "{}"}]}
        raw = json.dumps({"tools": {name: tool}, "results": [{"query": "audio", "matches": [name]}]})
        for session in ("one", "two", "three"):
            shown = catalog.request(request, session_id=session, api_call_count=50, max_turns=100)["request"]
            if session == "one":
                self.assertEqual(shown["tools"], [])  # ModRetro does not offer emulator_audio.
                continue
            searched = json.loads(catalog.discovery("tool_search", {}, lambda _: raw, session_id=session))["tools"][
                name
            ]
            described = json.loads(
                catalog.discovery("tool_describe", {"names": [name]}, lambda _: raw, session_id=session)
            )["tools"][name]
            self.assertEqual(described, tool)
            self.assertEqual(searched, shown["tools"][0]["function"])
            self.assertEqual(constraints(searched), constraints(tool))
            if session == "three":
                self.assertLess(len(json.dumps(searched)), len(original) // 2)
                self.assertIn("iterationNotice", shown["messages"][0]["content"])
            else:
                self.assertEqual(shown, request)
                self.assertEqual(searched, tool)
        self.assertEqual(json.dumps(tool), original)

    def test_only_parent_replay_for_selected_hermretro_game_can_write_recovery(self):
        from backend.hermes import playtesting
        from backend.build import authoring

        host.on_subagent_start(child_session_id="child", parent_session_id="three")
        self.addCleanup(host.on_subagent_stop, "child")
        with patch.object(authoring, "preserve", return_value={"recoveryRom": "saved"}) as save:
            for session, root in (
                ("one", self.studio),
                ("two", self.scratch),
                ("child", self.custom),
                ("three", self.scratch),
                ("three", self.custom),
            ):
                report = {"ok": True, "ranAt": 1, "project": str(root), "checks": [{"result": "passed"}]}
                result = playtesting.Engine({"session_id": session}).payload(report)
                self.assertEqual("recoveryRom" in result, session == "three" and root == self.custom)
            save.assert_called_once_with(self.custom, report, host.bound_game("", "three").get("lastBuild"))
            save.side_effect = OSError("disk")
            failed = playtesting.Engine({"session_id": "three"}).payload(report)
            self.assertIn("recoveryWarning", failed)
            self.assertEqual(failed["checks"], report["checks"])
            self.assertTrue(failed["ok"])

    def test_only_selected_hermretro_parent_gets_comparison_or_repair(self):
        from backend.hermes import playtesting
        from backend.build import authoring

        host.on_subagent_start(child_session_id="child", parent_session_id="three")
        self.addCleanup(host.on_subagent_stop, "child")
        for action, method in (("bind", "bound"), ("run", "repair"), ("status", "status")):
            with patch.object(authoring, method, return_value={"hint": True}) as helper:
                for session, root in (
                    ("one", self.studio),
                    ("two", self.scratch),
                    ("three", self.scratch),
                    ("child", self.custom),
                    ("three", self.custom),
                ):
                    result = playtesting.Engine({"session_id": session}).recovery(
                        str(root), action, {"ok": True, "review": {"failed": ["T1"]}}
                    )
                    self.assertEqual(bool(result), session == "three" and root == self.custom)
                helper.assert_called_once()

    def test_hints_are_hermretro_only_even_for_identical_c_sources(self):
        from backend.hermes import workflow
        from backend.build import authoring

        with patch.object(authoring, "progress", return_value="resume here") as progress:
            for session in ("one", "two", "three"):
                bound = host.bound_game("", session)
                context = workflow.context("game", bound, "studio", resuming=True)
                self.assertEqual("resume here" in context, session == "three")
                self.assertEqual("Full options via" in context, session == "three")
            progress.assert_called_once()

    def test_long_descriptions_match_smaller_lookups_for_every_engine(self):
        schemas = declare.described_here(declare.collect("backend", FEATURES).tools)
        names = [
            "chromatic_session_status",
            "chromatic_project_inspect",
            "chromatic_project_script",
            "chromatic_game_info",
            "chromatic_rom_inspect",
            "chromatic_emulator_run",
            "chromatic_emulator_observe",
            "chromatic_emulator_status",
            "chromatic_emulator_close",
            "chromatic_emulator_checkpoint",
            "chromatic_emulator_step",
            "chromatic_emulator_inspect",
            "chromatic_rom_build",
        ]

        def lookup(wanted):
            args = {"names": wanted}
            sent = catalog.describe_request(args, "chat", None, schemas)
            self.assertLessEqual(len(sent["names"]), 10)
            self.assertIsNone(scope.authorize("tool_describe", sent, "chat", None))
            raw = json.dumps({"tools": {name: schemas[name] for name in sent["names"]}})
            reply = catalog.discovery("tool_describe", sent, lambda _: raw, original_args=args, schemas=schemas)
            return json.loads(reply)["tools"]

        for engine in engines.PROFILES:
            for mode, wanted in ((modes.BUILD, names), (modes.GUIDED, names[:11])):
                policy = catalog.Access(engine, mode=mode)
                with self.subTest(engine=engine, mode=mode), patch.object(scope, "current", return_value=policy):
                    tools = lookup(wanted)
                    self.assertEqual(set(tools), set(wanted))
                    self.assertEqual(tools, lookup(wanted[:8]) | lookup(wanted[8:]))
                    if not engines.of(engine).authoring_helpers:
                        self.assertIn("parameters", tools["chromatic_emulator_step"])

    def test_too_many_host_tools_ask_for_smaller_lookups_on_every_engine(self):
        args = {"names": sorted(engines.HOST_TOOLS)[:11]}
        for engine in engines.PROFILES:
            with self.subTest(engine=engine), patch.object(scope, "current", return_value=catalog.Access(engine)):
                reply = json.loads(catalog.discovery("tool_describe", args, self.fail))
                self.assertIn("10 names", reply["error"])

    def test_long_description_requests_use_one_scoped_dispatch(self):
        tools = declare.collect("backend", FEATURES).tools
        schemas = declare.described_here(tools)
        discover = partial(catalog.discovery, schemas=schemas)
        names = [
            "chromatic_" + name
            for name in (
                "project_create",
                "component_search",
                "component_add",
                "rom_build",
                "emulator_run",
                "emulator_step",
                "playtest",
                "project_script",
                "emulator_trials",
                "c_check",
                "emulator_input_test",
                "game_info",
                "build_report",
                "present_game",
                "emulator_inspect",
                "emulator_checkpoint",
            )
        ]
        definitions = {t.name: t.schema for t in tools}

        def describe(args):
            self.assertLessEqual(len(args["names"]), 10)
            return json.dumps({"tools": {n: definitions[n] for n in args["names"]}})

        dispatch = Mock(side_effect=describe)
        args = {"names": [*names, "chromatic_rom_build"]}
        answer = json.loads(discover("tool_describe", args, dispatch, session_id="three"))
        dispatch.assert_called_once()
        self.assertEqual(len(args["names"]), 17)
        step = "chromatic_emulator_step"
        self.assertIn("find?", answer["tools"][step]["signature"])
        self.assertIn("one name", answer["signatureHelp"])
        single = json.loads(discover("tool_describe", {"names": [step]}, describe, session_id="three"))
        self.assertIn("find", single["tools"][step]["parameters"]["properties"])
        self.assertLess(len(json.dumps(answer)), len(json.dumps({n: definitions[n] for n in names})) // 2)
        self.assertEqual(set(answer["tools"]), set(names))
        self.assertEqual(answer["tools"][names[0]]["parameters"]["properties"]["template"]["enum"], ["c"])
        self.assertNotIn(
            "tools", json.loads(discover("tool_describe", args, lambda _: '{"tools":{}}', session_id="three"))
        )
        with patch.object(catalog, "_policy", return_value=catalog.Access("hermretro", components=False)):
            self.assertIn("error", json.loads(discover("tool_describe", args, dispatch, session_id="three")))
        self.assertIn(
            "error",
            json.loads(discover("tool_describe", {"names": names + ["terminal"]}, dispatch, session_id="three")),
        )
        dispatch.assert_called_once()
        # Hermes locks the names it was asked for before the answer is completed.
        sent = catalog.describe_request(args, "three", None, schemas)
        locked = Mock(side_effect=lambda _: describe(sent))
        self.assertEqual(
            json.loads(discover("tool_describe", sent, locked, session_id="three", original_args=args)), answer
        )
        studio = scope.current("one")
        visible = list(filter(studio.visible, args["names"]))
        self.assertEqual(catalog.describe_request(args, "one", None, schemas), {"names": visible})
        upstream = Mock(side_effect=describe)
        answer = json.loads(discover("tool_describe", args, upstream, session_id="one"))
        upstream.assert_called_once_with({"names": visible})
        self.assertEqual(set(answer["tools"]), set(visible))
        self.assertEqual(catalog.describe_request(args, "two", None, schemas), args)
        self.assertIn("error", json.loads(discover("tool_describe", args, self.fail, session_id="two")))
