import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

TOP = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(TOP / "tools" / "dev"))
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
            },
        )
        for name, state in states.items():
            for step in state["steps"]:
                if step.startswith(("say ", "type ")):
                    answered = [script for script in state["scripts"] if script["match"].lower() in step.lower()]
                    self.assertTrue(answered, f"{name}: no script of its own answers {step!r}")

    def test_failed_build_removes_only_the_event_it_added_to_the_start_scene(self):
        state = state_files.read()["builds"]
        last_turn = [step for step in state["steps"] if step.startswith("say ")][-1]
        script = next(script for script in state["scripts"] if script["match"] in last_turn.lower())
        calls = [call for step in script["steps"] for call in step.get("call", [])]
        self.assertEqual(
            [call["tool"] for call in calls], ["chromatic_script_edit", "chromatic_rom_build", "chromatic_script_edit"]
        )
        insert, _, delete = (call["args"] for call in calls)
        scene = json.loads((TOP / "engine/examples/starter/project/scenes/start/scene.gbsres").read_text())
        self.assertEqual(insert["target"], {"sceneId": scene["id"]})
        self.assertEqual(insert["action"], "insert")
        self.assertEqual(insert["event"]["command"], "EVENT_GBVM_SCRIPT")
        self.assertEqual(delete["action"], "delete")
        self.assertEqual(delete["target"], insert["target"])
        self.assertEqual(delete["eventId"], insert["event"]["id"])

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


class PlanStatesTest(unittest.TestCase):
    SKIP = "Skip the rest of the reviews and build the game."

    def script(self, said):
        scripts = state_files.scripts(state_files.read())
        return next(script for script in scripts if script["match"].lower() in said.lower())

    def calls(self, said):
        return [call for step in self.script(said)["steps"] for call in step.get("call", [])]

    def covers(self, said):
        return [Path(call["args"]["cover"]).name for call in self.calls(said) if call["tool"] == "chromatic_game_info"]

    def test_the_held_planning_turn_waits_for_what_its_script_says_while_held(self):
        state = state_files.read()["plan-working"]
        held = self.script(state["steps"][0])["steps"][0]
        self.assertEqual(state["from"], "plan")
        self.assertTrue(held.get("hold"))
        self.assertIn(held["say"], state["steps"][1])

    def test_skipping_the_rest_makes_the_project_only_from_the_brief(self):
        tools = [call["tool"] for call in self.calls(f"Approved: style (Dusk). {self.SKIP}")]
        self.assertEqual(self.calls(f"Approved: brief. {self.SKIP}")[0]["tool"], "chromatic_project_create")
        self.assertNotIn("chromatic_project_create", tools)
        self.assertNotIn("chromatic_plan_review", tools)

    def test_saved_brief_in_context_does_not_repeat_project_creation(self):
        calls = self.calls('Approved: brief={"summary":"The pond"}. Approved: style (Dusk).')
        self.assertEqual(
            [call["tool"] for call in calls],
            [
                "chromatic_music_compose",
                "chromatic_music_compose",
                "chromatic_scene_apply",
                "chromatic_rom_build",
                "chromatic_plan_review",
            ],
        )
        card = calls[-1]["args"]
        self.assertEqual(card["stage"], "art")
        self.assertEqual(len(card["music"]), 2)
        self.assertTrue(all(cue["solo"]["frames"] for cue in card["music"]))
        effect = card["effects"][0]
        self.assertLess(effect["solo"]["start"] + effect["solo"]["frames"], effect["inGame"]["start"])

    def test_the_scripted_game_keeps_the_cover_the_user_approved(self):
        self.assertEqual(self.covers("Approved: presentation (Ripples, The letter)."), ["plan-cover-letter.png"])
        self.assertEqual(self.covers("Approved: presentation (Ripples, The leap)."), ["plan-cover-leap.png"])
        self.assertEqual(self.covers("Approved: presentation (Ripples, The round)."), ["plan-cover-round.png"])
        self.assertEqual(self.covers("Decide the presentation for me"), ["plan-cover-leap.png"])
        for later in ("Approved: first level.", "Approved: levels."):
            self.assertEqual(self.covers(later), [], later)
            self.assertEqual(self.covers(f"{later} {self.SKIP}"), ["plan-cover-leap.png"], later)
