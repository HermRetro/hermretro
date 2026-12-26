"""A benchmark run keeps its batch or trial engine, including ModRetro's choice of project format."""

import unittest
from pathlib import Path
from unittest import mock

from backend import game, library
from backend.runs import batches
from backend.broker.broker import Denied
from backend.game.project import game_kind
from backend.system import engines
from backend.system import flags as experiments
from tests.backend.broker.test_new_game_kind import CREATORS, EDITS, REFUSAL, SWITCH, BrokerCase
from tests.support import registered_hook

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}


class RunKind(BrokerCase):
    def run_chat(self, kind: str | None) -> str:
        """A run's chat of a batch recorded with ``kind`` (None: recorded before batches named one)."""
        self.chats += 1
        chat = f"bench-chat-{self.chats}"
        made = batches.create(f"{self.chats:016x}", {"name": None, "text": "Make a game."}, [OPUS], "high", 300)
        if kind is None:
            batches.update(made["id"], lambda body: (body.pop("kind"), body.pop("engine")))
        else:
            batches.update(made["id"], lambda body: body.update(kind=kind, engine=kind))
        batches.write_run(made["id"], made["runs"][0]["folder"], batches.RUN, {})
        batches.set_active(made["id"], chat, made["runs"][0]["folder"])
        self.game = batches.game_path(made["id"], made["runs"][0]["folder"])
        return chat

    def create(self, chat, creator):
        tool, arguments = creator
        return self.call(chat, tool, {**arguments, "destinationPath": str(self.game), "select": True})

    def refused(self, chat, creator, made_in):
        calls = self.worker_calls()
        with self.assertRaises(Denied) as denied:
            self.create(chat, creator)
        self.assertEqual((denied.exception.code, str(denied.exception)), engines.of(made_in).other_format)
        for message in REFUSAL[made_in][1:]:
            self.assertIn(message, str(denied.exception))
        self.assertEqual(self.worker_calls(), calls, "no worker ran it")
        self.assertFalse(self.game.exists())

    def made(self, chat, creator, made_in):
        self.assertTrue(self.create(chat, creator)["ok"])
        self.assertEqual(game_kind(self.game), made_in)
        project = game.game_project_file(self.game)
        self.assertTrue(self.call(chat, "project_select", {"projectPath": str(project)})["ok"])
        self.assertTrue(self.call(chat, "rom_build")["ok"], "and builds it")
        self.assertTrue(self.call(chat, *EDITS[made_in])["ok"], "and edits it")

    def test_from_scratch_refuses_studio_creators_before_any_worker(self):
        for creator in CREATORS["gbstudio"]:
            with self.subTest(creator=creator):
                self.refused(self.run_chat("gbdk"), creator, "gbdk")

    def test_modretro_c_run_keeps_its_profile_and_unattended_mode(self):
        chat = self.run_chat("gbstudio")
        self.assertTrue(self.create(chat, CREATORS["gbdk"][0])["ok"])
        self.assertTrue(self.call(chat, "project_select", {"projectPath": str(self.game / "gbdk.json")})["ok"])
        registry = self.broker.games
        self.assertFalse(registry.load()["games"])
        self.assertEqual(registry.entry_for(str(self.game))["engine"], engines.MODRETRO_C)
        access = library.engine_access(registry, "profile", [chat])
        self.assertEqual((access.engine, access.root, access.mode), (engines.MODRETRO_C, self.game, "unattended"))
        request = {"conversation": chat, "origin": {"studio": True}}
        self.assertTrue(self.broker.call({**request, "tool": "rom_build"})["ok"])
        self.assertTrue(self.broker.call({**request, "tool": "emulator_run"})["ok"])
        self.assertTrue(self.engines[-1].meta["hermretro/audio"])
        with self.assertRaises(Denied):
            self.broker.call({**request, "tool": "graphics_to_c"})

    def test_a_creator_of_its_kind_makes_the_runs_game_of_that_kind(self):
        for made_in in CREATORS:
            for creator in CREATORS[made_in]:
                with self.subTest(made_in=made_in, creator=creator):
                    self.made(self.run_chat(made_in), creator, made_in)

    def test_the_switch_as_it_stands_now_never_reaches_a_run(self):
        for made_in, flags in (("gbstudio", "custom_games"), ("gbdk", "")):
            with (
                self.subTest(made_in=made_in),
                mock.patch.object(
                    experiments, "read", return_value=experiments.Selection(engine="gbdk" if flags else "gbstudio")
                ),
            ):
                chat = self.run_chat(made_in)
                if made_in == "gbdk":
                    self.refused(chat, CREATORS["gbstudio"][0], made_in)
                self.made(chat, CREATORS[made_in][0], made_in)

    def test_a_runs_turn_with_the_switch_the_other_way_is_told_nothing_and_holds_its_batchs_kind(self):
        for made_in, on in SWITCH.items():
            with self.subTest(made_in=made_in):
                chat = self.run_chat(made_in)
                self.selection.return_value = experiments.Selection(engine="gbstudio" if on else "gbdk")
                self.assertIsNone(registered_hook("pre_llm_call", self.ctx)(session_id=chat, is_first_turn=True))
                if made_in == "gbdk":
                    self.refused(chat, CREATORS["gbstudio"][0], made_in)
                self.made(chat, CREATORS[made_in][0], made_in)

    def test_a_batch_from_before_kinds_makes_a_gb_studio_game(self):
        chat = self.run_chat(None)
        self.refused(chat, CREATORS["gbdk"][0], "gbstudio")
        self.made(chat, CREATORS["gbstudio"][1], "gbstudio")

    def test_a_chat_that_is_no_runs_is_not_held_to_a_kind(self):
        self.run_chat("gbdk")
        folder = Path(self.home.base) / "loose"
        for number, creator in enumerate((*CREATORS["gbdk"], *CREATORS["gbstudio"])):
            tool, arguments = creator
            with self.subTest(creator=creator):
                where = str(folder / f"game-{number}")
                self.assertTrue(self.call(f"plain-chat-{number}", tool, {**arguments, "destinationPath": where})["ok"])


if __name__ == "__main__":
    unittest.main()
