"""Every New Game starts a workflow session, Build it and Plan first alike, for GB Studio and C games: the brief is
reviewed and approved by the page alone, and the session follows its conversation into the game it makes."""

import json
import unittest
from unittest import mock

from backend.hermes import host as hermes_host
from backend.contributions import hooks as contributions_hooks
from backend.library.gateway import hooks as library_hooks
from backend.build.gateway import hooks as workflow_hooks
from backend.build.gateway import stage_tools
from backend.build.gateway import build_rpcs
from tests.backend.build.test_plan_stages import png, shade
from tests.support import isolated_home, make_c_game, make_project, record_build

PROFILE = "/profiles/studio"
OTHER = "/profiles/other"
BRIEF = {
    "title": "Night Shift",
    "summary": "A delivery race through a city at night.",
    "plays": ["Steer between lanes.", "Throw packages at lit doorways.", "Beat the clock."],
    "controls": [{"action": "Steer", "button": "D-pad"}, {"action": "Throw", "button": "A"}],
    "details": [{"name": "Downtown", "text": "8 packages in 60 s"}],
}
MODES = {"build": False, "plan": True}
ENGINES = ("gbstudio", "gbdk")
REVIEWS = ("brief", "style", "art", "title", "cover", "level", "levels")
AFTER_BRIEF = REVIEWS[1:]
WRITERS = ("write_file", "patch", "chromatic_scene_create", "chromatic_graphics_to_c", "chromatic_asset_import")
CREATORS = ("chromatic_project_create", "chromatic_project_create_blank")
HELD = "has not answered"


def context(engine):
    return mock.Mock(get_config=lambda key, default=None: engine == "gbdk" and key == "flag_custom_games")


class Workflow(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.profile = PROFILE
        self.enterContext(mock.patch.object(hermes_host, "profile_identity", lambda: self.profile))
        self.registry = hermes_host.registry()
        self.counter = 0
        self.engines = {}

    def matrix(self):
        return [(mode, engine) for mode in MODES for engine in ENGINES]

    def rpc(self, params, engine="gbstudio"):
        return build_rpcs.rpc_build(context(engine))(params)

    def start(self, mode="plan", engine="gbstudio"):
        self.counter += 1
        chat = f"st-{mode}-{engine}-{self.counter}"
        started = self.rpc({"action": "start", "stored": chat, "plan": MODES[mode]}, engine)
        self.assertTrue(started["ok"], started)
        self.engines[chat] = engine
        return chat

    def call(self, handler, chat, args, session=None):
        return json.loads(handler(args, conversation_id=chat, session_id=session or chat))

    def review(self, chat, stage, session=None, **more):
        return self.call(stage_tools.plan_review_handler, chat, {"stage": stage, **more}, session)

    def ask(self, chat, *questions):
        return self.call(stage_tools.plan_ask_handler, chat, {"questions": list(questions)})

    def plan(self, chat=None, game=None):
        answer = self.rpc({"action": "plan", "game": game} if game else {"action": "plan", "stored": chat})
        self.assertTrue(answer["ok"], answer)
        return answer["plan"]

    def approve(self, chat=None, stage="brief", game=None, **more):
        if "review" not in more:
            more["review"] = (self.plan(chat, game) or {}).get("review")
        where = {"game": game} if game else {"stored": chat}
        return self.rpc({"action": "approve", **where, "stage": stage, **more})

    def blocked(self, chat, tool, session=None):
        answer = workflow_hooks.guard_plan_stage(tool_name=tool, conversation_id=chat, session_id=session or chat)
        return answer["message"] if answer else None

    def turn(self, chat, first=False):
        return (contributions_hooks.build_context(session_id=chat, is_first_turn=first) or {}).get("context") or ""

    def record(self, chat):
        kind, bound = self.registry.binding_for(self.profile, [chat])
        bound = bound or {}
        return kind, bound.get("workflow") or bound.get("stages") or {}

    def create(self, chat, name="Night Shift", engine=None):
        self.counter += 1
        made = make_c_game if (engine or self.engines.get(chat)) == "gbdk" else make_project
        root = made(self.home.base, f"{name} {self.counter}")
        game = self.registry.observe(
            "project_create",
            {"select": True},
            {"projectRoot": str(root)},
            False,
            lane_root=None,
            conversation_id=chat,
            profile=self.profile,
        )["id"]
        return game, root

    def options(self, root, *names):
        listed = []
        for name in names:
            path = root / "docs" / f"{name}.png"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(png(shade(name)))
            listed.append({"name": name, "image": f"docs/{name}.png"})
        return listed

    def show_style(self, chat, root):
        options = self.options(root, "Neon", "Sodium", "Dusk")
        record_build(root)
        shown = self.review(chat, "style", options=options)
        self.assertTrue(shown.get("ok"), shown)
        return shown

    def shown_brief(self, chat, brief=BRIEF):
        shown = self.review(chat, "brief", brief=brief)
        self.assertTrue(shown.get("ok"), shown)
        return self.plan(chat)["review"]

    def brief_approved(self, mode="plan", engine="gbstudio", **more):
        chat = self.start(mode, engine)
        self.shown_brief(chat)
        approved = self.approve(chat, "brief", **more)
        self.assertTrue(approved["ok"], approved)
        return chat


class Start(Workflow):
    def test_first_turn_and_recovered_brief_give_the_same_assignment(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                first = self.turn(chat, first=True)
                task = self.call(stage_tools.work_status_handler, chat, {})["nextStep"]
                self.assertIn(task, first)
                self.assertEqual("chromatic_plan_ask" in first, mode == "plan")
                self.assertEqual("Decide open details" in first, mode == "build")

    def test_every_new_game_starts_a_version_1_session_at_the_brief(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                self.assertEqual(self.record(chat)[0], "pending")
                self.assertEqual(self.record(chat)[1].get("version"), 1)
                plan = self.plan(chat)
                self.assertEqual((plan["mode"], plan["engine"], plan["version"]), (mode, engine, 1))
                self.assertEqual((plan["stage"], plan["revision"]), ("brief", 0))
                self.assertEqual((plan["approved"], plan["skipped"]), ([], []))
                self.assertIs(plan["building"], False)
                self.assertEqual(plan["all"], ["brief"] if mode == "build" else list(REVIEWS))
                self.assertEqual((plan["shown"], plan["review"], plan["questions"], plan["cards"]), (None, 0, [], {}))

    def test_the_new_game_list_shows_each_session(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                listed = next(item for item in self.registry.pending(PROFILE) if item["storedId"] == chat)
                self.assertEqual(listed["stages"]["approved"], [])
                self.assertEqual(listed["stages"]["mode"], mode)

    def test_starting_again_neither_resets_nor_changes_the_session(self):
        chat = self.brief_approved("plan", "gbstudio")
        again = self.rpc({"action": "start", "stored": chat, "plan": False}, engine="gbdk")
        self.assertTrue(again["ok"], again)
        plan = self.plan(chat)
        self.assertEqual((plan["mode"], plan["engine"]), ("plan", "gbstudio"))
        self.assertEqual((plan["approved"], plan["revision"]), (["brief"], 1))

    def test_a_start_without_a_conversation_starts_nothing(self):
        for stored in (None, "", 7, "x" * 300):
            with self.subTest(stored=stored):
                self.assertEqual(self.rpc({"action": "start", "stored": stored, "plan": True})["code"], "INVALID")
        self.assertEqual(self.registry.pending(PROFILE), [])

    def test_a_cancelled_new_game_has_no_session(self):
        chat = self.start("build")
        review = self.shown_brief(chat)
        self.assertTrue(self.rpc({"action": "cancel", "stored": chat})["cancelled"])
        self.assertIsNone(self.plan(chat))
        self.assertEqual(self.approve(chat, "brief", review=review)["code"], "NO_PLAN")
        self.assertIsNone(self.blocked(chat, "write_file"))


class Brief(Workflow):
    def test_each_play_becomes_a_numbered_requirement(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.brief_approved(mode, engine)
                plan = self.plan(chat)
                self.assertEqual(plan["requirements"], {f"R{n}": play for n, play in enumerate(BRIEF["plays"], 1)})
                self.assertEqual(plan["cards"]["brief"]["controls"], BRIEF["controls"])

    def test_a_revised_brief_keeps_each_requirements_number(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.brief_approved(mode, engine)
                self.turn(chat)
                steer, throw, clock = BRIEF["plays"]
                self.shown_brief(chat, {**BRIEF, "plays": [clock, "Dodge the night bus.", steer]})
                self.assertTrue(self.approve(chat, "brief")["ok"])
                plan = self.plan(chat)
                self.assertEqual(plan["requirements"], {"R3": clock, "R4": "Dodge the night bus.", "R1": steer})
                self.assertNotIn(throw, plan["requirements"].values())
                self.assertEqual(plan["revision"], 2)

    def test_requirements_keep_their_numbers_into_the_game(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.brief_approved(mode, engine)
                before = self.plan(chat)["requirements"]
                game, _root = self.create(chat)
                self.assertEqual(self.plan(game=game)["requirements"], before)

    def test_both_modes_accept_32_independent_requirements(self):
        plays = [f"Collect item {n}." for n in range(1, 33)]
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                shown = self.review(chat, "brief", brief={**BRIEF, "plays": plays})
                self.assertTrue(shown["ok"], shown)
                self.assertTrue(self.approve(chat, "brief")["ok"])
                self.assertEqual(list(self.plan(chat)["requirements"].values()), plays)

    def test_both_modes_refuse_a_brief_the_schema_refuses(self):
        broken = (
            {"title": "Night Shift"},
            {key: value for key, value in BRIEF.items() if key != "controls"},
            {**BRIEF, "plays": []},
            {**BRIEF, "plays": ["Steer.", "Steer."]},
            {**BRIEF, "plays": ["Steer.", ""]},
            {**BRIEF, "plays": ["Steer.", 7]},
            {**BRIEF, "plays": "Steer."},
            {**BRIEF, "controls": [{"action": "Jump", "button": "X"}]},
            {**BRIEF, "plays": [f"Play {n}." for n in range(33)]},
            "Night Shift",
        )
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                for brief in broken:
                    self.assertEqual(self.review(chat, "brief", brief=brief).get("code"), "INVALID", brief)
                self.assertEqual((self.plan(chat)["shown"], self.plan(chat)["review"]), (None, 0))
                self.assertNotIn(HELD, self.blocked(chat, "write_file") or "")

    def test_no_stage_but_the_brief_is_shown_first(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                for stage in (*AFTER_BRIEF, "build", "verify", "deliver", "nope"):
                    self.assertFalse(self.review(chat, stage, options=[]).get("ok"), stage)
                self.assertEqual(self.plan(chat)["review"], 0)


class OnlyThePageApproves(Workflow):
    def test_no_agent_tool_approves(self):
        names = {tool.name for tool in stage_tools.TOOLS}
        self.assertFalse([name for name in names if "approve" in name], names)
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                for args in ({"brief": BRIEF}, {"brief": BRIEF, "rest": True}, {"brief": BRIEF, "approved": True}):
                    self.review(chat, "brief", **args)
                plan = self.plan(chat)
                self.assertEqual((plan["approved"], plan["revision"], plan["stage"]), ([], 0, "brief"))

    def test_an_approval_names_the_review_it_answers(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                review = self.shown_brief(chat)
                for wrong in (None, review - 1, review + 1, str(review), True, review + 0.5, float(review), [review]):
                    self.assertEqual(self.approve(chat, "brief", review=wrong)["code"], "STALE", wrong)
                self.assertEqual(self.plan(chat)["approved"], [])

    def test_a_replaced_brief_makes_the_first_click_stale(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                first = self.shown_brief(chat)
                self.turn(chat)
                second = self.shown_brief(chat, {**BRIEF, "title": "Night Run"})
                self.assertGreater(second, first)
                self.assertEqual(self.approve(chat, "brief", review=first)["code"], "STALE")
                self.assertTrue(self.approve(chat, "brief", review=second)["ok"])
                self.assertEqual(self.plan(chat)["cards"]["brief"]["title"], "Night Run")

    def test_a_second_review_while_one_waits_changes_nothing_waiting(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                first = self.shown_brief(chat)
                again = self.review(chat, "brief", brief={**BRIEF, "title": "Night Run"})
                plan = self.plan(chat)
                if again.get("ok"):
                    self.assertEqual(self.approve(chat, "brief", review=first)["code"], "STALE")
                else:
                    self.assertEqual((plan["review"], plan["cards"]["brief"]["title"]), (first, "Night Shift"))

    def test_an_approval_counts_once(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                review = self.shown_brief(chat)
                self.assertTrue(self.approve(chat, "brief", review=review)["ok"])
                self.assertEqual(self.approve(chat, "brief", review=review)["code"], "STALE")
                self.assertEqual((self.plan(chat)["approved"], self.plan(chat)["revision"]), (["brief"], 1))

    def test_nothing_is_approved_before_it_is_shown(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                self.assertEqual(self.approve(chat, "brief", review=0)["code"], "STALE")
                review = self.shown_brief(chat)
                for stage in (*AFTER_BRIEF, "build", "deliver", "nope", None):
                    self.assertEqual(self.approve(chat, stage, review=review, pick=0)["code"], "STALE", stage)
                self.assertEqual(self.plan(chat)["approved"], [])

    def test_the_brief_approval_moves_the_revision_from_0_to_1(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                self.shown_brief(chat)
                self.assertEqual(self.plan(chat)["revision"], 0)
                answer = self.approve(chat, "brief")
                self.assertEqual(answer["stages"]["revision"], 1)
                self.assertEqual(self.plan(chat)["revision"], 1)


class BuildIt(Workflow):
    def test_after_the_brief_the_build_works_on_its_own(self):
        for engine in ENGINES:
            with self.subTest(engine=engine):
                chat = self.brief_approved("build", engine)
                plan = self.plan(chat)
                self.assertEqual((plan["approved"], plan["skipped"]), (["brief"], []))
                self.assertIs(plan["building"], True)
                self.assertNotEqual(plan["stage"], "brief")
                for stage in AFTER_BRIEF:
                    self.assertFalse(self.review(chat, stage, options=[]).get("ok"), stage)
                    self.assertEqual(self.approve(chat, stage, review=plan["review"], pick=0)["code"], "STALE")
                for tool in (*CREATORS, *WRITERS):
                    self.assertIsNone(self.blocked(chat, tool), tool)

    def test_build_it_asks_no_questions(self):
        for engine in ENGINES:
            with self.subTest(engine=engine):
                chat = self.start("build", engine)
                self.assertFalse(self.ask(chat, "What does the van race against?").get("ok"))
                self.assertEqual(self.plan(chat)["questions"], [])
                self.assertNotIn(HELD, self.blocked(chat, "write_file") or "")

    def test_a_build_it_session_skips_nothing(self):
        chat = self.brief_approved("build", rest=True)
        plan = self.plan(chat)
        self.assertEqual((plan["mode"], plan["approved"], plan["skipped"]), ("build", ["brief"], []))


class PlanFirst(Workflow):
    def test_after_the_brief_the_style_is_reviewed(self):
        for engine in ENGINES:
            with self.subTest(engine=engine):
                chat = self.brief_approved("plan", engine)
                plan = self.plan(chat)
                self.assertEqual((plan["stage"], plan["building"], plan["skipped"]), ("style", False, []))
                game, root = self.create(chat)
                self.show_style(chat, root)
                self.assertEqual(self.approve(game=game, stage="style")["code"], "NO_PICK")
                for pick in (True, -1, 3, "0", 0.0):
                    self.assertEqual(self.approve(game=game, stage="style", pick=pick)["code"], "NO_PICK", pick)
                self.assertTrue(self.approve(game=game, stage="style", pick=2)["ok"])
                plan = self.plan(game=game)
                self.assertEqual(
                    (plan["approved"], plan["picked"], plan["stage"]), (["brief", "style"], {"style": 2}, "art")
                )

    def test_skipping_the_rest_records_the_skipped_stages_apart(self):
        for engine in ENGINES:
            with self.subTest(engine=engine):
                chat = self.brief_approved("plan", engine, rest=True)
                plan = self.plan(chat)
                self.assertEqual((plan["approved"], plan["skipped"]), (["brief"], list(AFTER_BRIEF)))
                self.assertEqual((plan["building"], plan["revision"], plan["mode"]), (True, 1, "plan"))
                self.assertNotEqual(plan["stage"], "brief")
                for stage in AFTER_BRIEF:
                    self.assertFalse(self.review(chat, stage, options=[]).get("ok"), stage)
                for tool in (*CREATORS, *WRITERS):
                    self.assertIsNone(self.blocked(chat, tool), tool)

    def test_a_skip_later_keeps_what_was_approved(self):
        chat = self.brief_approved("plan")
        game, root = self.create(chat)
        self.show_style(chat, root)
        self.assertTrue(self.approve(game=game, stage="style", pick=0, rest=True)["ok"])
        plan = self.plan(game=game)
        self.assertEqual(plan["approved"], ["brief", "style"])
        self.assertEqual(plan["skipped"], list(AFTER_BRIEF[1:]))
        self.assertIs(plan["building"], True)

    def test_a_stale_skip_skips_nothing(self):
        chat = self.start("plan")
        first = self.shown_brief(chat)
        self.turn(chat)
        self.shown_brief(chat)
        self.assertEqual(self.approve(chat, "brief", review=first, rest=True)["code"], "STALE")
        self.assertEqual((self.plan(chat)["skipped"], self.plan(chat)["approved"]), ([], []))

    def test_skip_dialog_uses_the_pending_brief_without_replacing_the_active_scope(self):
        chat = self.start("plan")
        self.shown_brief(chat, {**BRIEF, "otherLevels": False})
        self.assertNotIn("levels", self.plan(chat)["all"])
        self.assertTrue(self.approve(chat, "brief", rest=True)["ok"])
        old = self.plan(chat)
        self.assertEqual(old["all"], ["brief"])
        self.shown_brief(chat, {**BRIEF, "otherLevels": True})
        new = self.plan(chat)
        self.assertEqual(new["all"], list(REVIEWS))
        self.assertEqual(new["skipped"], old["skipped"])
        self.turn(chat)
        self.assertEqual(self.plan(chat)["all"], ["brief"])

    def test_a_skipped_stage_is_not_approved_by_a_revised_brief(self):
        chat = self.brief_approved("plan", rest=True)
        self.turn(chat)
        self.shown_brief(chat, {**BRIEF, "title": "Night Run"})
        self.assertTrue(self.approve(chat, "brief")["ok"])
        plan = self.plan(chat)
        self.assertEqual(plan["approved"], ["brief"])
        self.assertEqual(set(plan["approved"]) & set(plan["skipped"]), set())


class Holds(Workflow):
    def test_nothing_writes_the_game_before_the_brief_is_approved(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                for tool in (*CREATORS, *WRITERS):
                    self.assertIn("brief", self.blocked(chat, tool) or "", tool)
                self.shown_brief(chat)
                self.turn(chat)
                for tool in (*CREATORS, *WRITERS):
                    self.assertIn("brief", self.blocked(chat, tool) or "", tool)
                self.shown_brief(chat)
                self.assertTrue(self.approve(chat, "brief")["ok"])
                for tool in (*CREATORS, *WRITERS):
                    self.assertIsNone(self.blocked(chat, tool), tool)

    def test_a_waiting_review_holds_every_writer(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                self.shown_brief(chat)
                for tool in (*WRITERS, *CREATORS):
                    self.assertIn(HELD, self.blocked(chat, tool) or "", tool)
                self.assertIsNone(self.blocked(chat, "chromatic_emulator_observe"))
                self.turn(chat)
                self.assertNotIn(HELD, self.blocked(chat, "write_file") or "")

    def test_a_waiting_style_review_holds_the_game_it_was_made_in(self):
        chat = self.brief_approved("plan")
        game, root = self.create(chat)
        self.show_style(chat, root)
        for tool in WRITERS:
            self.assertIn(HELD, self.blocked(chat, tool) or "", tool)
        self.assertTrue(self.approve(game=game, stage="style", pick=1)["ok"])
        self.assertIsNone(self.blocked(chat, "write_file"))

    def test_plan_first_questions_hold_until_the_answer(self):
        for engine in ENGINES:
            with self.subTest(engine=engine):
                chat = self.start("plan", engine)
                self.assertTrue(self.ask(chat, "What does the van race against?")["ok"])
                self.assertIn(HELD, self.blocked(chat, "write_file") or "")
                self.assertEqual(self.plan(chat)["questions"], ["What does the van race against?"])
                self.turn(chat)
                self.assertNotIn(HELD, self.blocked(chat, "write_file") or "")
                self.assertEqual(self.plan(chat)["questions"], [])

    def test_the_build_report_waits_for_the_reviews(self):
        chat = self.start("plan")
        self.assertIsNotNone(self.blocked(chat, "chromatic_build_report"))
        self.shown_brief(chat)
        self.approve(chat, "brief")
        self.assertIsNotNone(self.blocked(chat, "chromatic_build_report"))


class Turns(Workflow):
    def test_a_turn_answers_the_review_without_approving_it(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                review = self.shown_brief(chat)
                self.turn(chat)
                plan = self.plan(chat)
                self.assertEqual(
                    (plan["shown"], plan["approved"], plan["revision"], plan["stage"]), (None, [], 0, "brief")
                )
                self.assertEqual(self.approve(chat, "brief", review=review)["code"], "STALE")
                self.assertGreater(self.shown_brief(chat), review)
                self.assertTrue(self.approve(chat, "brief")["ok"])

    def test_turns_alone_never_advance_the_session(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                for first in (True, False, False, False):
                    self.turn(chat, first=first)
                plan = self.plan(chat)
                self.assertEqual(
                    (plan["stage"], plan["approved"], plan["skipped"], plan["revision"]), ("brief", [], [], 0)
                )

    def test_a_turn_after_the_approval_keeps_it(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.brief_approved(mode, engine)
                self.turn(chat)
                self.assertEqual((self.plan(chat)["approved"], self.plan(chat)["revision"]), (["brief"], 1))


class Conversations(Workflow):
    def test_a_compacted_conversation_keeps_its_session_under_its_new_id(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                rotated = f"{chat}-compacted"
                library_hooks.follow_rotation(session_id=rotated, old_session_id=chat)
                self.assertTrue(self.review(rotated, "brief", brief=BRIEF)["ok"])
                self.assertIn(HELD, self.blocked(rotated, "write_file") or "")
                self.assertEqual(self.plan(rotated), self.plan(chat))
                self.assertTrue(self.approve(rotated, "brief")["ok"])
                self.assertEqual(self.plan(chat)["approved"], ["brief"])

    def test_a_conversation_and_session_pair_names_one_session(self):
        chat = self.start("plan")
        self.assertTrue(self.review(chat, "brief", session="st-session-half", brief=BRIEF)["ok"])
        self.assertEqual(self.plan("st-session-half")["shown"], "brief")
        self.assertIn(HELD, self.blocked("st-session-half", "write_file") or "")

    def test_a_compacted_conversation_follows_into_its_game(self):
        chat = self.brief_approved("plan")
        rotated = f"{chat}-compacted"
        library_hooks.follow_rotation(session_id=rotated, old_session_id=chat)
        game, root = self.create(rotated)
        self.assertEqual(self.registry.pending(PROFILE), [])
        self.show_style(rotated, root)
        self.assertEqual(self.plan(chat)["review"], self.plan(game=game)["review"])

    def test_another_profile_neither_reads_nor_changes_a_session(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                review = self.shown_brief(chat)
                self.profile = OTHER
                self.assertIsNone(self.plan(chat))
                self.assertEqual(self.approve(chat, "brief", review=review)["code"], "NO_PLAN")
                self.assertEqual(self.review(chat, "brief", brief=BRIEF)["code"], "NO_PLAN")
                self.assertEqual(self.ask(chat, "Why?")["code"], "NO_PLAN")
                self.assertIsNone(self.blocked(chat, "write_file"))
                self.turn(chat)
                self.profile = PROFILE
                plan = self.plan(chat)
                self.assertEqual((plan["shown"], plan["review"], plan["approved"]), ("brief", review, []))

    def test_a_game_given_to_another_profile_takes_no_approval(self):
        chat = self.brief_approved("plan")
        game, root = self.create(chat)
        self.show_style(chat, root)
        review = self.plan(game=game)["review"]
        self.registry.unbind(game, chat, PROFILE)
        self.profile = OTHER
        self.registry.bind(game, "st-other", OTHER)
        self.assertIsNone(self.plan(game=game))
        self.assertIsNone(self.plan("st-other"))
        self.assertEqual(self.approve(game=game, stage="style", review=review, pick=0)["code"], "NO_PLAN")
        self.assertEqual(self.review("st-other", "style", options=[])["code"], "NO_PLAN")
        self.assertIsNone(self.blocked("st-other", "write_file"))
        self.profile = PROFILE
        self.assertEqual(self.plan(game=game)["approved"], ["brief"])

    def test_a_conversation_the_game_let_go_takes_no_approval(self):
        chat = self.brief_approved("plan")
        game, root = self.create(chat)
        self.show_style(chat, root)
        review = self.plan(chat)["review"]
        self.assertTrue(self.registry.unbind(game, chat, PROFILE))
        self.assertIsNone(self.plan(chat))
        self.assertEqual(self.approve(chat, "style", review=review, pick=0)["code"], "NO_PLAN")
        self.assertEqual(self.review(chat, "style", options=[])["code"], "NO_PLAN")
        self.assertEqual(self.plan(game=game)["approved"], ["brief"])


class Transfer(Workflow):
    def test_each_engine_protects_its_own_build_and_resource_files(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.brief_approved(mode, engine)
                _, root = self.create(chat)

                def blocked(path, root=root, chat=chat):
                    return library_hooks.guard_game_record(
                        tool_name="write_file", args={"path": str(root / path), "content": "x"}, session_id=chat
                    )

                for path in ("x.gbsproj", "project/x.GBSRES", "Build/game.gbc"):
                    self.assertTrue(blocked(path), path)
                self.assertEqual(bool(blocked("gbdk.json")), engine != "gbdk")
                self.assertFalse(blocked("assets/sprites/x.png"))

    def test_the_session_moves_whole_from_the_new_game_to_its_game(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.brief_approved(mode, engine)
                before = self.plan(chat)
                game, _root = self.create(chat)
                self.assertFalse([item for item in self.registry.pending(PROFILE) if item["storedId"] == chat])
                kind, record = self.record(chat)
                self.assertEqual((kind, record.get("version")), ("game", 1))
                after = self.plan(game=game)
                for key in (
                    "mode",
                    "engine",
                    "stage",
                    "revision",
                    "approved",
                    "skipped",
                    "review",
                    "building",
                    "cards",
                ):
                    self.assertEqual(after[key], before[key], key)
                self.assertEqual(self.plan(chat), after)

    def test_a_game_made_before_the_brief_was_approved_still_waits_for_it(self):
        for mode, engine in self.matrix():
            with self.subTest(mode=mode, engine=engine):
                chat = self.start(mode, engine)
                self.shown_brief(chat)
                game, _root = self.create(chat)
                plan = self.plan(game=game)
                self.assertEqual((plan["stage"], plan["approved"], plan["revision"]), ("brief", [], 0))
                self.assertIn(HELD, self.blocked(chat, "write_file") or "")
                self.assertTrue(self.approve(game=game, stage="brief")["ok"])
                self.assertEqual(self.plan(chat)["revision"], 1)

    def test_a_second_project_takes_no_session(self):
        chat = self.brief_approved("build")
        first, _root = self.create(chat, "First")
        second, _root = self.create(chat, "Second")
        self.assertIsNotNone(self.plan(game=first))
        if second != first:
            self.assertIsNone(self.plan(game=second))


class Legacy(Workflow):
    def rewrite(self, chat, change):
        with self.registry.locked():
            data = self.registry.load()
            change(data["pending"][chat])
            self.registry.save(data)

    def old(self, chat, stages):
        def change(record):
            record.pop("workflow", None)
            record.pop("stages", None)
            if stages is not None:
                record["stages"] = stages

        self.rewrite(chat, change)

    def test_a_build_it_chat_from_before_sessions_is_never_held(self):
        chat = self.start("build")
        self.old(chat, None)
        self.assertIsNone(self.plan(chat))
        for tool in (*CREATORS, *WRITERS, "chromatic_build_report"):
            self.assertIsNone(self.blocked(chat, tool), tool)
        self.assertEqual(self.review(chat, "brief", brief=BRIEF)["code"], "NO_PLAN")
        self.assertTrue(self.turn(chat, first=True))

    def test_a_plan_first_chat_from_before_versions_carries_on(self):
        chat = self.start("plan")
        self.old(chat, {"approved": ["brief"], "profile": PROFILE, "shown": None, "review": 1})
        plan = self.plan(chat)
        self.assertEqual((plan["approved"], plan["building"]), (["brief"], False))
        self.assertIsNone(self.blocked(chat, "chromatic_project_create"))
        game, root = self.create(chat)
        self.show_style(chat, root)
        self.assertTrue(self.approve(game=game, stage="style", pick=0)["ok"])
        self.assertEqual(self.plan(game=game)["approved"], ["brief", "style"])

    def test_an_old_skip_still_counts_as_finished(self):
        chat = self.start("plan")
        self.old(chat, {"approved": list(REVIEWS), "profile": PROFILE})
        self.assertIs(self.plan(chat)["building"], True)
        self.assertIsNone(self.blocked(chat, "chromatic_build_report"))

    def test_a_damaged_session_never_breaks_the_page_or_the_tools(self):
        chat = self.start("plan")
        damaged = (
            {"version": "1", "approved": "brief"},
            {"version": 99, "approved": [], "profile": PROFILE},
            {"version": 1, "profile": PROFILE},
            {"version": 1, "approved": [], "profile": PROFILE, "mode": "turbo", "engine": "n64"},
            [],
            None,
        )
        tools = (
            (stage_tools.plan_review_handler, {"stage": "brief", "brief": BRIEF}),
            (stage_tools.plan_ask_handler, {"questions": ["Why?"]}),
            (stage_tools.plan_progress_handler, {"tasks": [{"name": "Docks", "state": "now"}]}),
        )
        for broken in damaged:
            with self.subTest(damaged=broken):
                self.rewrite(chat, lambda record, broken=broken: record.update(workflow=broken))
                for params in (
                    {"action": "plan", "stored": chat},
                    {"action": "approve", "stored": chat, "stage": "brief", "review": 1},
                ):
                    self.assertNotEqual(self.rpc(params).get("code"), "ERROR", params)
                self.blocked(chat, "write_file")
                self.turn(chat)
                for handler, args in tools:
                    self.assertNotEqual(self.call(handler, chat, args).get("code"), "ADAPTER_ERROR", handler)
                self.assertIn(chat, [item["storedId"] for item in self.registry.pending(PROFILE)])


if __name__ == "__main__":
    unittest.main()
