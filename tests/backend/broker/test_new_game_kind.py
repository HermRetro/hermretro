"""A New Game conversation makes the kind of game its pending record names, through the broker: the build RPC's start
records ``gbdk`` while Custom games is on and ``gbstudio`` while it is off, a creator of the other kind is refused before
any worker starts, and the right one makes a game of that kind. Any other studio chat makes the kind its first turn
kept, in the same way. A game's own conversation selects, builds and edits its game of either kind whatever the switch
says."""

import json
import unittest
from pathlib import Path
from unittest import mock

from backend import game
from backend.broker.broker import Denied
from backend.broker.lane import canonical_hash
from backend.hermes import host
from backend.build.gateway import build_rpcs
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
OTHER = {"gbdk": "gbstudio", "gbstudio": "gbdk"}
SWITCH = {"gbdk": True, "gbstudio": False}
REFUSAL = {
    "gbdk": ("MADE_IN_C", "From Scratch uses a C project with GBDK", "Keep the game in C if a build fails"),
    "gbstudio": ("CUSTOM_GAMES_OFF", "ModRetro uses GB Studio", "Use a local engine plugin for custom C scenes"),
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
        return [], []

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
            pinned_hash=canonical_hash([]),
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

    def test_the_worker_hears_what_the_chats_agent_lacks_and_nothing_for_the_studios_own_calls(self):
        for engine in engines.ENGINES:
            with self.subTest(engine):
                chat = self.start(False, engine=engine)
                call = {"conversation": chat, "tool": "toolchain_doctor", "arguments": {}}
                self.broker.call({**call, "origin": {"studio": True}})
                worker = self.engines[-1]
                self.assertEqual(
                    worker.meta, {"hermretro/withheld": engines.withheld(engine, self.broker.tools)}, "an agent's call"
                )
                self.broker.call(call)
                self.assertIsNone(worker.meta, "the page's call")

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
            if engine in ("hermretro", "hermretro_v2"):
                expected["hermretro/playtests"] = True
            for tool in ("emulator_step", "rom_build"):
                self.broker.call({**request, "tool": tool})
                runtime = {"hermretro/runtime": 2} if engine == "hermretro_v2" else {}
                self.assertEqual(self.engines[-1].meta, {**expected, **runtime})
            if engine in ("hermretro", "hermretro_v2"):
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

    def test_a_creator_of_the_other_kind_is_refused_before_any_worker(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[OTHER[made_in]]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.refused(self.start(on), creator, made_in)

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
                    self.refused(chat, CREATORS[OTHER[made_in]][0], made_in)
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

    def test_a_plain_chat_is_refused_a_creator_of_the_other_kind_than_its_first_turn_kept(self):
        for made_in, on in SWITCH.items():
            for creator in CREATORS[OTHER[made_in]]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.refused(self.plain(on), creator, made_in, bound=None)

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
                    self.refused(chat, CREATORS[OTHER[made_in]][0], made_in, bound=None)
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
