import base64
import hashlib
import json
import os
import shutil
import time
import unittest
from unittest import mock

from backend.hermes import contracts
from backend.hermes import host as hermes_host
from backend.contributions import hooks as contributions_hooks
from backend.build.gateway import hooks as workflow_hooks
from backend.build import plan_stages
from backend.build.gateway import plan_audio, plan_documents, stage_tools
from backend.library.gateway import rpcs as library_rpcs
from backend.library.gateway import tools as library_tools
from backend.build.gateway import build_rpcs
from tests.backend.build.interview import saved_chat
from tests.support import encode_png, isolated_home, make_project, make_rom, record_build

PROFILE = "/profiles/studio"
CHAT = "st-plan"
BRIEF = {
    "title": "Night Shift",
    "summary": "A delivery race through a city at night.",
    "topics": [],
    "plays": ["Steer between lanes.", "Throw packages at lit doorways."],
    "controls": [{"action": "Steer", "button": "D-pad"}, {"action": "Throw", "button": "A"}],
    "details": [{"name": "Downtown", "text": "8 packages in 60 s"}],
}


def png(shade, scale=1):
    return encode_png(160 * scale, 144 * scale, lambda x, y: (shade, (x // scale) % 256, (y // scale) % 256, 255))


PNG = png(0)
SHADES = {}


def shade(name):
    return SHADES.setdefault(name, len(SHADES) + 1)


class PlanFixture:
    # Exercise existing sessions saved before opening interviews became mandatory.
    # TestPlanInterview uses the live start flow, including its initial gate.
    live = False
    legacy = True

    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "profile_identity", lambda: PROFILE)
        patch.start()
        self.addCleanup(patch.stop)
        self.registry = hermes_host.registry()
        self.build = build_rpcs.rpc_build(mock.Mock(get_config=lambda _key, default: default))
        started = self.build({"action": "start", "stored": CHAT, "plan": True})
        self.assertTrue(started["ok"], started)
        if not self.live:
            saved_chat(self.registry, CHAT)
        if self.legacy:
            with self.registry.locked():
                data = self.registry.load()
                del data["pending"][CHAT]["stages"]["interview"]
                self.registry.save(data)
        self.root = None

    def call(self, handler, args):
        return json.loads(handler(args, conversation_id=CHAT, session_id=CHAT))

    def ask(self, *questions, **more):
        if "choices" not in more:
            more["bases"] = ["lines"] * len(questions)
            more["choices"] = [
                ["Sprint|Beat the clock|Hurry! Last call!", "Tour|Explore at your pace|Take your time."]
                for _ in questions
            ]
        return self.call(stage_tools.plan_ask_handler, {"questions": list(questions), **more})

    def review(self, stage, **more):
        return self.call(stage_tools.plan_review_handler, {"stage": stage, **more})

    def plan(self):
        return self.build({"action": "plan", "stored": CHAT})["plan"]

    def approve(self, stage, **more):
        review = (self.plan() or {}).get("review")
        return self.build({"action": "approve", "stored": CHAT, "stage": stage, "review": review, **more})

    def withdraw(self):
        reply = self.build({"action": "withdraw", "stored": CHAT, "review": self.plan()["review"]})
        self.assertTrue(reply["ok"], reply)

    def answer(self, *values, **overrides):
        return self.build(
            {"action": "answer", "stored": CHAT, "review": self.plan()["review"], "answers": list(values), **overrides}
        )

    def blocked(self, tool):
        answer = workflow_hooks.guard_plan_stage(tool_name=tool, conversation_id=CHAT, session_id=CHAT)
        return answer["message"] if answer else None

    def turn(self, first=False):
        return contributions_hooks.build_context(session_id=CHAT, is_first_turn=first)["context"]

    def create_project(self):
        self.root = make_project(self.home.base, "Night Shift")
        self.game = self.registry.observe(
            "project_create",
            {"select": True},
            {"projectRoot": str(self.root)},
            False,
            lane_root=None,
            conversation_id=CHAT,
            profile=PROFILE,
        )["id"]

    def picture(self, name, data=PNG):
        path = self.root / "docs" / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        return f"docs/{name}"

    def sample(self):
        self.registry.present(str(self.root), preview=True, unfinished={"request": "Try the first turn."})

    def to_style(self, *, chose=False, topics=()):
        if not chose:
            self.direction()
        self.review("brief", brief={**BRIEF, "topics": list(topics)})
        self.approve("brief")
        self.create_project()

    def options(self, *names):
        return [{"name": name, "image": self.picture(f"{name}.png", png(shade(name)))} for name in names]

    def direction(self, **more):
        self.assertTrue(
            self.ask(
                "Boost?",
                **more,
                bases=["lines"],
                choices=[["Near miss|Skim rocks|Thread the gap!", "Feathers|Collect three|Three for a boost!"]],
            )["ok"]
        )
        self.assertTrue(self.answer(0)["ok"])


class PlanSession(PlanFixture, unittest.TestCase):
    def test_guided_requires_choices_and_a_real_sample_without_a_fixed_review_order(self):
        self.review("brief", brief={**BRIEF, "topics": ["Race strategy"]})
        self.approve("brief")
        self.assertIsNone(self.blocked("chromatic_project_create"))
        self.assertIn("Create the project", self.turn())
        self.assertIn("Race strategy", self.blocked("chromatic_build_report"))
        self.assertTrue(self.review("proposal", topic="Style", summary="Blue")["ok"])
        self.approve("proposal")
        self.assertIn("Race strategy", self.blocked("chromatic_build_report"))
        self.direction(topics=["Race strategy"])
        self.assertIsNone(self.blocked("chromatic_project_create"))
        self.create_project()
        self.assertIsNone(self.blocked("write_file"))
        self.assertIn("playtest", self.blocked("chromatic_build_report"))
        unfinished = {"unfinished": "Run ended before I could build the test track."}
        for tool, args in [
            ("chromatic_build_report", unfinished),
            ("tool_call", {"calls": [{"name": "chromatic_build_report", "arguments": unfinished}]}),
        ]:
            self.assertIsNone(workflow_hooks.guard_plan_stage(tool_name=tool, args=args, session_id=CHAT))
        self.assertEqual(self.review("level", levelName="A draft")["code"], "INVALID")
        self.registry.present(
            str(self.root), preview=True, unfinished={"request": "Try it.", "notCurrent": "Older ROM"}
        )
        self.assertEqual(self.review("level", levelName="A draft")["code"], "INVALID")
        record_build(self.root)
        self.assertEqual(self.call(library_tools.present_game_handler, {})["code"], "REVIEW_REQUIRED")
        self.assertTrue(self.call(library_tools.present_game_handler, {"unfinished": "Try the turns."})["ok"])
        record_build(self.root, t=time.time())
        self.assertEqual(self.review("level", levelName="A newer build")["code"], "INVALID")
        self.registry.upsert(str(self.root), web_export=time.time())
        self.assertTrue(self.call(library_tools.present_game_handler, {"unfinished": "Try the turns."})["ok"])
        self.assertTrue(self.review("level", playtest=["Can you dodge the first van?"])["ok"])
        self.withdraw()
        self.assertIsNotNone(self.blocked("chromatic_build_report"))
        self.review("level", playtest=["Can you dodge?"])
        self.assertTrue(self.approve("level", delegate=True)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.call(library_tools.present_game_handler, {})["ok"])
        self.assertIn("Mode: Guided", self.turn())
        self.assertIn("Apply clear requests", self.turn())
        self.assertIn("major open design choices", self.turn())
        self.assertIsNone(self.blocked("patch"))
        progress = self.call(stage_tools.plan_progress_handler, {"changes": [{"section": "Pace", "text": "Faster"}]})
        self.assertTrue(progress["ok"])
        proposal = self.review("proposal", topic="Pace", summary="Longer rounds.")
        self.assertIn("End your turn", proposal["nextStep"])
        self.assertIsNotNone(self.blocked("patch"))
        self.withdraw()
        self.assertIsNone(self.blocked("patch"))
        self.assertTrue(
            self.ask(
                "Timing?",
                bases=["lines"],
                choices=[["Longer|More time|Ten seconds added!", "Larger|Easier targets|Doors widened!"]],
            )["ok"]
        )
        self.assertIsNotNone(self.blocked("patch"))
        self.assertTrue(self.answer(1)["ok"])
        self.assertIn("without reconfirming", self.turn())
        self.assertNotIn("Before editing", self.turn())
        self.assertIsNone(self.blocked("patch"))
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_one_choice_can_include_the_current_playtest_without_an_extra_turn(self):
        self.to_style()
        self.sample()
        offer = self.ask(
            "Where next?",
            bases=["colors:146,fea"],
            choices=[
                ["Fork|Risk a shortcut|10001/01010/00100/00100", "Loop|Master every turn|01110/10001/10001/01110"]
            ],
        )
        self.assertIn("Playtest included", offer["nextStep"])
        self.assertTrue(self.plan()["trySample"])
        self.assertIsNotNone(self.blocked("chromatic_rom_build"))
        self.assertIsNotNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.answer(0)["ok"])
        self.assertFalse(self.plan()["trySample"])
        self.assertIn("Where next?=Fork", self.turn())
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_stale_sample_keeps_the_choice_and_requires_a_new_playtest(self):
        self.to_style()
        self.sample()
        self.assertTrue(self.ask("Where next?")["ok"])
        self.assertTrue(self.plan()["trySample"])
        record_build(self.root, t=time.time())
        self.assertFalse(self.plan()["trySample"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertIn("playtest", self.blocked("chromatic_build_report"))
        self.sample()
        self.assertTrue(self.review("level", playtest=["Can you turn?"])["ok"])
        record_build(self.root, t=time.time())
        self.assertEqual(self.approve("level")["code"], "STALE")
        self.withdraw()
        self.assertIn("playtest", self.blocked("chromatic_build_report"))
        self.sample()
        self.assertTrue(self.review("level", levelName="Last lap")["ok"])
        self.assertTrue(self.approve("level")["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_a_brief_first_game_can_save_its_design_choice_until_after_playtesting(self):
        self.to_style(chose=True, topics=["Route"])
        self.sample()
        self.assertTrue(self.review("level", levelName="Last lap")["ok"])
        self.assertTrue(self.approve("level")["ok"])
        self.assertIn("Route", self.blocked("chromatic_build_report"))
        self.assertTrue(self.review("proposal", topic="Plan", summary="Use a shortcut")["ok"])
        self.assertTrue(self.approve("proposal")["ok"])
        self.assertIn("Route", self.blocked("chromatic_build_report"))
        self.assertTrue(self.ask("Risk a shortcut?", topics=["Route"])["ok"])
        self.assertFalse(self.plan()["trySample"])
        self.assertTrue(self.answer(None)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_an_opening_choice_and_playtest_leave_the_users_remaining_topics_open(self):
        self.to_style(topics=["City look", "Race pace"])
        self.assertIn("City look", self.turn())
        self.assertNotIn("Direction chosen", self.turn())
        self.assertIn("Race pace", self.blocked("chromatic_build_report"))
        self.sample()
        self.assertTrue(self.review("level", levelName="City circuit")["ok"])
        self.assertTrue(self.approve("level")["ok"])
        self.assertIn("Race pace", self.blocked("chromatic_build_report"))
        self.assertTrue(self.ask("How fast?", topics=["Race pace"])["ok"])
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["City look"])
        self.assertTrue(self.review("style", topic="City look", options=self.options("Dusk", "Dawn"))["ok"])
        self.assertTrue(self.approve("style", pick=0)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.registry.present(str(self.root))
        self.assertIn("Mode: Guided", self.turn())
        for tool in ("patch", "write_file", "chromatic_rom_build", "chromatic_game_info", "chromatic_build_report"):
            self.assertIsNone(self.blocked(tool))
        self.assertTrue(self.ask("Boost?")["ok"])
        self.assertIsNotNone(self.blocked("patch"))
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(self.ask("Boost?")["code"], "SETTLED")
        self.assertIsNone(self.blocked("patch"))

    def test_saved_requests_do_not_inherit_an_extra_edit_or_direction_gate(self):
        self.to_style()
        bound = self.registry.get(self.game)
        bound["stages"]["required"] = ["choices", "direction", "playtest"]
        self.assertEqual(plan_stages.required(plan_stages.state(bound)), {"playtest"})
        bound["stages"]["required"] = ["edit"]
        editing = plan_stages.state(bound)
        self.assertIsNone(plan_stages.refusal(editing, "write_file"))
        self.assertFalse(plan_stages.required(editing))

    def test_existing_sessions_finish_in_place_and_revisiting_after_delivery_starts_an_edit(self):
        self.to_style()
        with self.registry.locked():
            data = self.registry.load()
            data["games"][self.game]["stages"].pop("required")
            self.registry.save(data)
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.registry.present(str(self.root))
        self.assertTrue(self.plan()["delivered"])
        self.assertTrue(
            self.build(
                {
                    "action": "revisit",
                    "stored": CHAT,
                    "stage": "question",
                    "review": self.plan()["review"],
                    "decision": 0,
                }
            )["ok"]
        )
        self.withdraw()
        self.assertIsNone(self.blocked("write_file"))
        self.assertTrue(self.review("proposal", topic="Weather", summary="Clear skies.")["ok"])
        self.assertIsNotNone(self.blocked("write_file"))
        self.assertTrue(self.approve("proposal")["ok"])
        self.assertIsNone(self.blocked("write_file"))

    def test_compact_examples_are_local_and_the_approved_effect_stays_with_the_game(self):
        choices = [
            ["Near misses|Skim two rocks|..0./.10./0110/.00.", "Feathers|Collect three|..11/.101/010./1..."],
            ["Bay|Warm|814,ffd", "Ice|Cool|247,9ef"],
        ]
        self.assertTrue(
            self.ask("Boost?", "Colors?", choices=choices, bases=["colors:225,ffe", "ink:0001/0011/0111"])["ok"]
        )
        plan = self.plan()
        option = plan["choices"][0][0]
        self.assertEqual((option["name"], option["note"]), ("Near misses", "Skim two rocks"))
        self.assertTrue(option["image"].startswith("data:image/png;base64,"))
        self.assertTrue(option["recommended"])
        self.assertNotIn("..0./.10.", self.turn())
        self.assertEqual(self.answer(0, 4)["code"], "NO_PICK")
        self.assertEqual(self.plan(), plan)
        self.assertTrue(self.answer(0, None)["ok"])
        self.review("brief", brief=BRIEF)
        self.approve("brief", skip=["level"])
        self.assertIsNone(self.blocked("chromatic_project_create"))
        self.create_project()
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.ask("How fast?")["ok"])
        self.assertFalse(self.plan()["trySample"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        workflow_hooks.keep_brief(tool_name="chromatic_project_create", conversation_id=CHAT, session_id=CHAT)
        document = (self.root / "docs/game/GAME-BRIEF.md").read_text()
        self.assertIn("Skim two rocks", document)
        self.assertNotIn("Collect three", document)
        self.assertNotIn("..0./.10.", document)
        self.assertIn("art/guided/", document)
        self.assertNotIn("Skim two rocks", self.turn())
        self.assertTrue(
            self.build(
                {
                    "action": "revisit",
                    "stored": CHAT,
                    "stage": "question",
                    "review": self.plan()["review"],
                    "decision": 0,
                }
            )["ok"]
        )
        self.assertEqual(self.plan()["choices"][0][0], option)

    def test_incomplete_or_repeated_options_cannot_count_as_participation(self):
        for choices in (
            [],
            [[]],
            [["A|One"]],
            [["A|One", "a|Two"]],
            [["A|One", "B|one"]],
            [["A|One", "B"]],
            [["A|One", "B|Two|https://example.org"]],
            [["A|One", "B|Two|bad|extra"]],
            [[None, {}]],
            [[{"name": "A"}, {"name": "B"}]],
        ):
            with self.subTest(choices=choices):
                self.assertEqual(self.ask("How?", choices=choices)["code"], "INVALID")
        self.assertEqual(self.plan()["review"], 0)
        self.direction()
        self.assertEqual(self.ask("Boost?", choices=[["A|One", "B|Two"]])["code"], "SETTLED")
        self.assertEqual(self.plan()["questions"], [])

    def test_a_guided_game_starts_with_every_stage_and_no_project(self):
        self.assertEqual(self.plan()["all"], list(plan_stages.GUIDED))
        self.assertEqual(self.plan()["approved"], [])
        self.assertIn("chromatic_plan_ask", self.turn(first=True))
        self.assertIn("approval of the brief", self.blocked("chromatic_project_create"))
        pending = self.registry.pending(PROFILE)
        self.assertEqual(pending[0]["stages"]["approved"], [])

    def test_a_build_it_game_has_no_planning_session(self):
        self.build({"action": "start", "stored": "st-build", "plan": False})
        self.assertIsNone(self.build({"action": "plan", "stored": "st-build"})["plan"])
        answer = json.loads(stage_tools.plan_ask_handler({"questions": ["Why?"]}, session_id="st-build"))
        self.assertEqual(answer["code"], "NO_PLAN")
        self.assertIsNone(workflow_hooks.guard_plan_stage(tool_name="chromatic_project_create", session_id="st-build"))

    def test_questions_wait_for_the_users_answers(self):
        sheet = [{"section": "Concept", "text": "Top-down racing", "by": "user"}]
        self.assertTrue(self.ask("What does the van race against?", "How many tracks?", plan=sheet)["ok"])
        plan = self.plan()
        self.assertEqual(plan["questions"], ["What does the van race against?", "How many tracks?"])
        self.assertEqual(plan["sheet"], sheet)
        self.assertIn("has not answered", self.blocked("chromatic_asset_import"))
        self.assertIn("Open questions", self.turn())
        self.assertEqual(self.plan(), plan)
        self.assertTrue(self.answer("The clock", None)["ok"])
        self.assertEqual(self.plan()["questions"], [])
        self.assertIn("The clock", self.turn())

    def test_an_existing_answer_before_the_brief_does_not_trigger_a_second_round(self):
        self.direction()
        with self.registry.locked():
            data = self.registry.load()
            data["pending"][CHAT]["stages"].pop("required")
            self.registry.save(data)
        context = self.turn()
        self.assertIn("chromatic_plan_review", context)
        self.assertNotIn("chromatic_plan_ask", context)
        self.assertIn("Near miss", context)

    def test_guided_questions_are_one_to_three_sentences(self):
        self.assertEqual(self.ask("Route?", "Race?", "Controls?", "Pace?")["code"], "INVALID")
        for bad in ([], ["?"] * 6, [""], "one", ["Retry?", " retry? "]):
            self.assertEqual(self.call(stage_tools.plan_ask_handler, {"questions": bad})["code"], "INVALID", bad)

    def test_answers_are_atomic_and_revisiting_one_keeps_the_rest(self):
        choice = {"name": "Quick retry", "recommended": True, "note": "Keep the pace up.", "example": "Once more!"}
        for invalid in ([choice, choice], [{**choice, "recommended": 1}], [{**choice, "note": "x" * 121}]):
            self.assertEqual(self.ask("Retry?", choices=[invalid])["code"], "INVALID")
        choices = [
            [choice, {"name": "Lose a life", "note": "Start back at the dock.", "example": "Back to base!"}],
            ["Bay|Race along the beach|The Seaside", "Park|Weave through trees|Old Woods"],
            ["Day|Clear skies|139,ffe", "Night|Follow lanterns|113,569"],
        ]
        self.assertTrue(
            self.ask("Retry?", "Where?", "When?", bases=["lines", "lines", "ink:001/011/111"], choices=choices)["ok"]
        )
        waiting = self.plan()
        self.assertTrue(waiting["choices"][0][0]["recommended"])
        advice = self.turn(first=True)
        self.assertIn("Retry? * Quick retry — Keep the pace up. / Lose a life", advice)
        self.assertEqual(self.plan(), waiting)
        for values in (
            [0],
            [True, "Harbor", None],
            [1, "", None],
            [2, "Harbor", None],
            [0, "Harbor", {}],
            [1, "x" * 601, None],
        ):
            self.assertFalse(self.answer(*values)["ok"])
            self.assertEqual(self.plan(), waiting)
        self.assertEqual(self.answer(0, "Harbor", None, review=0)["code"], "STALE")
        self.assertTrue(self.answer(0, "Harbor", None)["ok"])
        stale = {"action": "preferences", "stored": CHAT, "review": waiting["review"], "skip": ["style"]}
        self.assertEqual(self.build(stale)["code"], "STALE")
        self.assertEqual(self.answer(0, "Harbor", None)["code"], "STALE")
        self.assertEqual([v["by"] for v in self.plan()["decisions"]], ["user", "user", "agent"])
        self.to_style(chose=True)
        review = self.plan()["review"]
        self.assertTrue(
            self.build({"action": "revisit", "review": review, "stored": CHAT, "stage": "question", "decision": 0})[
                "ok"
            ]
        )
        self.assertEqual(self.plan()["questions"], ["Retry?"])
        self.assertEqual(self.plan()["choices"], waiting["choices"][:1])
        self.assertTrue(self.answer(1)["ok"])
        after = self.plan()
        self.assertIn("Harbor", self.turn())
        self.assertIn("Retry?=Lose a life", self.turn())
        self.assertNotIn("Quick retry", self.turn())
        self.assertEqual(after["history"][-1]["value"], "Quick retry")
        self.assertEqual(after["approved"], ["brief"])

    def test_multiple_named_reviews_repeat_in_any_order_and_keep_committed_decisions(self):
        self.to_style()
        self.sample()
        self.assertTrue(self.review("level", levelName="Dock", tuning=[{"name": "Clock", "value": "60s"}])["ok"])
        self.assertTrue(self.approve("level")["ok"])
        self.assertEqual(self.review("proposal", summary="A timer")["code"], "INVALID")
        self.assertEqual(self.review("proposal", topic="Pace")["code"], "INVALID")
        for topic, summary in (("Pace", "Eight parcels."), ("Retries", "Start at the last dock.")):
            self.assertTrue(self.review("proposal", topic=topic, summary=summary)["ok"])
            self.assertTrue(self.approve("proposal")["ok"])
        self.assertEqual(self.review("compare", options=[])["code"], "INVALID")
        for topic, names in (("Bike", ["Red", "Blue"]), ("Bell", ["Gold"])):
            options = self.options(*names)
            options[0].update(note="Clear at night", recommended=True)
            self.assertTrue(self.review("compare", topic=topic, options=options)["ok"])
            self.assertEqual(self.approve("compare", pick=True)["code"], "NO_PICK")
            self.assertTrue(self.approve("compare", pick=0)["ok"])
        self.assertEqual(self.plan()["approved"], ["brief", "level", "proposal", "compare"])
        request = {
            "action": "revisit",
            "stored": CHAT,
            "review": self.plan()["review"],
            "stage": "compare",
            "decision": next(i for i, row in enumerate(self.plan()["decisions"]) if row["topic"] == "Bike"),
        }
        self.assertEqual(self.build({**request, "decision": True})["code"], "STALE")
        self.assertTrue(self.build(request)["ok"])
        self.assertEqual(self.plan()["cards"]["compare"]["topic"], "Bike")
        self.assertTrue(self.approve("compare", pick=1)["ok"])
        self.assertTrue(self.review("proposal", topic="Pace", summary="Five parcels.")["ok"])
        self.assertIn("Eight parcels.", self.turn())
        self.assertIn("Pending only Pace | Five parcels.", self.turn())
        self.withdraw()
        self.assertNotIn("Five parcels.", self.turn())
        for text in ("Clock 60s", "Bike=Blue", "Bell=Gold", "Pace=Eight parcels.", "Retries=Start at the last dock."):
            self.assertIn(text, self.turn())
        self.assertEqual(self.plan()["history"][-1]["value"], "Red (option 1)")
        self.assertTrue(self.review("proposal", topic="Pace", summary="Five parcels.")["ok"])
        self.assertTrue(self.approve("proposal")["ok"])
        document = (self.root / "docs/game/GAME-BRIEF.md").read_text()
        self.assertIn("Pace, Five parcels.", document)
        self.assertNotIn("Eight parcels.", document)
        self.assertIn("Retries, Start at the last dock.", document)
        self.assertNotIn("data:image", document)
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_progress_upserts_only_agent_notes_and_caps_restored_decision_text(self):
        self.to_style()
        self.review("proposal", topic="Pace", summary="Relaxed")
        self.approve("proposal")
        for value in ("Breezy", "Faster"):
            self.assertTrue(
                self.call(stage_tools.plan_progress_handler, {"changes": [{"section": "Pace", "text": value}]})["ok"]
            )
        self.assertEqual(
            [(v["by"], v["value"]) for v in self.plan()["decisions"] if v["topic"] == "Pace"],
            [("user", "Relaxed"), ("agent", "Faster")],
        )
        self.assertIn("Pace=Relaxed", self.turn())
        self.assertNotIn("Breezy", self.turn())
        for i in range(3):
            changes = [{"section": f"Scene {i}-{n}", "text": "x" * 240} for n in range(8)]
            self.assertTrue(self.call(stage_tools.plan_progress_handler, {"changes": changes})["ok"])
        text = self.turn()
        self.assertIn("Scene 2-7", text)
        self.assertIn("Pace=Relaxed", text)
        self.assertNotIn("Scene 0-0", text)
        self.assertIn("Scene 0-0", (self.root / "docs/game/GAME-BRIEF.md").read_text())
        self.assertLessEqual(text.count("x" * 240), 5)

    def test_the_brief_is_shown_as_a_card_and_only_the_user_approves_it(self):
        self.direction()
        self.assertEqual(self.review("level")["code"], "WRONG_STAGE")
        self.assertEqual(self.review("brief", brief={"title": "Night Shift"})["code"], "INVALID")
        self.assertEqual(self.review("brief", brief=BRIEF)["stage"], "brief")
        plan = self.plan()
        self.assertEqual(plan["shown"], "brief")
        self.assertEqual(plan["cards"]["brief"]["controls"][1], {"action": "Throw", "button": "A"})
        self.assertIsNotNone(self.blocked("chromatic_project_create"))
        self.assertTrue(self.approve("brief")["ok"])
        self.assertIsNone(self.blocked("chromatic_project_create"))
        self.assertEqual(self.approve("brief")["code"], "STALE")
        self.assertIn("Create the project", self.turn())
        self.assertIn("Work in any order", self.turn())

    def test_the_session_follows_the_conversation_into_its_game(self):
        self.direction()
        self.review("brief", brief=BRIEF)
        self.approve("brief")
        self.create_project()
        self.assertEqual(self.registry.pending(PROFILE), [])
        self.assertEqual(self.registry.get(self.game)["stages"]["approved"], ["brief"])
        details = self.build({"action": "plan", "game": self.game})["plan"]
        self.assertEqual(details["cards"]["brief"]["title"], "Night Shift")

    def test_no_invisible_review_can_hold_up_project_creation(self):
        self.direction()
        self.review("brief", brief=BRIEF)
        self.approve("brief")
        for stage in ("art", "level", "sound"):
            self.assertEqual(self.review(stage)["code"], "INVALID")
            self.assertIsNone(self.plan()["shown"])
        self.assertTrue(self.review("proposal", topic="Delivery", summary="Start by the post office.")["ok"])
        self.assertTrue(self.approve("proposal")["ok"])
        self.assertIsNone(self.blocked("chromatic_project_create"))

    def test_a_picked_stage_shows_pictures_and_keeps_the_users_pick(self):
        self.to_style()
        outside = self.home.base / "elsewhere.png"
        outside.write_bytes(PNG)
        two = self.options("Neon", "Sodium")
        for bad in (str(outside), "docs/none.png"):
            refused = self.review("style", options=[*two, {"name": "Dusk", "image": bad}])
            self.assertEqual(refused["code"], "INVALID", bad)
        self.assertEqual(self.review("style", options=[])["code"], "INVALID")
        self.assertTrue(self.review("style", options=self.options("Neon", "Sodium", "Dusk"))["ok"])
        shown = self.plan()["cards"]["style"]["options"]
        self.assertTrue(shown[0]["image"].startswith("data:image/png;base64,"))
        self.assertEqual(self.approve("style")["code"], "NO_PICK")
        self.assertTrue(self.approve("style", pick=1)["ok"])
        self.assertEqual(self.plan()["picked"], {"style": 1})
        context = self.turn()
        self.assertIn('style=Sodium (option 2)', context)
        self.assertNotIn("Neon", context)
        self.assertNotIn("data:image", context)
        saved = self.plan()["cards"]["style"]["options"]
        self.assertEqual([row["image"] for row in saved], [None, shown[1]["image"], None])
        self.assertTrue(self.review("style", options=self.options("Rose"))["ok"])
        self.assertEqual(self.plan()["committed"]["options"], saved)
        self.assertEqual(self.plan()["cards"]["style"]["options"][0]["name"], "Rose")
        self.withdraw()
        self.assertEqual(self.plan()["cards"]["style"]["options"], saved)

    def test_a_picture_saved_from_a_tool_result_is_an_option(self):
        self.to_style()
        frames = hermes_host.data_dir() / "frames"
        (frames / "ab").mkdir(parents=True)
        options = []
        for index, name in enumerate(("Neon", "Sodium", "Dusk")):
            (frames / "ab" / f"{name}.png").write_bytes(png(index + 1))
            options.append({"name": name, "image": f"MEDIA:{frames / 'ab' / name}.png"})
        (frames / "ab" / "Big.png").write_bytes(png(1, scale=2))
        same = [*options[:2], {"name": "Big", "image": str(frames / "ab" / "Big.png")}]
        self.assertEqual(self.review("style", options=same)["code"], "INVALID")
        self.assertFalse((self.root / ".hermretro" / "plan").exists())
        self.assertTrue(self.review("style", options=options)["ok"])
        shutil.rmtree(frames)
        self.assertTrue(self.plan()["cards"]["style"]["options"][0]["image"])
        self.assertTrue(self.approve("style", pick=2)["ok"])
        self.assertEqual(self.plan()["picked"], {"style": 2})

    def test_a_review_shows_the_pictures_as_they_were_when_shown(self):
        self.to_style()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        before = self.plan()["cards"]["style"]["options"][0]["image"]
        self.picture("Neon.png", png(99))
        self.assertTrue(before)
        self.assertEqual(self.plan()["cards"]["style"]["options"][0]["image"], before)

    def test_a_planted_snapshot_is_neither_trusted_nor_followed(self):
        self.to_style()
        secret = self.home.base / "secret.png"
        secret.write_bytes(png(50))
        folder = self.root / ".hermretro" / "plan"
        folder.mkdir(parents=True)
        (folder / f"{hashlib.sha256(png(shade('Neon'))).hexdigest()}.png").symlink_to(secret)
        self.assertTrue(self.review("style", options=self.options("Neon", "Sodium", "Dusk"))["ok"])
        shown = self.plan()["cards"]["style"]["options"][0]["image"]
        self.assertEqual(base64.b64decode(shown.split(",")[1]), png(shade("Neon")))
        self.assertEqual(secret.read_bytes(), png(50))

    def test_saved_preferences_survive_replacing_the_brief(self):
        self.review("brief", brief=BRIEF)
        save = {"action": "preferences", "stored": CHAT, "review": self.plan()["review"], "skip": ["style"]}
        self.assertEqual(self.build({**save, "skip": ["brief"]})["code"], "INVALID")
        self.assertTrue(self.build(save)["ok"])
        self.assertEqual(self.build(save)["code"], "STALE")
        self.assertEqual(self.plan()["shown"], "brief")
        self.assertEqual(self.plan()["approved"], [])
        self.withdraw()
        self.review("brief", brief={**BRIEF, "title": "Night Run"})
        self.assertEqual(self.plan()["delegated"], ["style"])
        self.approve("brief")
        self.assertIn("Decide without reviews for style", self.turn())

    def test_older_sessions_can_approve_art_without_sound_controls(self):
        self.to_style()
        self.review("style", options=self.options("A", "B", "C"))
        self.approve("style", pick=0)
        with self.registry.locked():
            data = self.registry.load()
            del data["games"][self.game]["stages"]["guided"]
            self.registry.save(data)
        self.assertFalse(self.plan()["soundCapture"])
        self.assertNotIn("capture of each music track", self.turn())
        self.assertTrue(self.review("art", music=[{"name": "Tune", "notes": "C4:1"}])["ok"])
        self.assertNotIn("sounds", self.plan()["cards"]["art"])
        self.assertTrue(self.approve("art")["ok"])
        self.assertIn("Stage: title", self.turn())

    def test_an_early_session_keeps_its_choices_on_the_first_edit_after_delivery(self):
        self.to_style()
        with self.registry.locked():
            data = self.registry.load()
            stages = data["games"][self.game]["stages"]
            for key in ("guided", "decisions", "history"):
                stages.pop(key, None)
            self.registry.save(data)
        self.assertTrue(self.review("style", options=self.options("Day", "Dusk", "Night"))["ok"])
        self.assertTrue(self.approve("style", pick=1, rest=True)["ok"])
        self.registry.present(str(self.root))
        self.assertTrue(self.plan()["delivered"])
        self.assertIn("style=Dusk (option 2)", self.turn())
        self.assertFalse(self.plan()["delivered"])
        self.assertTrue(self.plan()["continuous"])
        self.assertTrue(self.review("proposal", topic="Lighting", summary="Keep the sunset.")["ok"])
        self.assertTrue(self.approve("proposal")["ok"])
        self.assertIn("Dusk", (self.root / "docs/game/GAME-BRIEF.md").read_text())
        self.assertEqual([d["kind"] for d in self.plan()["decisions"]], ["brief", "style", "proposal"])

    def test_saved_note_alternatives_keep_one_choice_across_a_gateway_update(self):
        self.to_style()
        self.review("style", options=self.options("A", "B", "C"))
        self.approve("style", pick=0)
        self.assertTrue(self.plan()["soundCapture"])
        self.assertTrue(self.review("art")["ok"])
        with self.registry.locked():
            data = self.registry.load()
            stages = data["games"][self.game]["stages"]
            # Before continuous reviews, the waiting card lived beside approved cards.
            card = stages["cards"]["art"] = stages.pop("offer")
            card["sounds"] = {"music": [{"name": "A", "notes": "C4:1"}, {"name": "B", "notes": "D4:1"}]}
            self.registry.save(data)
        for bad in ([0, 1], "auto"):
            self.assertEqual(self.approve("art", audio={"music": bad})["code"], "NO_PICK")
        self.assertTrue(self.approve("art", audio={"music": 1})["ok"])
        self.assertEqual(self.plan()["audio"], {"music": 1})
        self.assertIn("D4:1", self.turn())

    def test_a_cover_the_library_would_refuse_is_not_reviewed(self):
        self.to_style()
        for stage in ("style", "art", "level"):
            self.review(stage, options=self.options("A", "B", "C"))
            self.approve(stage, pick=0)
        self.review("levels", options=[])
        folder = self.root / ".hermretro" / "plan"
        before = set(folder.iterdir())
        pictures = {"title": self.options("D", "E", "F"), "cover": self.options("A", "B", "C")}
        self.assertEqual(self.review("presentation", **pictures)["code"], "INVALID")
        with mock.patch("backend.game.game_cover.check_cover", return_value={"ok": True}):
            self.assertEqual(self.review("presentation", **pictures, plan=[{}])["code"], "INVALID")
        self.assertEqual(set(folder.iterdir()), before)
        self.assertIsNone(self.plan()["shown"])

    def test_a_click_on_a_replaced_review_approves_nothing(self):
        self.review("brief", brief=BRIEF)
        first = self.plan()["review"]
        self.withdraw()
        self.assertIsNone(self.plan()["shown"])
        self.assertEqual(self.approve("brief", review=first)["code"], "STALE")
        self.review("brief", brief={**BRIEF, "title": "Night Run"})
        self.assertEqual(self.approve("brief", review=first)["code"], "STALE")
        self.assertTrue(self.approve("brief")["ok"])

    def test_a_game_with_one_level_reviews_no_other_levels(self):
        self.to_style()
        self.sample()
        for stage in ("style", "art", "level"):
            with mock.patch("backend.game.game_cover.check_cover", return_value={"ok": True}):
                self.review(stage, options=self.options("A", "B", "C"))
            self.approve(stage, pick=0)
        for arguments in ({}, {"options": False}, {"options": ""}, {"options": {}}, {"options": None}):
            refused = self.review("levels", **arguments)
            self.assertEqual(refused["code"], "INVALID")
            self.assertIn("options: []", refused["error"])
            self.assertNotIn("levels", self.plan()["approved"])
        self.assertIn("context", self.retry("review", "decision", self.plan()["review"]))
        self.assertFalse(self.review("levels", options=[])["ok"])
        self.assertNotIn("levels", self.plan()["approved"])
        self.turn()
        result = self.review("levels", options=[])
        self.assertIsNone(result["stage"])
        self.assertIn("Continue", result["nextStep"])
        self.assertIsNone(self.plan()["shown"])
        self.assertNotIn("Stage:", self.turn())
        self.assertIsNone(self.blocked("chromatic_build_report"))
        with mock.patch("backend.game.game_cover.check_cover", return_value={"ok": True}):
            titles = self.options("A", "B", "C")
            titles[1]["name"] = "A"
            result = self.review("presentation", title=titles, cover=self.options("D", "E", "F"))
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.approve("presentation", pick={"title": 1})["code"], "NO_PICK")
        self.assertTrue(self.approve("presentation", pick={"title": 1, "cover": 2})["ok"])
        restored = self.turn()
        self.assertIn('title=A (option 2)', restored)
        self.assertIn('cover=F (option 3)', restored)
        self.assertTrue(self.plan()["building"])
        title = next(i for i, row in enumerate(self.plan()["decisions"]) if row["kind"] == "title")
        self.assertTrue(
            self.build(
                {
                    "action": "revisit",
                    "stored": CHAT,
                    "stage": "title",
                    "decision": title,
                    "review": self.plan()["review"],
                }
            )["ok"]
        )
        self.assertTrue(self.approve("title", pick=2)["ok"])
        self.assertEqual(self.plan()["picked"]["presentation"], {"cover": 2})
        self.assertIn("title=C (option 3)", self.turn())
        self.assertNotIn("title=A", self.turn())
        self.assertIn("cover=F (option 3)", self.turn())

    def to_level(self):
        self.direction()
        self.review("brief", brief=BRIEF)
        self.approve("brief", skip=["style", "art"])
        self.create_project()
        self.sample()
        self.turn()

    def waits(self, *tools):
        for tool in tools:
            self.assertIn("has not answered", self.blocked(tool), tool)

    def test_a_waiting_brief_or_question_holds_every_way_of_changing_the_game(self):
        self.direction()
        tools = (
            "chromatic_settings_update",
            "chromatic_project_resource",
            "chromatic_game_info",
            "chromatic_rom_build",
            "write_file",
            "terminal",
        )
        self.review("brief", brief=BRIEF)
        self.waits(*tools)
        self.approve("brief")
        self.create_project()
        self.turn()
        self.ask("Which hill?")
        self.waits(*tools)
        self.assertIsNone(self.blocked("chromatic_emulator_observe"))
        self.turn()
        self.waits(*tools)
        self.assertTrue(self.answer("High hill")["ok"])
        self.assertIsNone(self.blocked("write_file"))

    def test_safe_work_continues_while_a_card_waits_and_cannot_replace_it(self):
        self.to_style()
        answer = self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        self.assertIn("independent", answer["nextStep"])
        self.assertNotIn("Stage:", answer["nextStep"])
        for tool in ("chromatic_scene_apply", "chromatic_rom_build", "write_file"):
            self.assertIsNone(self.blocked(tool), tool)
        self.waits("chromatic_present_game", "chromatic_build_report", "chromatic_project_create")
        shown = self.plan()
        self.assertEqual(self.review("art")["code"], "WAITING")
        self.assertEqual(self.review("style", options=self.options("Red", "Blue", "Green"))["code"], "WAITING")
        self.assertEqual(self.ask("Which hill?")["code"], "WAITING")
        self.assertEqual(self.plan(), shown)
        self.assertTrue(self.approve("style", pick=0)["ok"])
        self.assertTrue(self.review("art")["ok"])

    def test_open_questions_cannot_be_replaced(self):
        self.ask("Which hill?")
        asked = self.plan()
        self.assertEqual(self.ask("Which pond?")["code"], "WAITING")
        self.assertEqual(self.review("brief", brief=BRIEF)["code"], "WAITING")
        self.assertEqual(self.plan(), asked)
        self.turn()
        self.assertTrue(self.answer(None)["ok"])
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])

    def test_approved_style_can_be_opened_again_without_losing_art(self):
        self.to_style()
        self.sample()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        self.approve("style", pick=0)
        self.review("art")
        self.approve("art")
        self.review("level", levelName="Home Pond")
        again = self.build({"action": "revisit", "stored": CHAT, "stage": "style", "review": self.plan()["review"]})
        self.assertTrue(again["ok"], again)
        self.assertEqual((self.plan()["shown"], self.plan()["approved"]), ("style", ["brief", "style", "art"]))

    def test_the_first_level_stays_as_the_user_plays_it(self):
        self.to_level()
        self.review("level", levelName="Home Pond")
        self.waits("chromatic_rom_build", "chromatic_scene_apply", "chromatic_asset_import", "chromatic_present_game")
        for tool in ("write_file", "patch", "chromatic_project_script"):
            self.assertIsNone(self.blocked(tool), tool)

    def test_a_message_sent_while_the_agent_works_withdraws_the_card(self):
        self.to_style()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        withdraw = {"action": "withdraw", "stored": CHAT, "review": self.plan()["review"]}
        self.assertEqual(self.build({**withdraw, "review": 0})["code"], "STALE")
        self.assertEqual(self.build({**withdraw, "game": self.game, "stored": "other"})["code"], "STALE")
        self.assertTrue(self.build(withdraw)["ok"])
        self.assertIsNone(self.plan()["shown"])
        self.assertEqual(self.plan()["approved"], ["brief"])
        self.assertTrue(self.review("style", options=self.options("Red", "Blue", "Green"))["ok"])

    def test_presentation_can_be_followed_by_more_decisions(self):
        self.to_level()
        self.review("level")
        self.approve("level")
        self.review("levels", options=[])
        with mock.patch("backend.game.game_cover.check_cover", return_value={"ok": True}):
            answer = self.review("presentation", title=self.options("A", "B", "C"), cover=self.options("D", "E", "F"))
        self.assertIn("Wait for the user", answer["nextStep"])
        self.assertTrue(self.approve("presentation", pick={"title": 0, "cover": 1})["ok"])
        self.assertTrue(self.review("proposal", topic="Pacing", summary="Pause after each delivery.")["ok"])

    def test_the_approved_brief_is_kept_with_the_game(self):
        self.to_style()
        path = self.root / "docs/game/GAME-BRIEF.md"
        self.assertFalse(path.exists())
        sheet = [{"section": "Play", "text": "No lives", "by": "agent"}]
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"), plan=sheet)
        self.assertIn("# Night Shift", path.read_text())
        self.assertIn("- A: Throw", path.read_text())
        self.assertIn("- Play: No lives", path.read_text())
        self.approve("style", pick=1)
        self.assertIn("- style, Sodium", path.read_text())
        path.write_text("My own brief")
        self.review("art")
        self.approve("art")
        self.assertEqual(path.read_text(), "My own brief")

    def test_a_brief_approved_with_everything_delegated_joins_the_new_project(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief", rest=True)
        self.create_project()
        path = self.root / "docs/game/GAME-BRIEF.md"
        workflow_hooks.keep_brief(tool_name="chromatic_rom_build", conversation_id=CHAT, session_id=CHAT)
        self.assertFalse(path.exists())
        workflow_hooks.keep_brief(tool_name="chromatic_project_create", conversation_id=CHAT, session_id=CHAT)
        self.assertIn("# Night Shift", path.read_text())
        self.assertTrue(self.plan()["finish"])
        self.assertEqual(self.plan()["delegated"], [])

    def test_the_brief_names_the_sounds_the_user_kept(self):
        sounds = {"music": [{"name": "Dawn"}, {"name": "Dusk"}], "effects": [{"name": "Hop"}, {"name": "Dive"}]}
        plan = {"approved": ["art", "level"], "cards": {"level": {"tuning": [], "sounds": sounds}}, "picked": {}}
        for audio, expected in (
            ({"music": [1], "effects": [0, 1]}, ["music, Dusk", "effects, Hop, Dive"]),
            ({"music": "off", "effects": "auto"}, ["music, off", "effects, choose and implement for the user"]),
            ({"music": 0}, ["music, Dawn"]),
        ):
            saved = plan_stages.state({"stages": {**plan, "guided": True, "audio": audio}})
            lines = plan_documents._decisions(saved, "user") + plan_documents._decisions(saved, "agent")
            for line in expected:
                self.assertIn(line, lines)

    def test_sounds_an_older_session_approved_with_its_art_stand_until_the_level_is_approved(self):
        self.to_style()
        self.review("style", options=self.options("A", "B", "C"))
        self.approve("style", pick=0)
        self.review("art")
        sounds = {"art": {"effects": [{"name": "Old hop"}]}, "level": {"effects": [{"name": "Hop"}, {"name": "Dive"}]}}

        def saved(approved, shown, audio):
            with self.registry.locked():
                data = self.registry.load()
                stages = data["games"][self.game]["stages"]
                stages.pop("decisions", None)
                stages.pop("offer", None)
                stages["cards"].update({stage: {"sounds": found} for stage, found in sounds.items()})
                stages.update(approved=["brief", "style", *approved], shown=shown, held=True, audio=audio)
                self.registry.save(data)
            return self.plan()

        plan = saved(["art"], "level", {"effects": [0]})
        self.assertIn("effects, Old hop", plan_documents._decisions(plan, "user"))
        self.assertIn("Old hop", self.turn())
        plan = saved(["art", "level"], "levels", {"effects": [0, 1]})
        self.assertIn("effects, Hop, Dive", plan_documents._decisions(plan, "user"))
        self.assertNotIn("Old hop", self.turn())

    def test_a_linked_documents_folder_is_left_alone(self):
        self.to_style()
        outside = self.home.base / "outside"
        outside.mkdir()
        (self.root / "docs").mkdir(exist_ok=True)
        (self.root / "docs/game").symlink_to(outside)
        self.assertTrue(self.review("style", options=self.options("Neon", "Sodium", "Dusk"))["ok"])
        self.assertEqual(list(outside.iterdir()), [])

    def test_every_engine_tool_that_writes_the_game_waits(self):
        runs_or_shows = {
            "project_select", "web_build", "web_preview", "web_preview_close", "device_capture", "rom_build", "c_check",
            "toolchain_prepare", "sprite_preview", "sprite_contact_sheet", "graphics_preview_scene",
            "dialogue_preview", "setup", "flash", "play",
        }  # fmt: skip
        writers = {
            tool["name"]
            for tool in contracts.pinned_tools()
            if not (tool.get("annotations") or {}).get("readOnlyHint")
            and tool["name"] not in runs_or_shows
            and not tool["name"].startswith("emulator_")
        }
        self.assertEqual({name for name in writers if f"chromatic_{name}" not in plan_stages.WAITS_FOR}, set())

    def test_another_profile_neither_reads_nor_approves_the_session(self):
        self.to_style()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        review = self.plan()["review"]
        with mock.patch.object(hermes_host, "profile_identity", lambda: "/profiles/other"):
            self.assertIsNone(self.build({"action": "plan", "game": self.game})["plan"])
            stolen = self.build({"action": "approve", "game": self.game, "stage": "style", "review": review, "pick": 0})
            self.assertEqual(stolen["code"], "NO_PLAN")
            self.registry.unbind(self.game, CHAT, PROFILE)
            refused = self.build({"action": "bind", "game": self.game, "stored": "st-other"})
            self.assertEqual(refused["code"], "INVALID_MODE")
            self.assertIsNone(self.build({"action": "plan", "game": self.game})["plan"])
            self.assertIsNone(self.build({"action": "plan", "stored": "st-other"})["plan"])
            taken = {"action": "approve", "stored": "st-other", "stage": "style", "review": review, "pick": 0}
            self.assertEqual(self.build(taken)["code"], "NO_PLAN")
            asked = stage_tools.plan_ask_handler({"questions": ["Why?"]}, session_id="st-other")
            self.assertEqual(json.loads(asked)["code"], "NO_PLAN")
            self.assertIsNone(workflow_hooks.guard_plan_stage(tool_name="write_file", session_id="st-other"))
            contributions_hooks.build_context(session_id="st-other")
            shelf = library_rpcs.rpc_games(mock.Mock())({})
            self.assertIsNone(next(game for game in shelf["games"] if game["id"] == self.game)["stages"])
        kept = self.registry.get(self.game)["stages"]
        self.assertEqual((kept["approved"], kept["shown"]), (["brief"], "style"))

    def test_a_brief_names_its_controls(self):
        bare = {key: value for key, value in BRIEF.items() if key != "controls"}
        self.assertEqual(self.review("brief", brief=bare)["code"], "INVALID")

    def test_a_guided_chat_from_before_sessions_keeps_the_list_guidance(self):
        with self.registry.locked():
            data = self.registry.load()
            del data["pending"][CHAT]["stages"]
            self.registry.save(data)
        self.assertNotIn("chromatic_plan_ask", self.turn())

    def test_one_request_can_delegate_the_rest_and_list_its_tasks(self):
        tasks = [{"name": "The docks", "state": "now"}, {"name": "Music", "state": "next"}]
        self.assertEqual(self.call(stage_tools.plan_progress_handler, {"tasks": tasks})["code"], "NOT_BUILDING")
        self.review("brief", brief=BRIEF)
        self.assertIsNotNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.approve("brief", rest=True)["ok"])
        self.assertTrue(self.plan()["building"])
        self.assertIn("Finish this request without further reviews", self.turn())
        self.assertEqual(self.ask("Which level?")["code"], "DELEGATED")
        self.assertEqual(self.review("level")["code"], "DELEGATED")
        self.assertTrue(
            self.build({"action": "preferences", "stored": CHAT, "review": self.plan()["review"], "skip": ["level"]})[
                "ok"
            ]
        )
        self.assertFalse(self.plan()["finish"])
        self.assertEqual(self.review("level")["code"], "DELEGATED")
        self.direction()
        self.create_project()
        self.assertTrue(self.review("art")["ok"])
        self.withdraw()
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.call(stage_tools.plan_progress_handler, {"tasks": tasks})["ok"])
        self.assertEqual(self.plan()["tasks"], tasks)

    def test_the_session_survives_the_message_after_the_game_is_presented(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief", rest=True)
        self.create_project()
        self.turn()
        self.assertIsNotNone(self.registry.get(self.game)["stages"])
        self.assertIsNotNone(self.build({"action": "plan", "game": self.game})["plan"])
        self.registry.present(str(self.root))
        self.assertTrue(self.plan()["delivered"])
        context = self.turn()
        self.assertIn("Mode: Guided", context)
        self.assertIn("Change only what was requested", context)
        self.assertFalse(self.plan()["delivered"])
        self.assertFalse(self.plan()["finish"])
        self.assertTrue(self.ask("Which part of the race feels slow?")["ok"])

    def test_verified_preview_keeps_guided_building_until_normal_delivery(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief", rest=True)
        self.create_project()
        record_build(self.root)
        shown = self.call(library_tools.present_game_handler, {"unfinished": "Show me the game now."})
        self.assertTrue(shown["ok"], shown)
        self.assertTrue(shown["studio"]["preview"])
        self.assertEqual(shown["unfinished"]["request"], "Show me the game now.")
        self.assertFalse(self.plan()["delivered"])
        self.assertIn("Finish this request without further reviews", self.turn())
        self.assertTrue(self.registry.get(self.game)["presented"]["preview"])

        delivered = self.call(library_tools.present_game_handler, {})
        self.assertTrue(delivered["ok"], delivered)
        self.assertTrue(self.plan()["delivered"])
        self.assertNotIn("preview", self.registry.get(self.game)["presented"])
        preview, final = self.registry.presentations()
        self.assertTrue(preview["preview"])
        self.assertNotIn("preview", final)
        self.turn()
        self.assertTrue(self.plan()["continuous"])
        self.assertFalse(self.plan()["delivered"])

    def test_preview_cannot_change_which_approval_cycle_received_a_delivery(self):
        self.to_style()
        self.registry.present(str(self.root))
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        revisit = {"action": "revisit", "stored": CHAT, "stage": "brief", "review": self.plan()["review"]}
        self.assertTrue(self.build(revisit)["ok"])
        self.assertTrue(self.approve("brief", rest=True)["ok"])
        self.registry.present(str(self.root), preview=True)
        self.assertFalse(self.plan()["delivered"])

        self.registry.present(str(self.root))
        self.registry.present(str(self.root), preview=True)
        self.assertTrue(self.plan()["delivered"])
        self.turn()
        self.assertTrue(self.plan()["continuous"])
        self.assertFalse(self.plan()["delivered"])

    def test_a_look_at_an_unfinished_build_keeps_the_session(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief", rest=True)
        self.create_project()
        self.registry.present(str(self.root), unfinished={"why": "asked"})
        self.assertIn("Finish this request without further reviews", self.turn())
        self.assertTrue(self.build({"action": "plan", "game": self.game})["plan"]["building"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def recordings(self):
        (self.root / "build/game.gbc").write_bytes(make_rom())

        def render(rom, takes):
            return b"".join(
                bytes([0, 0, t["start"] + 1, 12]) * (t["samples"] // 2) + b"\0\0" * (t["samples"] % 2) for t in takes
            )

        return self.enterContext(mock.patch.object(plan_audio, "_render", side_effect=render))

    def cue(self, name="Hop", scene="Pond", start=0):
        return {
            "name": name,
            "scene": scene,
            "solo": {"frames": 15, "start": start},
            "inGame": {"frames": 15, "start": start + 1},
        }

    def test_standalone_audio_is_frozen_and_survives_unrelated_playtests(self):
        self.to_style()
        self.sample()
        self.recordings()
        self.assertEqual(self.review("sound")["code"], "INVALID")
        self.assertTrue(self.review("sound", music=[self.cue("Dawn")], effects=[self.cue("Hop")])["ok"])
        self.waits("chromatic_rom_build", "chromatic_asset_import", "chromatic_present_game", "chromatic_build_report")
        self.assertTrue(self.approve("sound", audio={"music": "off", "effects": [0]})["ok"])
        self.assertTrue(self.review("level", levelName="Market")["ok"])
        self.assertTrue(self.approve("level")["ok"])
        self.assertIn("effects=Hop", self.turn())
        self.assertIn("music=off", self.turn())
        self.assertTrue(self.review("sound", effects=[self.cue("Splash")])["ok"])
        self.assertTrue(self.approve("sound", audio={"effects": [0]})["ok"])
        self.assertIn("music=off", self.turn())
        self.assertIn("effects=Splash", self.turn())
        self.assertNotIn("effects=Hop", self.turn())
        self.assertNotIn("peaks", self.turn())
        self.assertEqual(self.plan()["audio"], {"music": "off", "effects": [0]})

    def test_guided_decisions(self):
        ice = {"name": "Ice", "palette": ["#abcdef"], "note": "Pale blue", "example": "147,abcdef"}
        self.assertTrue(
            self.ask("Palette?", bases=["ink:.0./010/000"], choices=[[ice, "Flame|Warm red|920,fb3"]])["ok"]
        )
        self.assertEqual(self.plan()["choices"][0][0]["name"], "Ice")
        self.assertTrue(self.answer(0)["ok"])
        self.turn()
        self.review("brief", brief=BRIEF)
        self.assertTrue(self.approve("brief", skip=["style", "art", "levels"])["ok"])
        self.create_project()
        self.assertIn("Palette?=Ice", self.turn())
        self.sample()
        self.assertEqual(self.review("level", music=[{"name": "A", "notes": "oops"}])["code"], "INVALID")
        self.recordings()
        self.assertTrue(self.review("level", music=[self.cue()])["ok"])
        self.assertTrue(self.approve("level", audio={"music": "off"})["ok"])
        self.assertIn("music=off", self.turn())
        with mock.patch("backend.game.game_cover.check_cover", return_value={"ok": True}):
            self.review("presentation", title=self.options("A", "B", "C"), cover=self.options("D", "E", "F"))
        params = {"action": "revisit", "game": self.game, "stage": "brief", "review": self.plan()["review"]}
        self.assertEqual(self.build(params)["code"], "STALE")
        self.assertTrue(self.build({**params, "stored": CHAT})["ok"])
        self.assertEqual(self.plan()["shown"], "brief")
        self.assertEqual(self.plan()["delegated"], ["style", "art", "levels"])
        self.assertEqual(self.plan()["audio"], {"music": "off"})
        self.assertEqual(self.build({**params, "stored": CHAT})["code"], "STALE")

    def test_questions_validate_choices_and_change_revision_even_when_the_count_matches(self):
        self.assertEqual(self.ask("Which?", choices=[[{"name": "Sky", "palette": ["red"]}]])["code"], "INVALID")
        self.assertTrue(self.ask("Which?")["ok"])
        first = self.plan()["review"]
        self.withdraw()
        self.assertTrue(self.ask("When?")["ok"])
        self.assertGreater(self.plan()["review"], first)

    def test_delegation_retains_the_work_and_sound_decisions_for_delivery(self):
        self.review("brief", brief={**BRIEF, "topics": ["Presentation"]})
        self.assertEqual(self.approve("brief", delegate=True)["code"], "INVALID")
        self.assertTrue(self.approve("brief", skip=["style", "art", "levels"])["ok"])
        self.create_project()
        self.sample()
        self.turn()
        self.recordings()
        self.review("level", effects=[self.cue()])
        self.assertTrue(self.approve("level", audio={"effects": 0})["ok"])
        context = self.turn()
        self.assertIn("Hop", context)
        self.assertNotIn("peaks", context)
        self.assertNotIn("Stage:", context)
        self.assertIn("Presentation", self.blocked("chromatic_build_report"))
        with mock.patch("backend.game.game_cover.check_cover", return_value={"ok": True}):
            self.review(
                "presentation",
                topic="Presentation",
                title=self.options("A", "B", "C"),
                cover=self.options("D", "E", "F"),
            )
        self.assertTrue(self.approve("presentation", delegate=True)["ok"])
        self.assertIn("agent presentation=Decide for me", self.turn())
        self.assertEqual(self.plan()["delegated"], ["style", "art", "levels"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_soundtrack_keeps_multiple_cues_and_playtest_questions_before_reporting(self):
        self.to_style()
        self.sample()
        self.review("style", options=self.options("Day", "Dusk", "Night"))
        self.approve("style", pick=1)
        self.turn()
        self.review("art")
        self.approve("art")
        self.turn()
        self.recordings()
        cues = [self.cue(f"Cue {i}", f"Event {i}", i * 2) for i in range(5)]
        level = {"levelName": "Home Pond", "music": cues[:2], "effects": cues}
        self.assertFalse(self.review("level", **level, playtest=[""])["ok"])
        self.assertTrue(self.review("level", **level, playtest=["Did the hop work?"])["ok"])
        self.assertEqual(self.plan()["cards"]["level"]["playtest"], ["Did the hop work?"])
        for bad in [[], [1, 1], [True], [0, 5]]:
            self.assertFalse(self.approve("level", audio={"music": "off", "effects": bad})["ok"])
            self.assertEqual(self.plan()["audio"], {})
        self.assertTrue(self.approve("level", audio={"effects": [4, 0]})["ok"])
        self.assertEqual(self.plan()["audio"], {"music": [0, 1], "effects": [0, 4]})
        context = self.turn()
        self.assertIn("Event 4", context)
        self.assertNotIn("Event 3", context)
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.review("levels", options=self.options("Marsh"))
        params = {"action": "revisit", "stored": CHAT, "stage": "style", "review": self.plan()["review"]}
        self.assertTrue(self.build(params)["ok"])
        self.assertEqual(self.plan()["audio"], {"music": [0, 1], "effects": [0, 4]})
        self.assertIn("level", self.plan()["cards"])
        self.assertTrue(self.approve("style", pick=0)["ok"])
        self.assertIn("Event 4", self.turn())
        self.assertEqual(self.plan()["history"][-1]["value"], "Dusk (option 2)")

    def test_delegating_music_does_not_drop_the_effect_selection(self):
        self.to_level()
        self.recordings()
        cue = self.cue()
        self.review("level", music=[cue], effects=[cue])
        self.assertTrue(self.approve("level", audio={"music": "auto", "effects": [0]})["ok"])
        context = self.turn()
        self.assertIn("choose and implement for the user", context)
        self.assertIn("Hop", context)

    def test_sound_snapshots_are_bound_to_the_card_and_reused_only_for_matching_inputs_and_rom(self):
        self.to_level()
        render = self.recordings()
        cue = self.cue()
        self.assertTrue(self.review("level", effects=[cue])["ok"])
        params = dict(
            action="sound",
            game=self.game,
            stored=CHAT,
            review=self.plan()["review"],
            kind="effects",
            index=0,
            mode="solo",
        )
        solo = self.build(params)
        mixed = self.build({**params, "mode": "inGame"})
        self.assertTrue(solo["ok"] and mixed["ok"])
        self.assertNotEqual(solo["pcm"], mixed["pcm"])
        for bad in [{"stored": "other"}, {"review": 0}, {"index": True}, {"mode": "../file"}, {"offset": -1}]:
            self.assertFalse(self.build({**params, **bad})["ok"])
        self.withdraw()
        self.assertTrue(self.review("level", effects=[cue])["ok"])
        self.assertEqual(render.call_count, 1)
        self.assertEqual(self.build(params)["code"], "STALE")
        self.withdraw()
        cue["inGame"]["buttons"] = "-:2 Right+A:4"
        self.assertTrue(self.review("level", effects=[cue])["ok"])
        self.assertEqual(len(render.call_args.args[1]), 1)
        self.assertEqual(render.call_args.args[1][0]["input"], [([], 2), (["right", "A"], 4)])
        (self.root / "build/game.gbc").write_bytes(make_rom(fill=2))
        self.assertEqual(self.build({**params, "review": self.plan()["review"]}), solo)
        self.withdraw()
        self.assertTrue(self.review("level", effects=[cue])["ok"])
        self.assertEqual(len(render.call_args.args[1]), 2)
        clip = self.plan()["cards"]["level"]["sounds"]["effects"][0]["solo"]
        (self.root / ".hermretro/plan" / (clip["digest"] + ".pcm")).write_bytes(b"bad")
        self.assertFalse(self.build({**params, "review": self.plan()["review"]})["ok"])

    def test_an_effect_recorded_only_as_heard_in_play_is_enough_and_music_needs_its_own_take(self):
        self.to_level()
        render = self.recordings()
        cue = self.cue()
        del cue["solo"]
        self.assertEqual(self.review("level", music=[cue])["code"], "INVALID")
        render.assert_not_called()
        self.assertTrue(self.review("level", effects=[cue])["ok"])
        self.assertEqual(len(render.call_args.args[1]), 1)
        sound = self.plan()["cards"]["level"]["sounds"]["effects"][0]
        self.assertIn("inGame", sound)
        self.assertNotIn("solo", sound)

    def test_invalid_captures_leave_chat_open(self):
        self.to_level()
        cue = self.cue()
        self.assertFalse(self.review("level", effects=[cue])["ok"])
        render = self.recordings()
        for take in [
            None,
            {"frames": True},
            {"frames": 3601},
            {"frames": 1, "start": 1801},
            {"frames": 1, "buttons": "X:5"},
        ]:
            self.assertEqual(self.review("level", effects=[{**cue, "inGame": take}])["code"], "INVALID")
        render.assert_not_called()
        self.assertFalse(self.review("level", music=[cue], effects=[{**cue, "inGame": cue["solo"]}])["ok"])
        render.side_effect = lambda rom, takes: bytes(sum(2 * t["samples"] for t in takes))
        self.assertFalse(self.review("level", effects=[cue])["ok"])
        self.assertIsNone(self.plan()["shown"])

    def test_real_player_captures_each_route_from_power_on_and_serves_stereo_in_chunks(self):
        installed = os.environ.get("HERMRETRO_TEST_PLAYER_ROOT")
        if not installed:
            self.skipTest("Real player tests run with the prepared toolchain")
        self.enterContext(mock.patch.dict(os.environ, GB_STUDIO_SETUP_ROOT=installed))
        self.to_level()
        # Two pulse tones. Keep the second muted unless A is down.
        rom = bytearray(make_rom(kind=0, ram=0))
        rom[0x100:0x104] = bytes.fromhex("00 c3 50 01")
        program = bytes.fromhex(
            "3e80 e026 3e77 e024 3e11 e025 3e80 e011 3ef0 e012 3e00 e013 3e87 e014 "
            "3e80 e016 3ef0 e017 3e90 e018 3e86 e019 3e10 e000 "
            "f000 e601 3e11 2002 3e31 e025 18f2"
        )
        rom[0x150 : 0x150 + len(program)] = program
        rom[0x14E:0x150] = bytes(2)
        rom[0x14E:0x150] = (sum(rom) & 65535).to_bytes(2, "big")
        (self.root / "build/game.gbc").write_bytes(rom)
        take = {"start": 10, "frames": 260}
        cue = {**self.cue(), "solo": take, "inGame": {**take, "buttons": "A:300"}}
        answer = self.review("level", effects=[cue])
        self.assertTrue(answer["ok"], answer)

        def audio(mode):
            params = dict(action="sound", stored=CHAT, review=self.plan()["review"], kind="effects", index=0, mode=mode)
            first = base64.b64decode(self.build(params)["pcm"])
            self.assertEqual(len(first), plan_audio.CHUNK)
            return first + base64.b64decode(self.build({**params, "offset": len(first)})["pcm"])

        solo, mixed = audio("solo"), audio("inGame")
        self.assertEqual(len(solo), 2 * round(260 * 70224 * 48000 / 4194304))
        self.assertEqual(solo[::2], solo[1::2])
        self.assertNotEqual(solo, mixed)
        self.assertEqual(max(solo), max(mixed[::2]))
        self.assertEqual(max(solo) * 2, max(mixed[1::2]))
        self.assertEqual(plan_audio._render(bytes(rom), [plan_audio._take(take, "repeat")] * 2), solo * 2)
        self.assertGreater(len(set(solo)), 1)

    def retry(self, kind="questions", stage="brief", revision=0):
        return contributions_hooks.build_context(
            session_id=CHAT, user_message=f"Retry Guided {kind} ({stage}, revision {revision})."
        )

    def test_retry_without_a_bound_conversation_is_blocked(self):
        for session in ("detached", None):
            response = contributions_hooks.build_context(
                session_id=session, user_message="Retry Guided review (brief, revision 0)."
            )
            self.assertEqual(response["action"], "block")
        self.assertIsNone(contributions_hooks.build_context(session_id="detached", user_message="Hello"))

    def test_retry_is_limited_to_the_missing_question_and_cannot_answer_it(self):
        context = self.retry()["context"]
        self.assertIn("chromatic_plan_ask", context)
        self.assertIn("one unresolved question", context)
        self.assertNotIn("Create the project", context)
        self.assertIsNone(self.blocked("chromatic_plan_ask"))

        def wrapped(name):
            return workflow_hooks.guard_plan_stage(
                tool_name="tool_call", args={"calls": [{"name": name, "arguments": {}}]}, session_id=CHAT
            )

        self.assertIsNone(wrapped("chromatic_plan_ask"))
        for tool in (
            "chromatic_plan_review",
            "chromatic_rom_build",
            "write_file",
            "delegate_task",
            "chromatic_project_create",
        ):
            self.assertIsNotNone(self.blocked(tool))
            self.assertEqual(wrapped(tool)["action"], "block")
        self.assertTrue(self.ask("What powers the lantern?")["ok"])
        self.assertIsNotNone(self.blocked("chromatic_plan_ask"))
        card = self.plan()
        self.assertFalse(self.ask("Too late?")["ok"])
        self.assertEqual(self.retry()["action"], "block")
        self.assertEqual(self.retry(revision=1)["action"], "block")
        self.assertEqual(self.plan(), card)
        self.turn()
        self.assertIsNone(self.blocked("chromatic_plan_review"))
        self.assertEqual(self.retry()["action"], "block")

    def test_review_recovery_keeps_current_stage_and_prior_approvals(self):
        self.to_style()
        self.turn()
        rev = self.plan()["review"]
        self.assertEqual(self.retry("review", "level", rev)["action"], "block")
        self.assertIn("chromatic_plan_review", self.retry("review", "decision", rev)["context"])
        self.assertIsNotNone(self.blocked("chromatic_rom_build"))
        self.assertIsNone(self.blocked("chromatic_plan_review"))
        self.assertIsNotNone(self.blocked("chromatic_plan_ask"))
        self.assertTrue(self.review("style", options=self.options("A", "B", "C"))["ok"])
        self.assertEqual(self.plan()["approved"], ["brief"])
        self.assertEqual(self.plan()["shown"], "style")
        self.assertEqual(self.retry("review", "decision", rev)["action"], "block")
        self.assertTrue(self.approve("style", pick=0)["ok"])
        self.turn()
        self.assertIsNone(self.blocked("chromatic_rom_build"))

    def test_a_helper_conversation_never_plans(self):
        with mock.patch.object(hermes_host, "is_child", lambda _session: True):
            self.assertEqual(self.ask("Why?")["code"], "PARENT_ONLY")


if __name__ == "__main__":
    unittest.main()
