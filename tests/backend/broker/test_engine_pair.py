"""Exercise both adapters through one broker, registry and Hermes hook set."""

from pathlib import Path
from unittest.mock import patch

from backend import library
from backend.broker.lane import Denied
from backend.build.gateway import build_rpcs
from backend.hermes import chat_state, host, scope, workflow
from backend.library.gateway import hooks
from backend.system import engine_api, engines, flags, paths, modretro
from tests.backend.broker.test_new_game_kind import BrokerCase

ORIGINAL = engines.ORIGINAL
V3 = engines.HERMRETRO_V3


class Pair(BrokerCase):
    def setUp(self):
        super().setUp()
        self.broker.node = "node"
        self.profile = host.profile_identity()
        self.original = self.enterContext(
            patch(
                "backend.broker.original.start",
                side_effect=lambda node, folder, client: self.new_engine(client, folder),
            )
        )
        self.roots = {}
        for chat, template in ((ORIGINAL, "starter"), (V3, "c")):
            self.selection.return_value = flags.Selection(engine=chat)
            result = build_rpcs.rpc_build(self.ctx)({"action": "start", "stored": chat})
            self.assertTrue(result["ok"])
            pin = self.binding(chat)["engineRelease"]
            self.roots[chat] = root = paths.games_dir(create=True) / chat
            self.agent(chat, "project_create", name="Game", template=template, destinationPath=str(root), select=True)
            self.assertEqual(self.binding(chat)["engineRelease"], pin)
        self.selection.return_value = flags.Selection(engine=engines.SCRATCH)

    def agent(self, chat, tool, **args):
        return self.broker.call(
            {
                "conversation": chat,
                "tool": tool,
                "arguments": args,
                "origin": {"studio": True},
                "engine": engines.SCRATCH,
                "_meta": {"hermretro/runtime": 2},
            }
        )

    def binding(self, chat):
        return host.registry().binding_for(self.profile, [chat])[1]

    def test_original_native_title_operation_is_confined_to_its_bound_project(self):
        inputs = {"profile": "wrecklight-title-v1", "contract": {}, "expectedRevision": "0" * 64}
        args = {"operation": modretro.ORIGINAL_ONLY, "inputs": inputs}
        self.assertTrue(scope.permitted(scope.current(ORIGINAL, ORIGINAL), "chromatic_engine_call", args))
        self.agent(ORIGINAL, "engine_call", **args)
        lane = self.broker.lanes.lane_for((self.profile, ORIGINAL), False)
        self.assertIn((modretro.ORIGINAL_ONLY, inputs), lane.engine.calls)
        for chat, op in ((ORIGINAL, "flash"), (ORIGINAL, "rom_build"), (V3, modretro.ORIGINAL_ONLY)):
            with self.assertRaises(Denied):
                self.agent(chat, "engine_call", operation=op, inputs=inputs)

    def test_restart_and_rotated_child_inherit_the_game_and_release(self):
        self.assertEqual(self.original.call_count, 1)
        self.broker.lanes.by_owner.clear()
        for chat, other, tool in ((ORIGINAL, V3, "scene_create"), (V3, ORIGINAL, "c_check")):
            rotated = chat + "-resumed"
            hooks.follow_rotation(old_session_id=chat, session_id=rotated)
            self.assertEqual(self.agent(rotated, "project_inspect")["engine"], chat)
            lane = self.broker.lanes.lane_for((self.profile, rotated), False)
            self.assertEqual(lane.release.pin(), self.binding(chat)["engineRelease"])
            self.assertEqual(Path(lane.selected_root), self.roots[chat])
            child = "child-" + chat
            host.on_subagent_start(child_session_id=child, parent_session_id=rotated)
            self.addCleanup(host.on_subagent_stop, child)
            policy = scope.current(child, other)
            self.assertEqual(policy.engine, chat)
            self.assertEqual(policy.root, self.roots[chat])
            self.assertTrue(policy.visible("chromatic_" + tool))
            self.assertFalse(scope.permitted(policy, "write_file", {"path": str(policy.root / "hello.txt")}))
            self.assertIn(engines.of(chat).name, chat_state.note_for({"engine": chat}))
        self.assertEqual(self.original.call_count, 2)

    def test_direct_deferred_and_nested_calls_cannot_cross_the_boundary(self):
        before = self.worker_calls()
        for chat, name, args in (
            (ORIGINAL, "c_check", {}),
            (ORIGINAL, "rom_build", {"sourcePath": "src/game.c"}),
            (ORIGINAL, "project_resource", {}),
            (ORIGINAL, "toolchain_prepare", {}),
            (V3, "actor_create", {}),
            (V3, "scene_apply", {}),
            (V3, "rom_build", {"sourcePath": "src/game.c"}),
        ):
            tool = "chromatic_" + name
            with self.subTest(chat=chat, tool=tool):
                for direct, arguments in ((tool, args), ("tool_call", {"calls": [{"name": tool, "arguments": args}]})):
                    self.assertEqual(scope.authorize(direct, arguments, chat, chat)["action"], "block")
                if name != "rom_build":
                    self.assertFalse(scope.permitted(scope.current(chat), "tool_describe", {"names": [tool]}))
                with self.assertRaises(Denied):
                    self.agent(chat, name, **args)
                with self.assertRaises(Denied):
                    self.call(chat, name, args)
        self.assertEqual(before, self.worker_calls())

    def test_project_files_and_skill_pages_of_another_engine_are_unreachable(self):
        for chat, other in ((ORIGINAL, V3), (V3, ORIGINAL)):
            access = scope.current(chat)
            other_file = self.roots[other] / "memo.txt"
            other_file.write_text("private")
            for tool in ("read_file", "write_file", "search_files"):
                self.assertFalse(scope.permitted(access, tool, {"path": str(other_file)}))
            with self.assertRaises(Denied):
                self.agent(chat, "rom_inspect", romPath=str(other_file))
            self.assertFalse(scope.permitted(access, "skill_view", {"name": "hermretro:" + engines.of(other).guide}))
            with self.assertRaises(Denied):
                self.agent(chat, "project_select", projectPath=str(self.roots[other]))
        text = workflow.context("game", self.binding(ORIGINAL), self.profile)
        self.assertIn("sourcePath", text)
        self.assertNotIn("engine-v3", text)

    def test_unknown_release_fails_closed_even_on_a_cold_page_open(self):
        registry = host.registry()
        with registry.locked():
            data = registry.load()
            data["games"][self.binding(ORIGINAL)["id"]]["engineRelease"] = engine_api.V3.pin()
            registry.save(data)
        self.broker.lanes.by_owner.clear()
        access = scope.current(ORIGINAL)
        self.assertFalse(access.visible("chromatic_toolchain_prepare"))
        self.assertFalse(access.visible("read_file"))
        self.assertIn(engines.RECOVERY, workflow.context("game", self.binding(ORIGINAL), self.profile))
        for dispatch in (self.agent, self.call):
            with self.assertRaises(Denied) as caught:
                dispatch(ORIGINAL, "project_inspect")
            self.assertEqual(caught.exception.code, "ENGINE_RELEASE_UNAVAILABLE")
        self.assertEqual(len(self.engines), 2)
        self.assertEqual(self.agent(V3, "project_inspect")["engine"], V3)

    def test_an_existing_game_refuses_a_different_engine_even_when_its_format_matches(self):
        registry = host.registry()
        registry.build_start("legacy", self.profile, kind=lambda: engines.MODRETRO)
        with self.assertRaises(library.BindingError):
            registry.bind(self.binding(ORIGINAL)["id"], "legacy", self.profile, replace=ORIGINAL)
        self.assertEqual(self.binding(ORIGINAL)["engineRelease"], engine_api.ORIGINAL.pin())

    def test_kept_chat_and_colliding_alias_cannot_reselect(self):
        registry = host.registry()
        registry.chat_kind(self.profile, "kept", lambda: ORIGINAL)
        saved = registry.build_start("kept", self.profile, kind=lambda: V3)
        self.assertEqual(saved["engineRelease"], engine_api.ORIGINAL.pin())
        registry.note_alias(self.profile, ORIGINAL, V3)
        self.assertEqual(scope.current(V3).engine, V3)
        self.assertEqual(scope.current(ORIGINAL).engine, ORIGINAL)
