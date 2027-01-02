import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

TOP = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(TOP / "tools" / "dev"))
from backend.build import modes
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
            },
        )
        for name, state in states.items():
            for step in state["steps"]:
                if step.startswith(("say ", "type ")):
                    answered = [script for script in state["scripts"] if script["match"].lower() in step.lower()]
                    self.assertTrue(answered, f"{name}: no script of its own answers {step!r}")

    def test_build_it_fixtures_use_only_tools_available_in_a_native_modretro_chat(self):
        access = Access(engines.ORIGINAL, mode=modes.BUILD)
        states = state_files.read()
        for name in ("first-build", "builds"):
            for script in states[name]["scripts"]:
                calls = [call for step in script["steps"] for call in step.get("call", [])]
                with self.subTest(state=name, prompt=script["match"]):
                    for call in calls:
                        tool = call["tool"]
                        self.assertTrue(access.visible(tool), tool)
                        if tool.startswith("chromatic_"):
                            self.assertTrue(engines.permits(engines.ORIGINAL, tool[10:], call["args"]), tool)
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
        scene = json.loads((TOP / "tests/engine/fixtures/starter/project/scenes/start/scene.gbsres").read_text())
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
