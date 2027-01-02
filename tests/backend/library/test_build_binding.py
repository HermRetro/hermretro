import json
import os
import threading
import unittest
from unittest import mock

from backend import library
from backend.hermes import host as hermes_host
from backend.hermes import workflow
from backend.game import project
from backend.library import bindings, games
from backend.contributions import hooks as contributions_hooks
from backend.library.gateway import rpcs as library_rpcs
from backend.build.gateway import build_rpcs
from backend.system import engines
from tests.support import isolated_home, make_c_game, make_project

PROFILE = "/profiles/studio"


class Binding(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        from backend.system import official_engines

        official_engines.choose(list(official_engines.catalog()))
        self.registry = games.Registry(self.base / "lib")
        self.root = make_project(self.base, "Frog Post")
        self.game = self.registry.upsert(str(self.root), engine="original_modretro")["id"]

    def test_a_game_gets_one_conversation_and_keeps_it(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        kind, entry = self.registry.binding_for(PROFILE, ["st-1"])
        self.assertEqual((kind, entry["id"]), ("game", self.game))
        with self.assertRaises(games.BindingError) as refused:
            self.registry.bind(self.game, "st-2", PROFILE)
        self.assertEqual(refused.exception.code, "HAS_CONVERSATION")
        self.registry.bind(self.game, "st-2", PROFILE, replace="st-1")  # the old one was deleted
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-1"]), (None, None))
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-2"])[0], "game")

    def test_a_conversation_belongs_to_one_game(self):
        other = self.registry.upsert(str(make_project(self.base, "Comet Drift")), engine="original_modretro")["id"]
        self.registry.bind(self.game, "st-1", PROFILE)
        with self.assertRaises(games.BindingError) as refused:
            self.registry.bind(other, "st-1", PROFILE)
        self.assertEqual(refused.exception.code, "BOUND")

    def test_bindings_are_per_profile(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.assertEqual(self.registry.binding_for("/profiles/other", ["st-1"]), (None, None))

    def test_new_game_keeps_the_configured_number_of_pending_conversations(self):
        with mock.patch.object(games, "MAX_PENDING", 1):
            self.registry.build_start("st-first", PROFILE)
            self.registry.build_start("st-second", PROFILE)
        self.assertEqual([entry["storedId"] for entry in self.registry.pending(PROFILE)], ["st-second"])

    def test_a_new_game_conversation_claims_the_first_project_it_makes(self):
        self.registry.build_start("st-new", PROFILE, "Lamplight")
        self.assertEqual(self.registry.pending(PROFILE)[0]["name"], "Lamplight")
        made = make_project(self.base, "Lamplight")
        entry = self.registry.observe(
            "project_create",
            {"select": True},
            {"projectRoot": str(made)},
            False,
            lane_root=None,
            conversation_id="st-new",
            profile=PROFILE,
        )
        self.assertEqual(entry["session"]["storedId"], "st-new")
        self.assertEqual(self.registry.pending(PROFILE), [])
        self.assertEqual(self.registry.library()[0]["session"]["storedId"], "st-new")

    def test_pending_review_can_claim_a_modretro_c_project_and_keep_chat_aliases(self):
        pending = self.registry.build_start("st-plan", PROFILE)
        stages = {"profile": PROFILE, "approved": [], "held": True, "review": 3}
        with self.registry.locked():
            data = self.registry.load()
            draft = data["pending"]["st-plan"]
            draft.update(mode="guided", plan=True, stages=stages)
            draft.pop("sourceWorkspace")
            self.registry.save(data)
        self.registry.note_alias(PROFILE, "st-plan", "st-live")
        self.assertIsNone(library.engine_access(self.registry, PROFILE, ["st-live"]).workspace)
        _, restored = bindings.turn_binding(self.registry, PROFILE, "st-live")
        workspace = bindings.standalone_workspace(restored)
        self.assertIsNotNone(workspace)
        self.assertFalse(workspace.exists())
        self.assertEqual(library.engine_access(self.registry, PROFILE, ["st-plan"]).workspace, workspace)
        root = make_c_game(self.base, "Lamplight")
        entry = self.registry.observe(
            "project_create",
            {"template": "c", "select": False, "destinationPath": str(root)},
            {"projectRoot": str(root)},
            False,
            lane_root=None,
            conversation_id="st-live",
            profile=PROFILE,
        )
        self.assertEqual(entry["session"]["storedId"], "st-plan")
        self.assertEqual(entry["archivedReview"], stages)
        self.assertNotIn("stages", entry)
        self.assertEqual(entry.get("engineRelease"), pending.get("engineRelease"))
        for chat in ("st-plan", "st-live"):
            access = library.engine_access(self.registry, PROFILE, [chat])
            self.assertEqual((access.engine, access.mode), (engines.ORIGINAL_C, "build_it"))
            self.assertFalse(access.visible("chromatic_plan_ask"))
            self.assertFalse(access.visible("chromatic_plan_review"))

    def test_build_it_without_a_delivery_flag_uses_the_last_presentation(self):
        edit = workflow.preview(workflow.EDIT_GAME, "original_modretro")
        build = workflow.preview(workflow.BUILD_BOUND, "original_modretro")
        for mode in ({"initialPlan": False}, {"session": {"plan": False}}):
            game = {
                "engine": "original_modretro",
                "kind": "gbstudio",
                "projectRoot": "/g/robin",
                **mode,
                "presented": {"t": 2},
            }
            self.assertIn(edit, workflow.context("game", game, PROFILE))
            game["presented"]["unfinished"] = {"request": "Show me now"}
            self.assertIn(build, workflow.context("game", game, PROFILE, resuming=True))
            game["presented"] = {"t": 3, "preview": True}
            self.assertIn(build, workflow.context("game", game, PROFILE, resuming=True))

    def test_pre_mode_chats_can_preview_after_reopening(self):
        for guided in (False, True):
            with self.subTest(guided=guided):
                with self.registry.locked():
                    data = self.registry.load()
                    game = data["games"][self.game]
                    game.update(initialPlan=guided, session={"storedId": "st-old", "profile": PROFILE, "plan": guided})
                    if guided:
                        game["stages"] = {"approved": [], "profile": PROFILE}
                    self.registry.save(data)
                self.registry.bind(self.game, "st-old", PROFILE)
                self.registry.present(str(self.root), preview=True)
                cards, _ = self.registry.library_listing(summary=True)
                self.assertIn("presentedAt", cards[0])
                self.assertTrue(cards[0].get("preview"))

    def test_preview_preserves_an_older_build_it_record_of_pending_delivery(self):
        self.registry.build_start("st-new", PROFILE, plan=False)
        self.registry.bind(self.game, "st-new", PROFILE)
        with self.registry.locked():
            data = self.registry.load()
            data["games"][self.game].update(presented={"t": 1}, firstBuildDelivered=False)
            self.registry.save(data)
        self.registry.present(str(self.root), preview=True)
        entry = self.registry.get(self.game)
        self.assertFalse(entry["firstBuildDelivered"])
        self.assertNotIn("lastDeliveredAt", entry)
        self.assertTrue(entry["presented"]["preview"])

    def test_preview_keeps_an_older_delivery_across_chat_replacement(self):
        self.registry.build_start("st-new", PROFILE, plan=False)
        self.registry.bind(self.game, "st-new", PROFILE)
        with self.registry.locked():
            data = self.registry.load()
            data["games"][self.game]["presented"] = {"t": 1}
            self.registry.save(data)
        self.registry.present(str(self.root), unfinished={"request": "Show current progress"})
        self.registry.bind(self.game, "st-next", PROFILE, replace="st-new")
        _, entry = self.registry.binding_for(PROFILE, ["st-next"])
        self.assertTrue(entry["firstBuildDelivered"])
        self.assertEqual(entry["lastDeliveredAt"], 1)
        self.assertIn("unfinished", entry["presented"])

    def test_saved_reviews_reopen_in_direct_chat_without_changing_the_pin_or_project(self):
        self.registry.bind(self.game, "st-old", PROFILE)
        self.registry.note_alias(PROFILE, "st-old", "rotated")
        files = {path: path.read_bytes() for path in self.root.rglob("*") if path.is_file()}
        for status in ({"held": True, "shown": "style"}, {"finishedAt": 1, "closed": True}):
            with self.subTest(status=status):
                stages = {"approved": ["brief"], "profile": PROFILE, "review": 4, **status}
                with self.registry.locked():
                    data = self.registry.load()
                    game = data["games"][self.game]
                    game.update(engines.snapshot(engines.ORIGINAL), mode="guided", initialPlan=True, stages=stages)
                    game["session"]["plan"] = True
                    self.registry.save(data)
                before = self.registry.path.read_bytes()
                kind, reopened = self.registry.binding_for(PROFILE, ["rotated"])
                self.assertEqual(self.registry.path.read_bytes(), before)
                self.assertEqual(reopened["session"]["storedId"], "st-old")
                self.assertEqual(reopened["engineRelease"], game["engineRelease"])
                self.assertEqual(reopened["archivedReview"], stages)
                self.assertNotIn("stages", reopened)
                self.assertNotIn("plan", reopened["session"])
                self.assertEqual(reopened["mode"], "build_it")
                note = workflow.context(kind, reopened, PROFILE, resuming=True)
                self.assertIn("Mode: Build It", note)
                self.assertNotIn("chromatic_plan_", note)
                self.assertIn("Earlier review cards are inactive", workflow.restored(kind, reopened, PROFILE))
                self.registry.bind(self.game, "st-old", PROFILE)
                self.assertEqual(self.registry.get(self.game)["archivedReview"], stages)
                self.assertEqual(files, {path: path.read_bytes() for path in self.root.rglob("*") if path.is_file()})

    def test_edit_does_not_treat_an_imported_games_notes_as_a_new_game_brief(self):
        entry = self.registry.bind(self.game, "st-edit", PROFILE)
        self.assertIs(entry["session"]["edit"], True)
        brief = self.root / "docs" / "game" / "GAME-BRIEF.md"
        brief.parent.mkdir(parents=True)
        brief.write_text("- Status: proposed")
        later = entry["session"]["createdAt"] + 1
        os.utime(brief, (later, later))
        with (
            mock.patch.object(hermes_host, "registry", return_value=self.registry),
            mock.patch.object(hermes_host, "profile_identity", return_value=PROFILE),
        ):
            context = contributions_hooks.build_context(session_id="st-edit")["context"]
        self.assertIn("Change only what was requested", context)
        self.assertNotIn("brief", context)

    def test_a_game_that_already_has_a_conversation_is_never_claimed(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.registry.build_start("st-new", PROFILE)
        self.assertIsNone(self.registry.claim_pending(self.game, PROFILE, ["st-new"]))
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-new"])[0], "pending")

    def test_a_rotated_session_id_still_finds_the_game(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.registry.note_alias(PROFILE, "st-1", "st-1-rotated")
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-1-rotated"])[0], "game")

    def test_selecting_an_existing_game_does_not_claim_it(self):
        self.registry.build_start("st-new", PROFILE)
        self.registry.observe(
            "project_select",
            {},
            {"projectRoot": str(self.root)},
            False,
            lane_root=None,
            conversation_id="st-new",
            profile=PROFILE,
        )
        self.assertIsNone(self.registry.get(self.game).get("session"))
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-new"])[0], "pending")

    def test_another_profiles_conversation_is_never_replaced(self):
        self.registry.bind(self.game, "st-1", "/profiles/other")
        old = (self.registry.get(self.game) or {})["session"]
        for stored in ("st-2", "st-1"):
            with self.subTest(stored=stored), self.assertRaises(games.BindingError) as refused:
                self.registry.bind(self.game, stored, PROFILE, replace="st-1")
            self.assertEqual(refused.exception.code, "OTHER_PROFILE")
        self.assertEqual((self.registry.get(self.game) or {})["session"], old)

    def test_a_replacement_names_the_conversation_it_replaces(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.registry.bind(self.game, "st-2", PROFILE, replace="st-1")  # the first page wins
        with self.assertRaises(games.BindingError) as stale:  # a second page that also saw st-1 missing
            self.registry.bind(self.game, "st-3", PROFILE, replace="st-1")
        self.assertEqual(stale.exception.code, "STALE")
        self.registry.note_alias(PROFILE, "st-2", "st-2-rotated")
        winner = (self.registry.get(self.game) or {})["session"]
        self.assertEqual(winner["storedId"], "st-2")
        self.registry.bind(self.game, "st-2", PROFILE, replace="st-1")  # the winner retrying is a no-op
        self.assertEqual((self.registry.get(self.game) or {})["session"], winner)

    def test_a_replacement_of_a_binding_that_was_removed_is_refused(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.registry.unbind(self.game, "st-1", PROFILE)
        with self.assertRaises(games.BindingError) as stale:
            self.registry.bind(self.game, "st-2", PROFILE, replace="st-1")
        self.assertEqual(stale.exception.code, "STALE")
        self.assertIsNone(self.registry.get(self.game).get("session"))
        self.registry.bind(self.game, "st-2", PROFILE)  # a free game binds without replace
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], "st-2")

    def test_replace_must_be_a_stored_session_id(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        for bad in (True, False, "", 1, "x" * 257):
            with self.subTest(replace=bad), self.assertRaises(games.BindingError) as refused:
                self.registry.bind(self.game, "st-2", PROFILE, replace=bad)
            self.assertEqual(refused.exception.code, "INVALID")
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], "st-1")

    def test_racing_replacements_leave_exactly_one_winner(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        outcomes, start = [], threading.Barrier(4)

        def replace(stored):
            start.wait()
            try:
                self.registry.bind(self.game, stored, PROFILE, replace="st-1")
                outcomes.append(("ok", stored))
            except games.BindingError as error:
                outcomes.append((error.code, stored))

        threads = [threading.Thread(target=replace, args=(f"st-new-{n}",)) for n in range(4)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join()
        winners = [stored for code, stored in outcomes if code == "ok"]
        self.assertEqual(len(winners), 1, outcomes)
        self.assertEqual(sorted(code for code, _ in outcomes), ["STALE", "STALE", "STALE", "ok"])
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], winners[0])

    def test_a_pending_conversation_keeps_its_place_after_compression(self):
        self.registry.build_start("st-new", PROFILE)
        self.registry.note_alias(PROFILE, "st-new", "st-new-rotated")
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-new-rotated"])[0], "pending")

    def test_stop_editing_frees_the_game_and_only_its_own_conversation(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.assertFalse(self.registry.unbind(self.game, "st-old", PROFILE))  # a stale page
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], "st-1")
        self.assertTrue(self.registry.unbind(self.game, "st-1", PROFILE))
        self.assertIsNone(self.registry.get(self.game).get("session"))
        self.assertEqual(self.registry.binding_for(PROFILE, ["st-1"]), (None, None))
        self.assertFalse(self.registry.unbind(self.game, "st-1", PROFILE))  # already free
        self.registry.bind(self.game, "st-2", PROFILE)  # editable again, no replace
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], "st-2")

    def test_stop_editing_never_touches_another_profiles_conversation(self):
        self.registry.bind(self.game, "st-1", "/profiles/other")
        with self.assertRaises(games.BindingError) as refused:
            self.registry.unbind(self.game, "st-1", PROFILE)
        self.assertEqual(refused.exception.code, "OTHER_PROFILE")

    def test_unknown_top_level_keys_survive_a_write(self):
        path = self.registry.path
        data = json.loads(path.read_text())
        data["futureThing"] = {"keep": True}
        path.write_text(json.dumps(data))
        self.registry.bind(self.game, "st-1", PROFILE)
        self.assertEqual(json.loads(path.read_text())["futureThing"], {"keep": True})

    def test_other_writes_keep_the_binding_and_pending(self):
        self.registry.bind(self.game, "st-1", PROFILE)
        self.registry.build_start("st-new", PROFILE)
        self.registry.upsert(str(self.root), chat={"conversationId": "x", "sessionId": "x"})
        self.registry.present(str(self.root), note="hi")
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], "st-1")
        self.assertEqual(len(self.registry.pending()), 1)


class RpcAndContext(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base  # the library, the plugin data folder and the profile home
        patch = mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None))
        patch.start()
        self.addCleanup(patch.stop)
        self.rpc = build_rpcs.rpc_build(mock.Mock())
        self.frog = make_project(self.base, "Frog Post")
        from backend.system import official_engines

        official_engines.choose(list(official_engines.catalog()))
        hermes_host.registry().upsert(str(self.frog), engine="original_modretro")
        self.game = project.game_id(self.frog)

    def test_prepare_waits_before_accessing_the_library_and_only_for_a_new_chat(self):
        with (
            mock.patch.object(
                build_rpcs.hermes_api,
                "wait_for_plugin_install",
                side_effect=[(False, True), (True, True), (True, False)],
            ) as wait,
            mock.patch.object(hermes_host, "registry") as registry,
            mock.patch.object(hermes_host, "profile_identity") as identity,
        ):
            params = {"action": "prepare"}
            blocked = self.rpc(params)
            self.assertEqual((blocked["ok"], blocked["code"]), (False, "INSTALLING"))
            self.assertEqual(self.rpc(params), {"ok": True, "waited": True})
            self.assertEqual(self.rpc(params), {"ok": True, "waited": False})
            registry.assert_not_called()
            identity.assert_not_called()
            registry.return_value.store.load_binding.return_value = (None, None, None)
            registry.return_value.build_cancel.return_value = False
            self.assertEqual(self.rpc({"action": "cancel", "stored": "st-new"}), {"ok": True, "cancelled": False})
            self.assertEqual(wait.call_count, 3)

    def test_start_bind_and_the_games_list(self):
        started = self.rpc({"action": "start", "stored": "st-new", "name": "Lamplight"})
        self.assertTrue(started["ok"])
        answer = self.rpc({"action": "bind", "game": self.game, "stored": "st-frog"})
        self.assertEqual((answer["ok"], answer["session"]["storedId"]), (True, "st-frog"))
        again = self.rpc({"action": "bind", "game": self.game, "stored": "st-other"})
        self.assertEqual((again["ok"], again["code"]), (False, "HAS_CONVERSATION"))
        legacy = self.rpc({"action": "bind", "game": self.game, "stored": "st-other", "replace": True})
        self.assertEqual((legacy["ok"], legacy["code"]), (False, "INVALID"))
        stale = self.rpc({"action": "bind", "game": self.game, "stored": "st-other", "replace": "st-gone"})
        self.assertEqual((stale["ok"], stale["code"]), (False, "STALE"))
        swapped = self.rpc({"action": "bind", "game": self.game, "stored": "st-other", "replace": "st-frog"})
        self.assertEqual((swapped["ok"], swapped["session"]["storedId"]), (True, "st-other"))
        late = self.rpc({"action": "bind", "game": self.game, "stored": "st-third", "replace": "st-frog"})
        self.assertEqual((late["ok"], late["code"]), (False, "STALE"))
        back = self.rpc({"action": "bind", "game": self.game, "stored": "st-frog", "replace": "st-other"})
        self.assertEqual((back["ok"], back["session"]["storedId"]), (True, "st-frog"))
        listed = library_rpcs.rpc_games(mock.Mock(get_config=lambda key, default=None: default))({})
        self.assertEqual(listed["games"][0]["session"]["storedId"], "st-frog")
        self.assertIs(listed["games"][0]["session"]["thisProfile"], True)
        self.assertNotIn("profile", listed["games"][0]["session"])
        self.assertIsNone(listed["games"][0]["session"]["exists"])  # no session database in this test
        self.assertEqual([item["storedId"] for item in listed["pending"]], ["st-new"])
        self.assertEqual(started["pending"]["createdAt"], listed["pending"][0]["createdAt"])
        self.assertTrue(self.rpc({"action": "cancel", "stored": "st-new"})["cancelled"])
        self.assertTrue(self.rpc({"action": "unbind", "game": self.game, "stored": "st-frog"})["unbound"])
        self.assertIsNone(contributions_hooks.build_context(session_id="st-frog"))
        self.assertEqual(self.rpc({"action": "unbind", "game": "nope", "stored": "st-frog"})["code"], "INVALID")
        self.assertFalse(self.rpc({"action": "nope"})["ok"])

    def test_each_turn_of_a_games_conversation_is_told_its_game(self):
        self.rpc({"action": "bind", "game": self.game, "stored": "st-frog"})
        context = contributions_hooks.build_context(session_id="st-frog")["context"]
        self.assertIn("Frog Post", context)
        self.assertIn(str(self.frog), context)
        self.rpc({"action": "start", "stored": "st-new", "name": "Lamplight"})
        context = contributions_hooks.build_context(session_id="st-new", is_first_turn=True)["context"]
        self.assertIn("chromatic_project_create", context)
        self.assertIn('called "Lamplight"', context)
        self.assertIn("Mode: Build It", context)
        self.assertNotIn("their message is the idea", contributions_hooks.build_context(session_id="st-new")["context"])
        for action in ("start", "plan", "approve"):
            response = self.rpc({"action": action, "stored": "st-plan", "plan": True})
            self.assertEqual(response["code"], "INVALID")
        self.assertIsNone(contributions_hooks.build_context(session_id="plain-chat"))
        self.assertIsNone(contributions_hooks.build_context())
