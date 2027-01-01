import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

TOP = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(TOP / "tools" / "dev"))
from backend.build import modes
from backend.build.gateway import stage_tools
from tests.backend.build.test_plan_stages import PlanFixture
from backend.library import Access
from backend.system import engines
from studio import state_files

SCRIPT = {"match": "make it brighter", "steps": [{"say": "Done."}]}


class StateFilesTest(unittest.TestCase):
    def setUp(self):
        self.folder = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.folder, ignore_errors=True)
        (self.folder / "art").mkdir()
        self.state("base", saved=True)

    def state(self, name, **fields):
        (self.folder / f"{name}.json").write_text(json.dumps({"shows": name, **fields}), encoding="utf-8")

    def refused(self) -> str:
        with self.assertRaises(state_files.StateError) as raised:
            state_files.read(self.folder)
        return str(raised.exception)

    def test_the_committed_states_read_and_each_message_they_send_has_a_script_of_their_own(self):
        states = state_files.read()
        self.assertEqual(
            set(states),
            {
                "new-game",
                "modretro-preview",
                "first-build",
                "builds",
                "working",
                "question",
                "benchmark",
                "games",
                "emulator",
                "first-run",
                "timed-setup",
                "library-error",
                "turn-error",
                "plan",
                "plan-working",
                "guided-ahead",
                "guided-board",
                "guided-choices",
                "guided-complete",
                "guided-dialogue",
                "guided-edit",
                "guided-sample",
            },
        )
        for name, state in states.items():
            for step in state["steps"]:
                if step.startswith(("say ", "type ")):
                    answered = [script for script in state["scripts"] if script["match"].lower() in step.lower()]
                    self.assertTrue(answered, f"{name}: no script of its own answers {step!r}")

    def test_build_it_fixtures_use_only_tools_available_in_a_native_modretro_chat(self):
        access = Access(engines.MODRETRO, mode=modes.BUILD)
        states = state_files.read()
        for name in ("first-build", "builds"):
            for script in states[name]["scripts"]:
                calls = [call for step in script["steps"] for call in step.get("call", [])]
                with self.subTest(state=name, prompt=script["match"]):
                    for call in calls:
                        tool = call["tool"]
                        self.assertTrue(access.visible(tool), tool)
                        if tool.startswith("chromatic_"):
                            self.assertTrue(engines.permits(engines.MODRETRO, tool[10:], call["args"]), tool)
                    if not any(step.get("expectBuildFailure") for step in script["steps"]):
                        self.assertEqual(calls[-1]["tool"], "chromatic_present_game")

    def test_failed_build_removes_only_the_event_it_added_to_the_start_scene(self):
        state = state_files.read()["builds"]
        last_turn = [step for step in state["steps"] if step.startswith("say ")][-1]
        script = next(script for script in state["scripts"] if script["match"] in last_turn.lower())
        calls = [call for step in script["steps"] for call in step.get("call", [])]
        self.assertEqual(
            [call["tool"] for call in calls], ["chromatic_script_edit", "chromatic_rom_build", "chromatic_script_edit"]
        )
        self.assertEqual([step.get("expectBuildFailure") for step in script["steps"]], [None, True, None, None])
        insert, _, delete = (call["args"] for call in calls)
        scene = json.loads((TOP / "engine/examples/starter/project/scenes/start/scene.gbsres").read_text())
        self.assertEqual(insert["target"], {"sceneId": scene["id"]})
        self.assertEqual(insert["action"], "insert")
        self.assertEqual(insert["event"]["command"], "EVENT_GBVM_SCRIPT")
        self.assertEqual(delete["action"], "delete")
        self.assertEqual(delete["target"], insert["target"])
        self.assertEqual(delete["eventId"], insert["event"]["id"])

    def test_project_art_requires_project_creation_and_local_fixtures(self):
        create = {"call": [{"tool": "chromatic_project_create"}]}
        for image in ("../pond.png", "missing.png"):
            self.state("bad", saved=True, scripts=[{"match": "pond", "steps": [create, {"projectArt": [image]}]}])
            self.assertIn("bad.json", self.refused())
        self.state("bad", saved=True, scripts=[{"match": "pond", "steps": [{"projectArt": ["pond.png"]}]}])
        self.assertIn("must follow project creation", self.refused())

    def test_project_art_changes_invalidate_the_recipe(self):
        image = self.folder / "art" / "frog.png"
        script = {
            "match": "frog",
            "steps": [{"call": [{"tool": "chromatic_project_create"}]}, {"projectArt": [image.name]}],
        }
        image.write_bytes(b"morning")
        before = self.recipe(scripts=[script])
        image.write_bytes(b"dusk")
        self.assertNotEqual(before, self.recipe(scripts=[script]))

    def test_a_state_is_read_with_what_it_left_out(self):
        self.state("next", **{"from": "base"})
        self.assertEqual(
            state_files.read(self.folder)["next"],
            {
                "shows": "next",
                "from": "base",
                "saved": False,
                "steps": [],
                "remove": [],
                "write": {},
                "scripts": [],
                "file": "next.json",
            },
        )

    def test_a_file_that_is_wrong_names_itself(self):
        for wrong, said in (
            ("{", "next.json"),
            ('{"saved": true}', "`shows`"),
            ('{"shows": "x", "saved": true, "sevad": true}', "`sevad`"),
            ('{"shows": "x", "saved": "yes"}', "`saved`"),
            ('{"shows": "x", "saved": true, "steps": [1]}', "`steps`"),
            ('{"shows": "x", "saved": true, "scripts": [{"steps": []}]}', "`match`"),
            ('{"shows": "x", "saved": true, "scripts": [{"match": "hi"}]}', "no `steps`"),
            ('{"shows": "x"}', "starts `from`"),
            ('{"shows": "x", "from": "nothing"}', "not a saved state"),
            ('{"shows": "x", "saved": true, "remove": ["profiles"]}', "the state it starts `from`"),
            ('{"shows": "x", "from": "base", "remove": "profiles"}', "`remove`"),
            ('{"shows": "x", "from": "base", "remove": ["../outside"]}', "'../outside' is not a path inside"),
            ('{"shows": "x", "from": "base", "remove": [""]}', "'' is not a path inside"),
            ('{"shows": "x", "from": "base", "remove": [7]}', "7 is not a path inside"),
            ('{"shows": "x", "from": "base", "write": {"/etc/hosts": ""}}', "'/etc/hosts' is not a path inside"),
            ('{"shows": "x", "from": "base", "write": {"a/../../b": ""}}', "'a/../../b' is not a path inside"),
            ('{"shows": "x", "from": "base", "write": {"./games.json": ""}}', "'./games.json' is not a path inside"),
            ('{"shows": "x", "from": "base", "remove": ["profiles//hermretro"]}', "is not a path inside"),
            ('{"shows": "x", "from": "base", "remove": ["profiles/"]}', "'profiles/' is not a path inside"),
            ('{"shows": "x", "saved": true, "scripts": [{"match": "hi", "steps": [{"status": "402"}]}]}', "`status`"),
            ('{"shows": "x", "saved": true, "scripts": [{"match": "hi", "steps": [{"status": 200}]}]}', "`status`"),
            ('{"shows": "x", "saved": true, "scripts": [{"match": "hi", "steps": [{"status": 402.0}]}]}', "`status`"),
            ('{"shows": "x", "saved": true, "parts": []}', "`parts`"),
            ('{"shows": "x", "saved": true, "parts": {"tail": "bad"}}', "the part 'tail' is not a list of steps"),
            ('{"shows": "x", "saved": true, "parts": {"": [{"say": "hi"}]}}', "the part '' is not a list of steps"),
            ('{"shows": "x", "saved": true, "parts": {"tail": ["nested"]}}', "the part 'tail' is not a list of steps"),
            ('{"shows": "x", "saved": true, "parts": {"tail": [{"status": 200}]}}', "`status`"),
            (
                '{"shows": "x", "saved": true, "scripts": [{"match": "hi", "steps": ["missing"]}]}',
                "unknown part 'missing'",
            ),
            ('{"shows": "x", "from": "base", "write": {"games.json": {}}}', "the text to write there"),
        ):
            with self.subTest(wrong=wrong):
                (self.folder / "next.json").write_text(wrong, encoding="utf-8")
                problem = self.refused()
                self.assertIn(str(self.folder / "next.json"), problem)
                self.assertIn(said, problem)

    def test_a_name_that_is_no_state_name_is_refused(self):
        self.state("Next State", saved=True)
        self.assertIn("lowercase letters, digits and dashes", self.refused())

    def test_a_state_starts_from_a_saved_one(self):
        self.state("played", **{"from": "base"})
        self.state("next", **{"from": "played"})
        self.assertIn("'played', which is not a saved state", self.refused())

    def test_a_chain_that_comes_back_to_itself_is_refused(self):
        self.state("one", saved=True, **{"from": "two"})
        self.state("two", saved=True, **{"from": "one"})
        self.assertIn("comes back to itself (one from two from one)", self.refused())
        self.state("two", saved=True)
        self.state("one", saved=True, **{"from": "one"})
        self.assertIn("comes back to itself (one from one)", self.refused())

    def test_text_that_another_states_script_would_answer_is_foreign(self):
        self.state("one", scripts=[SCRIPT], **{"from": "base"})
        self.state("two", scripts=[{"match": "MAKE IT", "steps": []}], **{"from": "base"})
        states = state_files.read(self.folder)
        self.assertIsNone(state_files.foreign(states, "two", "Please make it."))
        self.assertIsNone(state_files.foreign(states, "one", "Paint it."))
        self.assertIn(
            "holds 'MAKE IT', the match of a script in two.json",
            state_files.foreign(states, "one", "Make it brighter."),
        )

    def test_art_a_script_names_is_there(self):
        script = {"match": "cover", "steps": [{"call": [{"tool": "t", "args": {"cover": "{ART}/cover.png"}}]}]}
        self.state("one", scripts=[script], **{"from": "base"})
        self.assertIn("cover.png", self.refused())
        (self.folder / "art" / "cover.png").write_bytes(b"png")
        self.assertEqual(state_files.art(state_files.read(self.folder)["one"]), ["cover.png"])

    def recipe(self, **fields) -> bytes:
        self.state("one", saved=True, **{"from": "base", **fields})
        return state_files.recipe(state_files.read(self.folder), "one", self.folder)

    def test_a_recipe_is_what_replays_the_state_and_nothing_else(self):
        script = {"match": "cover", "steps": [{"call": [{"tool": "t", "args": {"cover": "{ART}/cover.png"}}]}]}
        (self.folder / "art" / "cover.png").write_bytes(b"png")
        made = self.recipe(steps=["wait Ready"], scripts=[script])
        (self.folder / "one.json").write_text(
            json.dumps(
                {"scripts": [script], "steps": ["wait Ready"], "from": "base", "saved": True, "shows": "reworded"}
            )
        )
        self.assertEqual(state_files.recipe(state_files.read(self.folder), "one", self.folder), made)
        (self.folder / "art" / "other.png").write_bytes(b"another state's cover")
        self.assertEqual(self.recipe(steps=["wait Ready"], scripts=[script]), made)
        (self.folder / "art" / "cover.png").write_bytes(b"repainted")
        self.assertNotEqual(self.recipe(steps=["wait Ready"], scripts=[script]), made)
        (self.folder / "art" / "cover.png").write_bytes(b"png")
        for changed in (
            {"steps": ["wait Readier"], "scripts": [script]},
            {"steps": ["wait Ready"], "scripts": [{**script, "steps": []}]},
            {"steps": ["wait Ready"], "scripts": [script], "check": "benchmark"},
            {"steps": ["wait Ready"], "scripts": [script], "remove": ["profiles/hermretro"]},
            {"steps": ["wait Ready"], "scripts": [script], "write": {"library/games.json": "{"}},
        ):
            with self.subTest(changed=changed):
                self.assertNotEqual(self.recipe(**changed), made)

    def test_scripts_come_with_the_file_that_holds_them(self):
        self.state("one", scripts=[SCRIPT], **{"from": "base"})
        self.assertEqual(state_files.scripts(state_files.read(self.folder)), [{**SCRIPT, "file": "one.json"}])

    def test_parts_expand_into_independent_steps_and_drop_from_the_loaded_state(self):
        self.state(
            "one",
            parts={"tail": [{"say": "Almost."}, {"say": "Done."}]},
            scripts=[
                {"match": "first", "steps": [{"say": "Go."}, "tail"]},
                {"match": "second", "steps": ["tail"]},
            ],
            **{"from": "base"},
        )
        loaded = state_files.read(self.folder)["one"]
        self.assertNotIn("parts", loaded)
        self.assertEqual(loaded["scripts"][0]["steps"], [{"say": "Go."}, {"say": "Almost."}, {"say": "Done."}])
        self.assertEqual(loaded["scripts"][1]["steps"], [{"say": "Almost."}, {"say": "Done."}])
        self.assertIsNot(loaded["scripts"][0]["steps"][1], loaded["scripts"][1]["steps"][0])


class GuidedOpening(PlanFixture, unittest.TestCase):
    live = True
    legacy = False

    def test_mystery_alternates_choices_with_work(self):
        scripts = state_files.read()["guided-dialogue"]["scripts"]
        self.create_project()
        for script, topic in zip(scripts[:2], ["Story tone", "Final transmission"], strict=True):
            for step in script["steps"]:
                for call in step.get("call", []):
                    if call["tool"] == "chromatic_plan_progress":
                        self.assertTrue(self.call(stage_tools.plan_progress_handler, call["args"])["ok"])
                    if call["tool"] == "chromatic_plan_ask":
                        self.assertEqual(self.plan()["openTopics"], [topic])
                        result = self.call(stage_tools.plan_ask_handler, call["args"])
                        self.assertTrue(result.get("ok"), result)
                        self.assertEqual(self.plan()["subjects"], [topic])
                        self.assertIn("line", self.plan()["choices"][0][0])
                        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual([r["subject"] for r in self.plan()["decisions"]], ["Story tone", "Final transmission"])
        self.assertFalse(self.plan()["openTopics"])


class PlanStatesTest(unittest.TestCase):
    def script(self, said):
        scripts = state_files.scripts(state_files.read())
        return next(script for script in scripts if script["match"].lower() in said.lower())

    def calls(self, said):
        return [call for step in self.script(said)["steps"] for call in step.get("call", [])]

    def covers(self, said):
        return [Path(call["args"]["cover"]).name for call in self.calls(said) if call["tool"] == "chromatic_game_info"]

    def test_guided_demo_stages_its_art_then_reaches_the_finished_game(self):
        turns = [
            "A frog delivers letters across a pond",
            "My picks\n1. Dusk",
            "Approved: playtest.",
            "My picks\n1. Round 2",
            "My picks\n1. Ripples",
            "My picks\n1. The letter",
        ]
        steps = [step for turn in turns for step in self.script(turn)["steps"]]
        self.assertFalse(any(step.get("hold") for step in steps))
        calls = [call for step in steps for call in step.get("call", [])]
        tools = [call["tool"] for call in calls]
        self.assertNotIn("terminal", tools)
        self.assertEqual(
            tools[:4], ["chromatic_project_create", "write_file", "chromatic_project_script", "chromatic_plan_ask"]
        )
        self.assertEqual(tools.count("chromatic_project_create"), 1)
        cards = [call["args"] for call in calls if call["tool"] == "chromatic_plan_ask"]
        self.assertEqual([card["topics"] for card in cards], [["Pond atmosphere"], ["Layout"], ["start"], ["cover"]])
        self.assertTrue(all(len(card["questions"]) == 1 for card in cards))
        self.assertEqual(
            [call["args"]["stage"] for call in calls if call["tool"] == "chromatic_plan_review"], ["level"]
        )
        previews = [call["args"] for call in calls if call["tool"] == "chromatic_present_game"]
        self.assertTrue(previews[0]["unfinished"])
        self.assertNotIn("unfinished", previews[1])
        self.assertEqual(tools[-3:], ["chromatic_plan_progress", "chromatic_build_report", "chromatic_present_game"])

        write, run = calls[1]["args"], calls[2]["args"]
        self.assertEqual(write["path"], "{PROJECT}/" + run["script"])
        with tempfile.TemporaryDirectory() as directory:
            art = Path(directory, "art")
            art.mkdir()
            Path(directory, run["script"]).write_text(write["content"])
            subprocess.run([sys.executable, "-I", run["script"]], cwd=directory, check=True, timeout=10)
            images = {item.split("|")[2] for card in cards for item in card["choices"][0]}
            self.assertEqual(images, {"art/" + file.name for file in art.glob("*.png")})
            fixtures = state_files.FOLDER / "art"
            self.assertEqual(
                {image.name: image.read_bytes() for image in art.glob("*.png")},
                {image.name: image.read_bytes() for image in fixtures.glob("plan-*.png")},
            )

    def test_the_held_planning_turn_waits_for_what_its_script_says_while_held(self):
        state = state_files.read()["plan-working"]
        self.assertEqual(state["steps"][0], "click Something else")
        held = self.script(state["steps"][1])["steps"][0]
        self.assertEqual(state["from"], "plan")
        self.assertTrue(held.get("hold"))
        self.assertIn(held["say"], state["steps"][-1])

    def test_post_delivery_edits_ask_only_about_open_design_choices(self):
        edit = state_files.read()["guided-edit"]
        calls = [call for script in edit["scripts"] for step in script["steps"] for call in step.get("call", [])]
        self.assertEqual(
            [call["tool"] for call in calls],
            [
                "chromatic_plan_ask",
                "chromatic_game_info",
                "chromatic_present_game",
                "chromatic_game_info",
                "chromatic_plan_ask",
            ],
        )
        cover = calls[0]["args"]
        self.assertEqual(cover["topics"], ["cover"])
        self.assertEqual(calls[1]["args"], {"cover": cover["choices"][0][0].split("|")[2]})
        self.assertEqual(calls[3]["args"], {"tagline": "Hop across the pond with the evening mail."})
        self.assertEqual(self.calls("Set the tagline to Hop across the pond with the evening mail."), [calls[3]])
        self.assertEqual(self.calls("My picks\n1. Extra time"), [])

    def test_the_guided_game_calls_only_tools_its_engine_offers(self):
        scripts = state_files.read()["plan"]["scripts"]
        calls = [call for script in scripts for step in script["steps"] for call in step.get("call", [])]
        for call in calls:
            if call["tool"].startswith("chromatic_"):
                with self.subTest(call["tool"]):
                    self.assertTrue(engines.permits(engines.MODRETRO, call["tool"][10:], call["args"]))

    def test_the_first_level_presents_the_sounds_it_was_built_with(self):
        calls = self.calls("My picks\n1. Dusk")
        self.assertEqual(
            [call["tool"] for call in calls],
            [
                "chromatic_scene_apply",
                "chromatic_rom_build",
                "chromatic_present_game",
                "chromatic_plan_review",
            ],
        )
        card = calls[-1]["args"]
        self.assertEqual(card["stage"], "level")
        self.assertTrue(all(cue["solo"]["frames"] for cue in card["music"]))
        effect = card["effects"][0]
        self.assertLess(effect["solo"]["start"] + effect["solo"]["frames"], effect["inGame"]["start"])

    def test_bird_race_begins_with_a_real_course_sheet(self):
        create, progress, write, run, card = self.calls("Make a top-down bird race called Wingtip Cup")
        self.assertEqual(create["tool"], "chromatic_project_create")
        self.assertEqual(progress["args"]["tasks"], [{"name": "Course design", "state": "choose"}])
        self.assertEqual(write["args"]["path"], "{PROJECT}/" + run["args"]["script"])
        self.assertEqual(card["args"]["bases"], ["tiles:8 art/coast.png"])
        self.assertEqual(card["args"]["topics"], ["Course design"])
        self.assertEqual(len(card["args"]["choices"][0]), 2)

    def test_the_card_of_the_working_ahead_state_is_shown_before_the_held_step(self):
        state = state_files.read()["guided-ahead"]
        self.assertEqual(state["steps"][0], "click Something else")
        card, held, _end = self.script("Show me the next pond route.")["steps"]
        self.assertEqual([call["tool"] for call in card["call"]], ["chromatic_plan_ask"])
        self.assertTrue(held["hold"])

    def test_the_puzzle_reuses_its_tiles_and_the_first_pick_leads_to_a_different_decision(self):
        start = self.script("Make a lantern puzzle called Beacon Burrow")["steps"]
        first = next(step for step in start if step.get("expectGuidance") == "independent")
        ask = first["call"][0]["args"]
        self.assertEqual(start[1]["call"][0]["args"]["tasks"], [{"name": "Board layout", "state": "choose"}])
        self.assertEqual(ask["topics"], ["Board layout"])
        self.assertEqual(ask["bases"], ["tiles:8 art/board_tiles.png"])
        self.assertTrue(any(step.get("hold") for step in start[start.index(first) + 1 :]))
        work, follow = self.calls("My picks\n1. Lantern court")
        self.assertEqual(work["tool"], "chromatic_plan_progress")
        self.assertEqual(follow["args"]["topics"], ["Challenge progression"])
        self.assertEqual(follow["args"]["bases"], ask["bases"])

    def test_a_story_can_discover_a_new_decision_after_the_last_planned_choice(self):
        opening = self.calls("Make a branching radio mystery called North Relay")
        self.assertEqual(opening[-1]["args"]["topics"], ["Story tone"])
        work, ending = self.calls("My picks\n1. Old friend")
        self.assertEqual(work["args"]["tasks"][-1], {"name": "Final transmission", "state": "choose"})
        self.assertEqual(ending["args"]["topics"], ["Final transmission"])
        self.assertEqual(ending["args"]["bases"], ["lines"])

    def test_the_scripted_game_keeps_the_cover_the_user_approved(self):
        for name, key in [("The leap", "leap"), ("The letter", "letter"), ("The round", "round")]:
            self.assertEqual(self.covers("My picks\n1. " + name), ["plan-cover-" + key + ".png"])
        self.assertFalse(self.covers("My picks\n1. Ripples"))
