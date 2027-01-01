"""Exercise the same chat through discovery, authorization, project claim and restoration."""

import json
import unittest
from unittest.mock import patch

from backend.build import modes, plan_stages
from backend.build.gateway import build_rpcs, stage_tools, plan_previews
from backend.build.gateway.report_tools import BUILD_REPORT_TOOL
from backend.hermes import catalog, contracts, guides, host, scope, workflow
from backend.library import Access, bindings
from backend.library.gateway import hooks
from backend.system import engines, flags, paths
from tests.backend.build.interview import complete_interview, saved_chat, saved_stages
from tests.support import isolated_home, make_library_game, throwaway_deps

PLAN = "hermretro:game-planning"
REVIEW = "chromatic_plan_review"
COMPONENT = "chromatic_component_add"
SCENE = "chromatic_scene_create"


class ModeScope(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(patch.object(host, "profile_identity", return_value="studio"))
        self.registry = host.registry()
        self.build = build_rpcs.rpc_build(None)

    def start(self, engine, guided):
        chat = f"{engine}-{guided}"
        with patch.object(flags, "read", return_value=flags.Selection(engine=engine)):
            result = self.build({"action": "start", "stored": chat, "plan": guided, "engine": "ignored"})
        self.assertTrue(result["ok"], result)
        if guided:
            saved_chat(self.registry, chat)
        return chat

    def test_call_reminders_only_during_finite_guided_delivery(self):
        stages = {"guided": True, "closed": False, "approved": list(plan_stages.GUIDED)}
        final = Access(engines.MODRETRO, mode=modes.GUIDED, stages=stages)
        raw = {"instructions": "studio"}

        def prompt(count, policy=final, turn="first"):
            with patch.object(scope, "current", return_value=policy):
                return catalog.request(raw, session_id="session", turn_id=turn, api_call_count=count)["request"][
                    "instructions"
                ]

        with patch.object(catalog.api, "read_profile_config", return_value={"agent": {"max_turns": 300}}) as read:
            self.assertEqual(prompt(299, Access(engines.MODRETRO, mode=modes.BUILD)), "studio")
            self.assertEqual(prompt(299, Access(mode=modes.GUIDED, stages=stages, child=True)), "studio")
            self.assertEqual(prompt(299, Access(mode=modes.GUIDED, stages={**stages, "approved": []})), "studio")
            read.assert_not_called()
            self.assertEqual(prompt(224), "studio")
            self.assertIn("25%", prompt(225))
            self.assertIn("10%", prompt(270))
            self.assertEqual(prompt(301), "studio")
            read.assert_called_once()
            read.return_value = {"agent": {"max_turns": None}}
            self.assertEqual(prompt(295, turn="next"), "studio")
            read.side_effect = ValueError("unavailable")
            self.assertEqual(prompt(295, turn="later"), "studio")
        self.assertEqual(raw, {"instructions": "studio"})

    def test_the_call_reminder_names_the_playtest_tool_only_for_a_game_with_a_test_plan(self):
        older = {"guided": False, "closed": False, "approved": list(plan_stages.STAGES)}
        recent = {"guided": True, "closed": False, "approved": list(plan_stages.GUIDED)}
        _, planned = make_library_game(self.home, "Planned")
        _, unplanned = make_library_game(self.home, "Unplanned")
        plan = planned / "docs/game/TEST-PLAN.md"
        plan.parent.mkdir(parents=True, exist_ok=True)
        plan.write_text("| ID | Check | Status |\n|---|---|---|\n| T1 | the lamp lights | not run |\n")
        config = {"agent": {"max_turns": 100}}
        for stages in (older, recent):
            for root, replays in ((planned, True), (unplanned, False), (None, False)):
                policy = Access(engines.MODRETRO, root, mode=modes.GUIDED, stages=stages)
                with (
                    self.subTest(guided=stages["guided"], root=root),
                    patch.object(catalog.api, "read_profile_config", return_value=config),
                    patch.object(scope, "current", return_value=policy),
                ):
                    shown = catalog.request({"instructions": ""}, turn_id="turn", api_call_count=80)["request"]
                    self.assertEqual("chromatic_playtest" in shown["instructions"], replays)
                    self.assertEqual("Play once each level you have not tested" in shown["instructions"], not replays)

    def check_catalog(self, chat, engine, guided):
        names = [REVIEW, "chromatic_plan_progress", "chromatic_plan_ask", COMPONENT, SCENE, "chromatic_graphics_to_c"]
        expected = {SCENE} if engines.of(engine).format == "gbstudio" else {"chromatic_graphics_to_c"}
        current = scope.current(chat).stages
        needs_brief = guided and "brief" not in current["approved"]
        if engine in (engines.HERMRETRO, engines.HERMRETRO_V2, engines.HERMRETRO_V3):
            expected.add(COMPONENT)
        if guided:
            expected.update(names[:3])
            if needs_brief:
                expected.remove("chromatic_plan_progress")
                if plan_stages.interview_pending(current):
                    expected.remove(REVIEW)
        system = "\n".join([PLAN, *dict.fromkeys(f"hermretro:{e.guide}" for e in engines.ENGINES.values())])
        raw = {"system": system, "tools": [{"name": name} for name in names]}
        filtered = catalog.request(raw, session_id=chat)["request"]
        self.assertEqual({item["name"] for item in filtered["tools"]}, expected)
        self.assertEqual(
            filtered["system"].splitlines(), ([PLAN] if guided else []) + [f"hermretro:{engines.of(engine).guide}"]
        )
        payload = json.dumps(
            {"tools": dict.fromkeys(names, {}), "results": [{"matches": names, "loaded": names, "query": "all"}]}
        )
        for tool in ("tool_search", "tool_describe"):
            reply = json.loads(catalog.discovery(tool, {}, lambda _: payload, session_id=chat))
            self.assertEqual(set(reply["tools"]), expected)
            if tool == "tool_search":
                self.assertEqual(set(reply["results"][0]["loaded"]), expected)
        listed = json.loads(catalog.discovery("skills_list", {}, None, session_id=chat))
        self.assertEqual(PLAN in {s["name"] for s in listed["skills"]}, guided)
        for name in names:
            for tool, args in [
                (name, {}),
                ("tool_describe", {"names": [name]}),
                ("tool_call", {"calls": [{"name": name}]}),
            ]:
                writing = name in (SCENE, COMPONENT, "chromatic_graphics_to_c") and tool != "tool_describe"
                allowed = name in expected and not (needs_brief and writing)
                self.assertEqual(scope.authorize(tool, args, chat, None) is None, allowed, (chat, tool, name))
        for page in ("SKILL.md", "references/review.md", "references/review-tools.md", "templates/GAME-BRIEF.md"):
            args = {"name": PLAN, "file_path": page}
            self.assertEqual(scope.authorize("skill_view", args, chat, None) is None, guided)
            result = catalog.discovery("skill_view", args, lambda _: '{"content":"allowed"}', session_id=chat)
            if engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3) and guided and not page.startswith("references/"):
                self.assertIn("defining details" if page.startswith("templates/") else "Guided creation", result)
            else:
                self.assertEqual("allowed" in result, guided)

    def test_all_engine_and_mode_pairs_survive_a_changed_default_claim_rotation_and_reopening(self):
        for engine in engines.ENGINES:
            for guided in (False, True):
                with self.subTest(engine=engine, guided=guided):
                    chat = self.start(engine, guided)
                    expected = modes.selected(guided)
                    kind, pending = self.registry.binding_for("studio", [chat])
                    self.assertEqual((pending["engine"], pending["mode"]), (engine, expected))
                    text = workflow.context(kind, pending, "studio")
                    self.assertEqual("Mode: Guided" in text, guided)
                    self.assertEqual("Mode: Build It" in text, not guided)
                    self.check_catalog(chat, engine, guided)
                    if guided:
                        self.assertIsNotNone(
                            scope.authorize(
                                "tool_call",
                                {
                                    "calls": [
                                        {
                                            "name": "chromatic_project_create",
                                            "arguments": {
                                                "template": "starter"
                                                if engines.of(engine).format == "gbstudio"
                                                else "c"
                                            },
                                        }
                                    ]
                                },
                                chat,
                                None,
                            )
                        )
                    else:
                        self.assertEqual(
                            json.loads(stage_tools.plan_ask_handler({"questions": ["Why?"]}, session_id=chat))["code"],
                            "NO_PLAN",
                        )
                    game, _ = make_library_game(self.home, chat, c=engines.of(engine).format == "gbdk")
                    self.registry.claim_pending(game, "studio", [chat])
                    rotated = chat + "-rotated"
                    hooks.follow_rotation(old_session_id=chat, session_id=rotated)
                    self.check_catalog(rotated, engine, guided)
                    self.registry.unbind(game, chat, "studio")
                    entry = self.registry.bind(game, chat + "-reopened", "studio")
                    self.assertEqual((entry["engine"], entry["mode"]), (engine, expected))
                    self.check_catalog(chat + "-reopened", engine, guided)

    def test_a_fresh_chat_can_guide_changes_to_a_delivered_game_on_every_engine(self):
        for engine in engines.ENGINES:
            with self.subTest(engine=engine):
                chat = self.start(engine, True)
                find = bindings.plan_in("studio", ids=[chat])
                complete_interview(chat, chat, "Race the tide")
                plan_stages.show(
                    self.registry,
                    find,
                    "brief",
                    {"title": chat, "summary": "Race the tide", "plays": ["Run"], "controls": [], "details": []},
                    None,
                )
                plan_stages.approve(
                    self.registry,
                    find,
                    "brief",
                    plan_stages.public(find(self.registry.load()))["review"],
                    stored=chat,
                    skip=["art"],
                    rest=True,
                )
                game, root = make_library_game(self.home, chat, c=engines.of(engine).format == "gbdk")
                self.registry.claim_pending(game, "studio", [chat])
                self.registry.present(str(root))
                self.registry.unbind(game, chat, "studio")
                new = chat + "-edit"
                self.registry.bind(game, new, "studio")
                self.check_catalog(new, engine, True)
                context = hooks.game_context(lambda _: "")(session_id=new, is_first_turn=True)["context"]
                self.assertIn(workflow.GUIDED_EDIT, context)
                self.assertIn("Race the tide", context)
                self.assertNotIn("Finish this request", context)
                self.assertIn("Decide without reviews for art", context)
                self.assertEqual(scope.current(new).engine, engine)
                args = {"stage": "proposal", "topic": "Tide", "summary": "Slow down the rising water."}
                self.assertTrue(json.loads(stage_tools.plan_review_handler(args, session_id=new))["ok"])
                plan = self.build({"action": "plan", "game": game})["plan"]
                approve = {"action": "approve", "game": game, "stage": "proposal", "review": plan["review"]}
                self.assertEqual(self.build({**approve, "stored": chat})["code"], "STALE")
                self.assertTrue(self.build({**approve, "stored": new})["ok"])
                restored = workflow.restored("game", self.registry.get(game), "studio")
                self.assertIn("Tide=Slow down", restored)
                self.assertNotIn("Build It", restored)

    def test_guided_edits_keep_the_engine_and_restore_more_choices_only_when_needed(self):
        for engine, chosen in engines.PROFILES.items():
            with self.subTest(engine=engine):
                _, root = make_library_game(self.home, engine, c=chosen.format == "gbdk")
                brief = root / "docs/game/GAME-BRIEF.md"
                brief.parent.mkdir(parents=True, exist_ok=True)
                brief.write_text("Relaxed tide. Hop between pads.")
                bound = {"engine": engine, "kind": chosen.format, "projectRoot": str(root), "lastDeliveredAt": 3}
                bound["stages"] = saved_stages("studio")
                bound["stages"].update(
                    approved=["brief", "proposal"],
                    required=["edit"],
                    cards={"brief": {"summary": "Race the tide"}},
                    decisions=[
                        {"kind": "proposal", "topic": "Tide", "value": "Relaxed", "by": "user"},
                        {"kind": "question", "topic": "Move?", "value": "Hop between pads", "by": "user"},
                        {"kind": "note", "topic": "Map", "value": "One pond", "by": "agent"},
                    ],
                )
                edit = workflow.context("game", bound, "studio")
                for text in (
                    f"Engine: {chosen.name}",
                    f"hermretro:{chosen.guide}",
                    "chromatic_rom_build",
                    "Mode: Guided",
                    "Apply clear requests",
                    "major open design choices",
                    "chromatic_plan_ask",
                    "chromatic_plan_review",
                    "docs/game/GAME-BRIEF.md",
                    "Move?=Hop",
                ):
                    self.assertIn(text, edit)
                for text in (
                    "chromatic_project_create",
                    "For a new game",
                    "on creation",
                    "Tide=Relaxed",
                    "Map=One pond",
                ):
                    self.assertNotIn(text, edit)
                restored = workflow.context("game", bound, "studio", resuming=True)
                self.assertIn("Tide=Relaxed", restored)
                self.assertIn("Map=One pond", restored)
                bound["stages"].update(held=True, questions=["Why hop?"])
                waiting = workflow.context("game", bound, "studio")
                self.assertIn("Why hop?", waiting)
                self.assertNotIn("chromatic_rom_build", waiting)
                self.assertNotIn(workflow.GUIDED_EDIT, waiting)

    def test_only_complete_closed_games_reopen_and_keep_their_engine(self):
        stages = {"guided": True, "closed": True, "approved": ["brief", "level"], "finishedAt": 2}
        bound = {"mode": modes.GUIDED, "stages": stages, "lastDeliveredAt": 3, **engines.snapshot(engines.SCRATCH)}
        self.assertIsNone(modes.recorded(bound, "studio"))
        stages["delegated"] = ["style", "art", "levels", "presentation"]
        self.assertEqual(modes.recorded(bound, "studio"), modes.GUIDED)
        self.assertTrue(plan_stages.public(bound)["continuous"])
        self.assertEqual(plan_stages.public(bound)["delegated"], [])
        self.assertIn(workflow.GUIDED_EDIT, workflow.context("game", bound, "studio"))
        self.assertTrue(stages["closed"])
        stages.update(held=True, shown="level")
        self.assertIsNone(modes.recorded(bound, "studio"))

    def test_new_guided_turns_load_only_the_choice_and_review_fields_they_can_use(self):
        tools = [stage_tools.PLAN_ASK_TOOL, stage_tools.PLAN_REVIEW_TOOL]
        original = json.dumps(tools)
        for engine in engines.ENGINES:
            with self.subTest(engine=engine):
                chat = self.start(engine, True)

                def listed(chat=chat):
                    return catalog.request({"tools": tools}, session_id=chat)["request"]["tools"]

                (ask,) = listed()
                self.assertNotIn("required", ask["parameters"])
                self.assertEqual(ask, catalog._schema(ask["name"], ask, scope.current(chat)))
                self.assertIn("scene:", ask["description"])
                self.assertEqual(complete_interview(chat)["interview"], [])
                ready, review = listed()
                self.assertEqual(ready, ask)
                fields = ask["parameters"]["properties"]
                self.assertEqual(set(fields), {"questions", "choices", "bases", "topics", "depends", "repair"})
                self.assertEqual(fields["questions"]["maxItems"], 3)
                self.assertEqual(fields["choices"]["items"]["items"]["type"], "string")
                self.assertIn("Name|", ask["description"])
                self.assertLess(len(json.dumps(ask)), len(json.dumps(tools[0])))
                self.assertEqual(set(review["parameters"]["properties"]), {"stage", "brief"})
                self.assertEqual(review["parameters"]["properties"]["stage"]["enum"], ["brief"])
                self.assertLess(len(json.dumps(review)), len(json.dumps(tools[1])) * 0.35)
                controls = review["parameters"]["properties"]["brief"]["properties"]["controls"]
                self.assertIn("topics", review["parameters"]["properties"]["brief"]["required"])
                self.assertEqual(catalog._schema(REVIEW, review, policy=scope.current(chat, None)), review)
                self.assertEqual(
                    controls.get("minItems", 0), 0 if engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3) else 1
                )
                if engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3):
                    self.assertIn("[]", controls["description"])
                for original_tool, tool in zip(tools, (ask, review), strict=True):
                    name = tool["name"]
                    raw = json.dumps({"tools": {name: {k: v for k, v in original_tool.items() if k != "name"}}})
                    details = catalog.discovery(
                        "tool_describe", {"names": [name]}, lambda _, raw=raw: raw, session_id=chat
                    )
                    self.assertEqual(json.loads(details)["tools"][name]["parameters"], tool["parameters"])
                find = bindings.plan_in("studio", ids=[chat])
                plan_stages.show(self.registry, find, "brief", {"topics": ["Game feel"]}, None)
                self.assertEqual(listed(), [ask, review])
                plan_stages.approve(
                    self.registry, find, "brief", plan_stages.public(find(self.registry.load()))["review"], stored=chat
                )
                later, available = listed()
                self.assertNotIn("required", later["parameters"])
                self.assertEqual(set(later["parameters"]["properties"]), set(fields) - {"depends"})
                self.assertIn("tune:", later["description"])
                self.assertNotIn("tune:", ask["description"])
                fields = available["parameters"]["properties"]
                self.assertEqual(set(fields), set(tools[1]["parameters"]["properties"]) - {"plan"})
                self.assertIn("level", fields["stage"]["enum"])
                plan_stages.show(self.registry, find, "brief", {"topics": []}, None)
                revision = plan_stages.public(find(self.registry.load()))["review"]
                plan_stages.approve(self.registry, find, "brief", revision, stored=chat, topics=[])
                settled, _ = listed()
                self.assertNotIn("required", settled["parameters"])
                self.assertNotIn("topics", settled["parameters"]["properties"])
                self.assertIn("tune:", settled["description"])
        self.assertEqual(json.dumps(tools), original)

    def test_a_held_review_blocks_nested_edits_and_early_presentation(self):
        chat = self.start(engines.HERMRETRO, True)
        asked = stage_tools.plan_ask_handler(
            {
                "questions": ["What is the objective?"],
                "topics": ["play"],
                "bases": ["lines"],
                "choices": [["Race|Beat a rival|Win the cup!", "Deliver|Find a home|Find a nest!"]],
            },
            session_id=chat,
        )
        self.assertTrue(json.loads(asked)["ok"])
        for name in (COMPONENT, "chromatic_present_game", "chromatic_project_create", "chromatic_build_report"):
            self.assertIsNotNone(scope.authorize("tool_call", {"calls": [{"name": name}]}, chat, None))
        self.assertIsNone(scope.authorize("chromatic_emulator_observe", {}, chat, None))

    def test_a_card_never_changes_the_tool_list_and_a_refused_call_says_why(self):
        chat = self.start(engines.MODRETRO, True)
        names = [REVIEW, SCENE, "chromatic_project_create", "chromatic_present_game", "write_file"]
        raw = {"tools": [{"name": name} for name in names]}

        def listed():
            return catalog.request(raw, session_id=chat)["request"]["tools"]

        self.assertNotIn(REVIEW, [tool["name"] for tool in listed()])
        complete_interview(chat)
        before = listed()
        self.assertEqual([tool["name"] for tool in before], names)
        find = bindings.plan_in("studio", ids=[chat])
        plan_stages.show(self.registry, find, "brief", {"topics": ["Game feel"]}, None)
        self.assertEqual(listed(), before)
        for tool, args in ((SCENE, {}), ("tool_call", {"calls": [{"name": SCENE, "arguments": {}}]})):
            self.assertIn("has not answered", scope.authorize(tool, args, chat, None)["message"])
        self.assertIsNone(scope.authorize("tool_describe", {"names": [SCENE]}, chat, None))
        plan_stages.approve(
            self.registry, find, "brief", plan_stages.public(find(self.registry.load()))["review"], stored=chat
        )
        self.assertEqual(listed(), before)

    def choose_pace(self, chat, find):
        response = stage_tools.plan_ask_handler(
            {
                "questions": ["How fast?"],
                "topics": ["Game feel"],
                "bases": ["lines"],
                "choices": [["Fast|Quick turns|Speed run", "Slow|Time to steer|Scenic tour"]],
            },
            session_id=chat,
        )
        self.assertTrue(json.loads(response)["ok"])
        plan_stages.answer(
            self.registry,
            find,
            plan_stages.public(find(self.registry.load()))["review"],
            chat,
            [0],
            plan_previews.select,
        )

    def test_a_level_being_played_leaves_only_drawings_to_write(self):
        chat = self.start(engines.HERMRETRO, True)
        complete_interview(chat)
        find = bindings.plan_in("studio", ids=[chat])
        plan_stages.show(self.registry, find, "brief", {"topics": ["Game feel"]}, None)
        plan_stages.approve(
            self.registry,
            find,
            "brief",
            plan_stages.public(find(self.registry.load()))["review"],
            stored=chat,
            skip=["style", "art"],
        )
        self.choose_pace(chat, find)
        game, root = make_library_game(self.home, chat, c=True)
        self.registry.claim_pending(game, "studio", [chat])

        def write(name):
            return scope.authorize("write_file", {"path": str(root / name)}, chat, None)

        def patched(line):
            args = {"patch": f"*** Begin Patch\n*** {line}\n*** End Patch"}
            return hooks.guard_patch(tool_name="patch", session_id=chat, args=args)

        moved = f"Move File: {root}/art/map.png -> {root}/src/map.png"
        source = f"Update File: {root}/src/main.c"
        self.assertEqual([write("src/new.c"), patched(moved), patched(source)], [None] * 3)
        self.registry.present(str(root), preview=True, unfinished={"request": "Try the first level."})
        shown = plan_stages.show(self.registry, find, "level", {}, None)
        for name in ("art/map.py", "docs/maps.md", "scratch/map.py"):
            self.assertIsNone(write(name), name)
        self.assertIsNone(patched(f"Add File: {root}/art/map.py"))
        for refused in (write("src/new.c"), write("README.md"), patched(moved), patched(source)):
            self.assertEqual(refused["message"], plan_stages.KEPT)
        plan_stages.approve(self.registry, find, "level", shown["review"], stored=chat)
        self.assertEqual([write("src/new.c"), patched(moved), patched(source)], [None] * 3)

    def test_guided_reports_a_whole_run_only_when_asked_and_build_it_reads_as_before(self):
        described = {"name": "chromatic_build_report", "description": BUILD_REPORT_TOOL["description"]}

        def report(mode):
            return catalog._schema(described["name"], described, Access(engines.HERMRETRO, mode=mode))["description"]

        def guide(mode, skill, page="SKILL.md"):
            text = (paths.PLUGIN_ROOT / "skills" / skill / page).read_text(encoding="utf-8")
            args = {"name": f"hermretro:{skill}", "file_path": page}
            return guides.filter_view({"content": text}, args, engines.HERMRETRO, True, mode)["content"]

        for whole, read in (
            ("Use F1 for a requested finish", report),
            ("For a requested finish, report F1", lambda mode: guide(mode, "game-delivery")),
            ("For a requested complete game", lambda mode: guide(mode, "rom-debugging")),
            ("For a requested finish, use", lambda mode: guide(mode, "rom-debugging", "references/finish.md")),
        ):
            self.assertIn(whole, read(modes.BUILD))
            self.assertNotIn(whole, read(modes.GUIDED))
            self.assertIn("or a requested run from", read(modes.GUIDED))

    def test_v2_plays_the_brief_across_modes_and_shared_guides(self):
        for mode in (modes.BUILD, modes.GUIDED, modes.UNATTENDED):
            engine = engines.HERMRETRO_V2
            for skill, page, expected in (
                ("game-design", "SKILL.md", "Design from the request"),
                ("game-delivery", "SKILL.md", "planned or requested continuous run"),
                ("rom-debugging", "SKILL.md", "agreed traversal"),
                ("rom-debugging", "references/finish.md", "observation over time"),
                ("rom-debugging", "references/quality.md", "world should evolve by itself"),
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
        engine = engines.HERMRETRO_V2
        for page in ("references/documents.md", "templates/TEST-PLAN.md"):
            args = {"name": PLAN, "file_path": page}
            text = (paths.PLUGIN_ROOT / "skills/game-planning" / page).read_text()
            for mode in (modes.UNATTENDED, modes.GUIDED):
                plan = guides.filter_view({"content": text}, args, engine, True, mode)["content"]
                self.assertIn("what must stay absent", plan)
                self.assertIn("Evidence kind", plan)
                self.assertNotRegex(plan, r"seed|jump|pickup")
            local = {"name": "hermretro:engine-v2", "file_path": "references/plan.md"}
            self.assertFalse(guides.allowed(engine, local, mode=modes.BUILD))

    def test_open_design_profiles_accept_a_deliberately_passive_brief_and_restores_the_decision(self):
        tool = stage_tools.PLAN_REVIEW_TOOL
        original = json.dumps(tool)
        for engine in engines.ENGINES:
            chat = self.start(engine, True)
            complete_interview(chat)
            policy = Access(engine, mode=modes.GUIDED)
            schema = catalog._schema(REVIEW, tool, policy)
            brief = schema["parameters"]["properties"]["brief"]
            allowed = engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3)
            self.assertIn("controls", brief["required"])
            self.assertEqual(brief["properties"]["controls"].get("minItems", 0), 0 if allowed else 1)
            content = {"title": "Reef", "summary": "No buttons or points", "plays": ["Watch generations change."]}
            for extra in ({}, {"controls": None}, {"controls": {}}, {"controls": [False]}, {"controls": []}):
                with self.subTest(engine=engine, extra=extra):
                    review = {"stage": "brief", "brief": {**content, **extra}}
                    answer = json.loads(stage_tools.plan_review_handler(review, session_id=chat))
                    self.assertEqual(answer.get("ok", False), allowed and extra == {"controls": []}, answer)
            if allowed:
                find = bindings.plan_in("studio", ids=[chat])
                plan_stages.approve(
                    self.registry, find, "brief", plan_stages.public(find(self.registry.load()))["review"], stored=chat
                )
                bound = self.registry.binding_for("studio", [chat])[1]
                for resuming in (False, True):
                    note = workflow.context("pending", bound, "studio", resuming=resuming)
                    self.assertIn('"controls":[]', note)
                    self.assertIn("No buttons or points", note)
        self.assertEqual(json.dumps(tool), original)

    def test_v2_does_not_assume_a_specific_game_structure_at_review_or_delivery(self):
        engine = engines.HERMRETRO_V2
        text = workflow.guided_build(engine)
        self.assertNotRegex(text.lower(), r"first level|to its exit|each remaining level|the ending returns")
        self.assertIn("Only the user approves", text)
        self.assertIn("immediate starts", text)
        self.assertIn("Work in any order", text)
        self.assertIn("requested continuous run", workflow.guided_build(engine))
        self.assertIn("Use F1", workflow.guided_build(engine))
        self.assertNotIn("ending returns to play", workflow.guided_build(engine))

    def test_a_guided_level_is_played_the_way_its_engine_answers_best(self):
        for engine in engines.ENGINES:
            chat = self.start(engine, True)
            complete_interview(chat)
            find = bindings.plan_in("studio", ids=[chat])
            plan_stages.show(self.registry, find, "brief", {"topics": ["Game feel"]}, None)
            plan_stages.approve(
                self.registry,
                find,
                "brief",
                plan_stages.public(find(self.registry.load()))["review"],
                stored=chat,
                skip=["style"],
            )
            self.choose_pace(chat, find)
            game, _ = make_library_game(self.home, chat, c=engines.of(engine).format == "gbdk")
            self.registry.claim_pending(game, "studio", [chat])
            while_waiting = json.loads(stage_tools.plan_review_handler({"stage": "art"}, session_id=chat))["nextStep"]
            shown = plan_stages.public(self.registry.get(game))
            plan_stages.approve(self.registry, find, "art", shown["review"], stored=chat)
            level = workflow.context("game", self.registry.get(game), "studio")
            self.assertIn("independent", while_waiting)
            self.assertNotIn("chromatic_emulator_step", while_waiting)
            for text in (level, workflow.guided_build(engine)):
                with self.subTest(engine=engine, text=text[:60]):
                    if not engines.of(engine).studio_metadata:
                        self.assertIn("buttons and frames", text)
                        self.assertNotIn("emulator_step inputs", text)
                        continue
                    self.assertEqual("recording:{}" in text, engine != engines.MODRETRO)
                    self.assertEqual("startX and startY" in text, engine == engines.MODRETRO)
                    self.assertEqual("one chromatic_emulator_step inputs" in text, engine == engines.MODRETRO)
                    self.assertEqual("references/gb-studio-routes.md" in text, engine == engines.MODRETRO)
                    self.assertEqual("references/gb-studio-sound.md" in text, engine == engines.MODRETRO)
                    self.assertIn("power-on" if engine != engines.MODRETRO else "Restore the start", text)
                    self.assertNotRegex(text, r"\{(onward|sound)\}")

    def test_guided_sequences_need_no_exception_to_the_one_call_rule(self):
        for engine in engines.ENGINES:
            for guided in (True, False):
                chat = self.start(engine, guided)
                asked = {"messages": [{"role": "system", "content": workflow.SYSTEM_PROMPT_SECTION}]}
                rule = catalog.request(asked, session_id=chat)["request"]["messages"][0]["content"]
                self.assertIn(workflow.NO_BATCH, rule, (engine, guided))
                self.assertNotIn("except up to ten", rule)

    def test_only_a_guided_studio_game_reads_the_studios_own_c_and_never_writes_it(self):
        self.enterContext(throwaway_deps(self.home.base))
        source = paths.studio_engine()
        for name in ("src/core/actor.c", "include/actor.h", "examples/demo.c"):
            (source / name).parent.mkdir(parents=True, exist_ok=True)
            (source / name).write_text("int x;\n")
        _, root = make_library_game(self.home, "Lamp", chat="lamp")
        actor = str(source / "src/core/actor.c")
        notes = root / "docs/notes.md"
        notes.parent.mkdir(parents=True, exist_ok=True)
        notes.write_text("The lamp lights.\n")

        def refused(tool, path, engine=engines.MODRETRO, mode=modes.GUIDED):
            stages = {"guided": True, "closed": False, "approved": list(plan_stages.GUIDED), "shown": None}
            access = Access(engine, root, mode=mode, stages=stages if mode == modes.GUIDED else None)
            with patch.object(scope, "current", return_value=access):
                return scope.authorize(tool, {"path": path}, "lamp", None)

        self.assertIsNone(refused("read_file", actor))
        self.assertIsNone(refused("read_file", str(source / "include/actor.h")))
        for searched in ("src", "include", "src/core/actor.c"):
            self.assertIsNone(refused("search_files", str(source / searched)))
        self.assertFalse(Access(engines.MODRETRO, root, mode=modes.GUIDED).writable(actor))
        self.assertNotIn(str(source), refused("write_file", actor)["message"])
        with patch.object(paths, "studio_engine", side_effect=PermissionError):
            self.assertIsNone(refused("read_file", str(notes)))
            self.assertFalse(Access(engines.MODRETRO, root, mode=modes.BUILD).readable(actor))
        for engine, mode in (
            (engines.MODRETRO, modes.BUILD),
            (engines.MODRETRO, modes.UNATTENDED),
            (engines.HERMRETRO, modes.GUIDED),
            (engines.SCRATCH, modes.GUIDED),
        ):
            for tool, path in (("read_file", actor), ("search_files", str(source / "include"))):
                answer = refused(tool, path, engine, mode)
                self.assertNotIn(str(source), answer["message"], (engine, mode))
        for tool, path in (
            ("read_file", source / "examples/demo.c"),
            ("read_file", source / "src/../examples/demo.c"),
            ("read_file", source / "src/core"),
            ("read_file", source.parents[1] / "music"),
            ("search_files", source),
            ("search_files", paths.setup_root()),
        ):
            self.assertIn(f"{source}/src and {source}/include", refused(tool, str(path))["message"], path)
        (source / "src/link.c").symlink_to(notes)
        (source / "include/linked").symlink_to(self.home.base)
        self.assertIsNotNone(refused("read_file", str(source / "src/link.c")))
        self.assertIsNotNone(refused("read_file", str(source / "include/linked/x.c")))
        self.assertIsNotNone(refused("search_files", str(source / "include")))
        elsewhere = source.rename(self.home.base / "elsewhere")
        source.symlink_to(elsewhere)
        self.assertIsNotNone(refused("read_file", actor))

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
        for engine in (engines.MODRETRO, engines.MODRETRO_C):
            for mode in (modes.BUILD, modes.GUIDED, modes.UNATTENDED):
                policy = Access(engine, mode=mode)
                with self.subTest(engine=engine, mode=mode), patch.object(scope, "current", return_value=policy):
                    shown = catalog.request({"tools": [tool]})["request"]["tools"][0]["function"]["description"]
                    for hidden in ("99", "Use inputs", "chromatic_graphics_to_c", "session_search"):
                        self.assertNotIn(hidden, shown)
                    self.assertIn("- chromatic_emulator_step: ", shown)
                    self.assertIn("chromatic_rom_build", shown)
                    self.assertEqual(SCENE in shown, engine == engines.MODRETRO)
                    self.assertEqual("chromatic_playtest" in shown, mode != modes.BUILD)
        self.assertEqual(tool["function"]["description"], text)

    def test_modretro_lookups_drop_unavailable_names_before_hermes_locks_the_call(self):
        def describe(args):
            self.assertEqual(args, {"names": [SCENE]})
            return json.dumps({"tools": {SCENE: {"description": ""}}})

        wanted = {"names": [SCENE, "chromatic_graphics_to_c"]}
        for mode in (modes.BUILD, modes.GUIDED, modes.UNATTENDED):
            policy = Access(engines.MODRETRO, mode=mode)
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
        for mode in (modes.BUILD, modes.GUIDED, modes.UNATTENDED):
            policy = Access(engines.MODRETRO, mode=mode)
            with self.subTest(mode=mode), patch.object(scope, "current", return_value=policy):
                shown = catalog.request(payload)["request"]
                own = shown["tools"][0]["parameters"]
                self.assertIn("sampleCount", own["properties"])
                self.assertEqual("inputs" in own["properties"], mode == modes.GUIDED)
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
        policy = Access(engines.MODRETRO_C, mode=modes.BUILD)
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
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3, engines.HERMRETRO, engines.SCRATCH):
            chat = self.start(engine, False)
            scoped = catalog.request({"tools": tools}, session_id=chat)["request"]["tools"]
            helper = next((item for item in scoped if item["name"] == "chromatic_project_script"), {})
            self.assertEqual('"view":"screen"' in helper.get("description", ""), engine == engines.HERMRETRO_V3)
            for hint in ("assets/art/make.py", "actors[2].state", "inspect and screens"):
                self.assertEqual(
                    hint in json.dumps(scoped), engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3), (engine, hint)
                )
            self.assertEqual(json.dumps(tools), original)

    def test_a_missing_engine_cannot_convert_a_component_game_to_scratch(self):
        chat = self.start(engines.HERMRETRO, False)
        data = self.registry.load()
        del data["pending"][chat]["engine"]
        self.registry.save(data)
        self.assertIsNone(scope.current(chat).engine)
        self.assertIn("Stop authoring", workflow.context("pending", data["pending"][chat], "studio"))

    def test_a_closed_review_is_still_guided(self):
        for engine in engines.ENGINES:
            bound = {**engines.snapshot(engine), "mode": modes.GUIDED, "initialPlan": True, "presented": {"t": 3}}
            bound["stages"] = saved_stages("studio")
            bound["stages"].update(approved=["brief"], delegated=list(plan_stages.GUIDED[1:]), finishedAt=2)
            for closed in (False, True):
                bound["stages"]["closed"] = closed
                context = workflow.context("game", bound, "studio", resuming=True)
                self.assertIn(workflow.GUIDED_EDIT, context)
                self.assertNotIn("Build It", context)

    def test_missing_or_conflicting_authority_cannot_grant_tools(self):
        chat = self.start(engines.HERMRETRO, True)
        data = self.registry.load()
        record = data["pending"][chat]
        for bad in (
            {"mode": "build_it"},
            {"mode": "unattended"},
            {"stages": None},
            {"stages": {"approved": [], "profile": "other"}},
        ):
            data["pending"][chat] = {**record, **bad}
            self.registry.save(data)
            self.assertIsNone(scope.current(chat).engine)
            self.assertIsNone(bindings.plan_in("studio", ids=[chat])(data))
            self.assertIn("Stop authoring", workflow.context("pending", data["pending"][chat], "studio"))
            self.assertIsNotNone(scope.authorize(COMPONENT, {}, chat, None))

    def test_nested_helpers_inherit_mode_without_approval_authority(self):
        for guided in (True, False):
            chat = self.start(engines.SCRATCH, guided)
            for parent, child in ((chat, "helper"), ("helper", "nested")):
                host.on_subagent_start(child, parent)
                self.addCleanup(host.on_subagent_stop, child)
            hooks.follow_rotation(old_session_id="nested", session_id="continued")
            for child in ("helper", "nested", "continued"):
                context = hooks.make_chat_context(None)(session_id=child)["context"]
                self.assertIn("Mode: Guided" if guided else "Mode: Build It", context)
                self.assertIn("From Scratch", context)
                self.assertIsNotNone(scope.authorize("tool_describe", {"names": [REVIEW]}, child, None))
                self.assertIsNotNone(scope.authorize(COMPONENT, {}, child, None))
                self.assertIsNotNone(scope.authorize(SCENE, {}, child, None))
