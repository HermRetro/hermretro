"""A conversation keeps its engine. ModRetro can choose either format at creation only.
From Scratch and HermRetro create C projects. Existing games reopen with their saved permissions."""

import json
import unittest
from pathlib import Path
from unittest import mock

from backend import game, library
from backend.broker.broker import Denied
from backend.broker.lane import canonical_hash
from backend.hermes import host
from backend.build.gateway import build_rpcs
from backend.build import modes
from backend.game.project import game_kind
from backend.system import engines, paths
from backend.system import flags as experiments
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import isolated_home, make_c_game, make_library_game, make_project, registered_hook

PINNED = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
READ_ONLY = frozenset(t["name"] for t in PINNED if t.get("annotations", {}).get("readOnlyHint"))
CREATORS = {
    "gbdk": (("project_create", {"name": "Lily", "template": "c"}),),
    "gbstudio": (
        ("project_create", {"name": "Lily", "template": "starter"}),
        ("project_create_blank", {"name": "Lily"}),
    ),
}
SWITCH = {"gbdk": True, "gbstudio": False}
REFUSAL = {
    "gbdk": ("MADE_IN_C", "From Scratch uses a C project with GBDK", "Keep the game in C if a build fails"),
    "gbstudio": ("ENGINE_MISMATCH", engines.REFUSAL),
}
EDITS = {"gbdk": ("graphics_to_c", {"sourcePath": "assets/title.png"}), "gbstudio": ("settings_update", {})}


class Maker(EngineStub):
    """A worker whose creators make the project they were asked for, of the kind its template is."""

    pid, ready_seconds, meta = 0, 0.0, None

    def call_tool(self, tool, arguments, timeout=None, meta=None):
        self.meta = meta
        if tool == "project_create":
            self.creation_meta = meta
        if tool == "project_select":
            self.root = Path(arguments["projectPath"]).parent
        if tool not in ("project_create", "project_create_blank"):
            return super().call_tool(tool, arguments, timeout)
        self.calls.append((tool, arguments))
        where = Path(arguments["destinationPath"])
        self.root = (make_c_game if arguments.get("template") == "c" else make_project)(where.parent, where.name)
        return {"content": [], "structuredContent": {"success": True, "projectRoot": str(self.root)}}

    def list_tools(self):
        return PINNED, []

    def alive(self):
        return not self.closed


class BrokerCase(unittest.TestCase):
    """A broker whose workers make the project a creator asks for, with Custom games off in the environment."""

    def setUp(self):
        self.home = isolated_home(self)
        self.broker = bare_broker(
            games=host.registry(),
            tools={t["name"]: t for t in PINNED},
            read_only=READ_ONLY,
            pinned_hash=canonical_hash(PINNED),
            writer_handoff_idle=60.0,
        )
        self.broker.owner_of = lambda request: (host.profile_identity(), request["conversation"])
        self.engines = []
        self.broker.lanes.new_engine = self.new_engine
        self.selection = self.enterContext(mock.patch.object(experiments, "read", return_value=experiments.Selection()))
        self.ctx = mock.Mock()
        self.chats = 0

    def new_engine(self, _name, workspace=None):
        self.engines.append(Maker(self.home.base))
        return self.engines[-1]

    def call(self, chat, tool, arguments=None):
        return self.broker.call({"conversation": chat, "tool": tool, "arguments": arguments or {}})

    def worker_calls(self) -> int:
        return sum(len(engine.calls) for engine in self.engines)


class NewGameKind(BrokerCase):
    def start(self, on: bool, *, engine=None) -> str:
        self.chats += 1
        chat = f"new-game-{self.chats}"
        self.selection.return_value = experiments.Selection(engine=engine or ("gbdk" if on else "gbstudio"))
        self.assertTrue(build_rpcs.rpc_build(self.ctx)({"action": "start", "stored": chat})["ok"])
        return chat

    def binding(self, chat):
        return host.registry().binding_for(host.profile_identity(), [chat])

    def create(self, chat, creator):
        tool, arguments = creator
        folder = paths.games_dir(create=True) / f"{chat}-{tool}-{arguments.get('template', 'blank')}"
        return self.call(chat, tool, {**arguments, "destinationPath": str(folder), "select": True})

    def plain(self, on: bool) -> str:
        """A studio chat that did not start from New Game, after its first turn with Custom games ``on`` or off."""
        self.chats += 1
        chat = f"plain-{self.chats}"
        self.selection.return_value = experiments.Selection(engine="gbdk" if on else "gbstudio")
        registered_hook("pre_llm_call", self.ctx)(session_id=chat, is_first_turn=True)
        return chat

    def refused(self, chat, creator, made_in, bound="pending"):
        calls = self.worker_calls()
        with self.assertRaises(Denied) as denied:
            self.create(chat, creator)
        code, *messages = REFUSAL[made_in]
        self.assertEqual(denied.exception.code, code)
        for message in messages:
            self.assertIn(message, str(denied.exception))
        if made_in == "gbdk":
            self.assertIn("Nothing was changed.", str(denied.exception))
        self.assertEqual(self.worker_calls(), calls, "no worker ran it")
        self.assertEqual(self.binding(chat)[0], bound)

    def made(self, chat, creator, made_in):
        self.assertTrue(self.create(chat, creator)["ok"])
        kind, entry = self.binding(chat)
        self.assertEqual(kind, "game")
        self.assertEqual(game_kind(Path(entry["projectRoot"])), made_in)
        self.assertTrue(self.call(chat, "rom_build")["ok"], "and builds it")

    def test_studio_dispatch_checks_the_engine_before_starting_a_worker(self):
        chat = self.start(False, engine="hermretro")
        self.assertEqual(self.binding(chat)[1]["engine"], "hermretro")
        with self.assertRaises(Denied) as denied:
            self.broker.call(
                {"conversation": chat, "tool": "scene_create", "origin": {"studio": True}, "arguments": {}}
            )
        self.assertEqual(denied.exception.code, "ENGINE_MISMATCH")
        self.assertFalse(self.engines)

    def test_guided_sequence_arrives_once_in_order_without_the_single_hold_default(self):
        chat = self.start(False, engine=engines.MODRETRO)
        self.assertTrue(self.create(chat, CREATORS["gbstudio"][1])["ok"])
        request = {"conversation": chat, "tool": "emulator_step", "origin": {"studio": True}}
        route = {"inputs": "select:4 -:120 a:4 left:4 a:4 down:4 a:4 right:4 a:4 -:420"}
        with self.assertRaises(Denied):
            self.broker.call({**request, "arguments": route})
        game = self.binding(chat)[1]
        policy = library.Access(engines.MODRETRO, root=Path(game["projectRoot"]), mode=modes.GUIDED)
        with mock.patch.object(library, "engine_access", return_value=policy):
            start = self.worker_calls()
            for extras in ({"sampleCount": 2}, {"inputs": []}, {"routePath": "scratch/check.json"}):
                with self.assertRaises(Denied):
                    self.broker.call({**request, "arguments": {**route, **extras}})
            self.assertEqual(self.worker_calls(), start)
            self.broker.call({**request, "arguments": route})
            self.assertEqual(self.worker_calls(), start + 1)
            worker = self.engines[-1]
            self.assertEqual(worker.calls[-1], ("emulator_step", {**route, "detail": "full"}))
            self.assertTrue(worker.meta["hermretro/modretro"])
            self.broker.call({**request, "arguments": {"buttons": [], "frames": 10}})
            self.assertEqual(worker.calls[-1][1]["sampleCount"], 4)

    def test_the_worker_hears_what_the_chats_agent_lacks_and_nothing_for_the_studios_own_calls(self):
        for engine in engines.ENGINES:
            with self.subTest(engine):
                chat = self.start(False, engine=engine)
                call = {"conversation": chat, "tool": "toolchain_doctor", "arguments": {}}
                with mock.patch(
                    "backend.broker.original.start",
                    side_effect=lambda node, folder, client: self.new_engine(client, folder),
                ) as original:
                    self.broker.node = "node"
                    self.broker.call({**call, "origin": {"studio": True}})
                    self.assertEqual(original.called, not engines.of(engine).studio_metadata)
                worker = self.engines[-1]
                expected = {"hermretro/withheld": engines.withheld(engine, self.broker.tools)}
                if engine == engines.MODRETRO:
                    expected["hermretro/modretro"] = True
                self.assertEqual(
                    worker.meta, {} if not engines.of(engine).studio_metadata else expected, "an agent's call"
                )
                self.broker.call(call)
                self.assertIsNone(worker.meta, "the page's call")

    def test_original_game_keeps_its_server_when_a_page_opens_it_first(self):
        chat = self.start(False, engine=engines.ORIGINAL)
        self.assertNotIn("sourceWorkspace", self.binding(chat)[1])
        self.selection.return_value = experiments.Selection(engine=engines.MODRETRO)
        self.broker.node = "node"
        with mock.patch(
            "backend.broker.original.start", side_effect=lambda node, folder, client: self.new_engine(client, folder)
        ) as original:
            self.made(chat, CREATORS["gbstudio"][0], "gbstudio")
            self.assertEqual(self.binding(chat)[1]["engine"], engines.ORIGINAL)
            self.broker.lanes.by_owner.clear()
            self.call(chat, "project_inspect")
            self.assertEqual(original.call_count, 2)
            self.assertEqual(len(self.engines), 2)

    def test_only_a_v2_chat_can_ask_for_the_runtime_at_creation_and_compile_time(self):
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO, engines.SCRATCH):
            with self.subTest(engine):
                chat = self.start(False, engine=engine)
                folder = paths.games_dir(create=True) / chat
                self.selection.return_value = experiments.Selection(engine=engines.HERMRETRO_V2)
                request = {
                    "conversation": chat,
                    "origin": {"studio": True},
                    "_meta": {"hermretro/runtime": 2},
                }
                for tool, arguments in (
                    ("project_create", {"name": chat, "destinationPath": str(folder), "template": "c", "select": True}),
                    ("c_check", {}),
                ):
                    result = self.broker.call({**request, "tool": tool, "arguments": arguments})
                    self.assertTrue(result["ok"], result)
                    meta = {"hermretro/withheld": engines.withheld(engine, self.broker.tools)}
                    if engine == engines.HERMRETRO_V2:
                        meta["hermretro/runtime"] = 2
                    worker = self.engines[-1]
                    self.assertEqual(worker.creation_meta if tool == "project_create" else worker.meta, meta, tool)
                self.assertEqual(self.binding(chat)[1]["engine"], engine)

    def test_observe_gets_the_bound_runtime_for_single_frame_scaling(self):
        for engine, version in ((engines.HERMRETRO_V3, 3), (engines.HERMRETRO_V2, 2), (engines.SCRATCH, None)):
            with self.subTest(engine):
                chat = self.start(False, engine=engine)
                self.assertTrue(self.create(chat, CREATORS["gbdk"][0])["ok"])
                request = {
                    "conversation": chat,
                    "tool": "emulator_observe",
                    "arguments": {"scale": 6 if version == 3 else 4},
                    "_meta": {"hermretro/runtime": 2 if version == 3 else 3},
                }
                result = self.broker.call({**request, "origin": {"studio": True}})
                self.assertTrue(result["ok"], result)
                worker = self.engines[-1]
                self.assertEqual(worker.calls[-1], ("emulator_observe", request["arguments"]))
                self.assertEqual(worker.meta.get("hermretro/runtime"), version)
                self.broker.call(request)
                self.assertIsNone(worker.meta, "the page's call")

    def test_converted_build_requires_the_same_v3_chat_and_directory(self):
        chat = self.start(False, engine=engines.HERMRETRO_V3)
        self.assertTrue(self.create(chat, CREATORS["gbdk"][0])["ok"])
        selected = library.engine_access(self.broker.games, host.profile_identity(), [chat])
        key = selected.source_identity
        request = {
            "conversation": chat,
            "origin": {"studio": True},
            "tool": "rom_build",
            "arguments": {},
        }
        self.assertTrue(key)
        for wrong in (None, ["/elsewhere", *key[1:]], [*key[:2], key[-1] + 1]):
            with self.assertRaises(Denied) as refused:
                self.broker.call({**request, "policy": {"converted_game": wrong}})
            self.assertEqual(refused.exception.code, "PROJECT_CHANGED")
        self.assertFalse(any(name == "rom_build" for name, _ in self.engines[-1].calls))
        self.assertTrue(self.broker.call({**request, "policy": {"converted_game": key}})["ok"])
        self.assertEqual(self.engines[-1].meta["hermretro/runtime"], 3)

    def test_foundation_is_taken_from_the_v2_request_only(self):
        chat = self.start(False, engine=engines.HERMRETRO_V2)
        folder = paths.games_dir(create=True) / chat
        result = self.broker.call(
            {
                "conversation": chat,
                "origin": {"studio": True},
                "_meta": {"hermretro/foundation": "runtime"},
                "tool": "project_create",
                "arguments": {
                    "name": chat,
                    "destinationPath": str(folder),
                    "template": "c",
                    "select": True,
                    "foundation": "bare",
                },
            }
        )
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.engines[-1].creation_meta["hermretro/foundation"], "bare")

    def test_only_resolved_hermretro_calls_get_playtest_metadata(self):
        for engine in ("gbstudio", "gbdk", "hermretro", "hermretro_v2"):
            chat = self.start(False, engine=engine)
            self.made(
                chat,
                CREATORS["gbstudio" if engine == "gbstudio" else "gbdk"][0],
                "gbstudio" if engine == "gbstudio" else "gbdk",
            )
            request = {
                "conversation": chat,
                "origin": {"studio": True},
                "arguments": {},
                "_meta": {"hermretro/playtests": True, "hermretro/runtime": 2},
            }
            expected = {"hermretro/withheld": engines.withheld(engine, self.broker.tools)}
            if engine == engines.MODRETRO:
                expected["hermretro/modretro"] = True
            if engine in ("hermretro", "hermretro_v2", "hermretro_v3"):
                expected["hermretro/playtests"] = True
            for tool in ("emulator_step", "rom_build"):
                self.broker.call({**request, "tool": tool})
                runtime = {"hermretro/runtime": 2} if engine == "hermretro_v2" else {}
                self.assertEqual(self.engines[-1].meta, {**expected, **runtime})
            if engine in ("hermretro", "hermretro_v2", "hermretro_v3"):
                self.broker.call({**request, "tool": "emulator_trials"})
                self.assertEqual(self.engines[-1].meta, expected)
            else:
                with self.assertRaises(Denied):
                    self.broker.call({**request, "tool": "emulator_trials"})
            with self.assertRaises(Denied):
                self.call(chat, "emulator_trials")

    def test_the_start_records_the_kind_the_switch_says(self):
        for made_in, on in SWITCH.items():
            kind, record = self.binding(self.start(on))
            self.assertEqual((kind, record["kind"]), ("pending", made_in))

    def test_from_scratch_refuses_studio_creators_before_any_worker(self):
        for creator in CREATORS["gbstudio"]:
            with self.subTest(creator=creator):
                self.refused(self.start(True), creator, "gbdk")

    def test_modretro_c_keeps_its_profile_across_creation_rebinding_and_builds(self):
        registry, profile = host.registry(), host.profile_identity()
        for chat in (self.start(False), self.plain(False)):
            with self.subTest(chat=chat):
                self.selection.return_value = experiments.Selection(engine="hermretro")
                request = {"conversation": chat, "origin": {"studio": True}}
                folder = paths.games_dir(create=True).resolve() / chat
                arguments = {"name": chat, "template": "c", "destinationPath": str(folder), "select": True}
                self.assertTrue(self.broker.call({**request, "tool": "project_create", "arguments": arguments})["ok"])
                kind, entry = self.binding(chat)
                self.assertEqual((kind, entry["kind"], entry["engine"]), ("game", "gbdk", engines.MODRETRO_C))
                self.assertEqual(entry["mode"], "build_it")
                self.assertTrue(registry.unbind(entry["id"], chat, profile))
                reopened = chat + "-again"
                registry.bind(entry["id"], reopened, profile)
                access = library.engine_access(host.registry(), profile, [reopened])
                self.assertEqual((access.engine, access.root, access.native_chat), (engines.MODRETRO_C, folder, True))
                request["conversation"] = reopened
                result = self.broker.call({**request, "tool": "rom_build"})
                self.assertEqual((result["engine"], result["nativeChat"]), (engines.MODRETRO_C, True))
                worker = self.engines[-1]
                self.assertIn(("project_select", {"projectPath": str(folder / "gbdk.json")}), worker.calls)
                self.assertEqual(worker.calls[-1], ("rom_build", {"outputPath": "build/game.gbc", "detail": "full"}))
                self.assertEqual(
                    worker.meta,
                    {
                        "hermretro/modretro": True,
                        "hermretro/withheld": engines.withheld(engines.MODRETRO_C, self.broker.tools),
                    },
                )
                for tool in ("scene_create", "c_check", "graphics_to_c", "emulator_trials"):
                    with self.assertRaises(Denied):
                        self.broker.call({**request, "tool": tool})

    def test_existing_c_projects_cannot_be_claimed_through_the_creation_choice(self):
        registry, profile = host.registry(), host.profile_identity()
        root = make_c_game(self.home.base / "elsewhere", "Loose")
        with self.assertRaises(Denied) as denied:
            self.call(self.plain(False), "project_select", {"projectPath": str(root)})
        self.assertEqual(denied.exception.code, "ENGINE_MISMATCH")
        entry = registry.upsert(str(root))
        pending = self.start(False)
        with self.assertRaises(library.BindingError):
            registry.claim_pending(entry["id"], profile, [pending])
        with self.assertRaises(library.BindingError):
            registry.bind(entry["id"], pending, profile)
        self.assertEqual(self.binding(pending)[0], "pending")
        self.assertNotIn("engine", registry.get(entry["id"]))
        registry.bind(entry["id"], "plain-c", profile)
        self.assertEqual(library.engine_access(registry, profile, ["plain-c"]).engine, engines.SCRATCH)

    def test_a_creation_receipt_for_another_folder_cannot_claim_it(self):
        chat = self.start(False)
        root = make_c_game(self.home.base / "elsewhere", "Other")
        destination = self.home.base / "Requested"
        observed = host.registry().observe(
            "project_create",
            {"template": "c", "destinationPath": str(destination)},
            {"projectRoot": str(root)},
            False,
            lane_root=None,
            conversation_id=chat,
            profile=host.profile_identity(),
        )
        self.assertIsNone(observed)
        self.assertEqual(self.binding(chat)[0], "pending")
        self.assertIsNone(host.registry().entry_for(str(root)))

    def test_a_starter_returning_a_c_descriptor_cannot_change_the_engine(self):
        chat = self.start(False)
        root = make_c_game(self.home.base / "elsewhere", "Wrong")
        with self.assertRaises(library.BindingError):
            host.registry().observe(
                "project_create",
                {"template": "starter"},
                {"projectRoot": str(root)},
                False,
                lane_root=None,
                conversation_id=chat,
                profile=host.profile_identity(),
            )
        self.assertEqual(self.binding(chat)[0], "pending")
        self.assertIsNone(host.registry().entry_for(str(root)))

    def test_a_c_creation_receipt_needs_one_real_descriptor(self):
        chat = self.start(False)
        root = make_c_game(self.home.base, "Ambiguous")
        (root / "other.gbsproj").write_text("{}")
        with self.assertRaises(library.BindingError):
            host.registry().observe(
                "project_create",
                {"template": "c"},
                {"projectRoot": str(root)},
                False,
                lane_root=None,
                conversation_id=chat,
                profile=host.profile_identity(),
            )
        self.assertEqual(self.binding(chat)[0], "pending")
        self.assertIsNone(host.registry().entry_for(str(root)))

    def test_a_creator_of_its_kind_makes_a_game_of_that_kind(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[made_in]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.made(self.start(on), creator, made_in)

    def test_the_switch_flipped_after_the_start_changes_nothing_for_that_conversation(self):
        for made_in, on in SWITCH.items():
            with self.subTest(made_in=made_in):
                chat = self.start(on)
                with mock.patch.object(
                    experiments, "read", return_value=experiments.Selection(engine="gbstudio" if on else "gbdk")
                ):
                    self.assertEqual(self.binding(chat)[1]["kind"], made_in)
                    if on:
                        self.refused(chat, CREATORS["gbstudio"][0], made_in)
                    self.made(chat, CREATORS[made_in][0], made_in)

    def test_a_pending_record_from_before_kinds_makes_a_gb_studio_game(self):
        registry = host.registry()
        registry.build_start("older", host.profile_identity())
        with registry.locked():
            data = registry.load()
            del data["pending"]["older"]["kind"]
            registry.save(data)
        self.assertNotIn("kind", self.binding("older")[1])
        self.refused("older", CREATORS["gbdk"][0], "gbstudio")
        self.made("older", CREATORS["gbstudio"][1], "gbstudio")

    def test_a_plain_from_scratch_chat_refuses_studio_creators(self):
        for creator in CREATORS["gbstudio"]:
            with self.subTest(creator=creator):
                self.refused(self.plain(True), creator, "gbdk", bound=None)

    def test_chats_missing_a_saved_mode_cannot_acquire_modretro_c(self):
        registry = host.registry()
        for section, chat, bound in (("pending", self.start(False), "pending"), ("chatKinds", self.plain(False), None)):
            with self.subTest(section=section):
                with registry.locked():
                    data = registry.load()
                    del data[section][chat]["mode"]
                    registry.save(data)
                self.refused(chat, CREATORS["gbdk"][0], "gbstudio", bound=bound)

    def test_a_plain_chat_makes_a_game_of_the_kind_its_first_turn_kept(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[made_in]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.made(self.plain(on), creator, made_in)

    def test_the_switch_flipped_after_a_plain_chats_first_turn_changes_nothing_for_it(self):
        for made_in, on in SWITCH.items():
            with self.subTest(made_in=made_in):
                chat = self.plain(on)
                with mock.patch.object(
                    experiments, "read", return_value=experiments.Selection(engine="gbstudio" if on else "gbdk")
                ):
                    registered_hook("pre_llm_call", self.ctx)(session_id=chat)
                    if on:
                        self.refused(chat, CREATORS["gbstudio"][0], made_in, bound=None)
                    self.made(chat, CREATORS[made_in][0], made_in)

    def test_a_chat_no_turn_kept_a_kind_for_creates_either_kind(self):
        for flags in ("", "custom_games"):
            with mock.patch.object(
                experiments, "read", return_value=experiments.Selection(engine="gbdk" if flags else "gbstudio")
            ):
                for made_in, creators in CREATORS.items():
                    for creator in creators:
                        with self.subTest(flags=flags, creator=creator):
                            self.chats += 1
                            self.made(f"plain-{self.chats}", creator, made_in)

    def test_opening_a_project_is_refused_with_its_own_kinds_creator(self):
        loose = make_project(self.home.base / "elsewhere", "Loose")
        for made_in, on in SWITCH.items():
            with self.assertRaises(Denied) as denied:
                self.call(self.start(on), "project_select", {"projectPath": str(loose)})
            self.assertEqual(denied.exception.code, "NEW_GAME_ONLY")
            self.assertIn(f"project with {engines.of(made_in).new_project}.", str(denied.exception))

    def test_a_games_own_conversation_selects_builds_and_edits_it_whatever_the_switch(self):
        games = {
            "gbdk": make_library_game(self.home, "Dot Run", c=True, chat="c-chat"),
            "gbstudio": make_library_game(self.home, "Bee Run", chat="gbs-chat"),
        }
        chats = {"gbdk": "c-chat", "gbstudio": "gbs-chat"}
        for flags in ("", "custom_games"):
            with mock.patch.object(
                experiments, "read", return_value=experiments.Selection(engine="gbdk" if flags else "gbstudio")
            ):
                for kind, (_id, root) in games.items():
                    with self.subTest(flags=flags, kind=kind):
                        project = game.game_project_file(root)
                        self.assertTrue(self.call(chats[kind], "project_select", {"projectPath": str(project)})["ok"])
                        self.assertTrue(self.call(chats[kind], "rom_build")["ok"])
                        self.assertTrue(self.call(chats[kind], *EDITS[kind])["ok"])


if __name__ == "__main__":
    unittest.main()
