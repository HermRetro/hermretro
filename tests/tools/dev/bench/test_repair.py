"""Seeded repair trials use their own project and never contact Hermes in these tests."""

import io
import json
import os
import sys
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest import mock

from tests.support import isolated_home, make_rom, record_build
from tests.tools.dev.bench.test_run import cli

import bench
from bench import chat as bench_chat
from bench import repair


class RepairTest(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.base = home.base
        self.run = home.base / "trial"
        self.run.mkdir()
        self.game = self.run / "game"

    def test_c_copy_contains_both_faults_and_the_prompt_names_neither(self):
        source = repair.EXAMPLES / "c/src/main.c"
        original = source.read_text()
        (prompt,) = repair.prepare(self.run, "hermretro_engine")
        message = prompt.read_text()
        self.assertIn(str(self.game / "gbdk.json"), message)
        self.assertNotIn("invisible", message)
        self.assertNotIn("at spawn", message)
        seeded = (self.game / "src/main.c").read_text()
        self.assertIn("dx >= -109", seeded)
        self.assertNotIn("RGB(31,23,8)", seeded)
        self.assertEqual(source.read_text(), original)
        with self.assertRaises(FileExistsError):
            repair.prepare(self.run, "hermretro_engine")

    def test_hermretro_uses_c_files_and_its_own_trial_name(self):
        (prompt,) = repair.prepare(self.run, "hermretro_engine")
        self.assertEqual(prompt.name, "repair-hermretro_engine.txt")
        self.assertTrue((self.game / "gbdk.json").is_file())
        registry = bench_chat.library.Registry(repair.paths.library_dir())
        before = registry.load()
        with mock.patch.object(bench.hermes, "gateway_rpc", return_value={}), self.assertRaises(bench.BenchError):
            bench_chat.prepare_session("hermretro", self.base, self.base, "hermretro_engine", self.run)
        self.assertEqual(registry.load(), before)
        self.assertEqual(bench_chat.command(prompt, "hermretro", "saved")[-2:], ["--resume", "saved"])

    def test_only_the_north_facing_frame_loses_its_tiles(self):
        sprite = Path("assets/sprites/workshop_player.png.gbsres")
        before = json.loads((repair.WORKSHOP / sprite).read_text())
        (prompt,) = repair.prepare(self.run, "original_modretro")
        self.assertIn(str(self.game / "project.gbsproj"), prompt.read_text())
        self.assertNotIn("facing up", prompt.read_text())
        north = before["states"][0]["animations"][2]["frames"][0]
        self.assertTrue(north["tiles"])
        north["tiles"] = []
        self.assertEqual(json.loads((self.game / sprite).read_text()), before)

    def gateway(self, profile, method, params):
        self.assertEqual(profile, "hermretro")
        if method == "session.create":
            self.assertEqual(params["source"], "oneshot")
            return {"stored_session_id": "one"}
        self.assertEqual(method, "plugin.hermretro.build")
        self.assertEqual(params["action"], "bind")
        registry = bench_chat.library.Registry(repair.paths.library_dir())
        game = registry.bind(params["game"], params["stored"], "studio")
        self.assertEqual(game["engine"], "hermretro_engine")
        return {"game": game["id"], "session": game["session"]}

    def test_cli_sends_one_prompt_for_the_switched_kind_outside_the_normal_run_history(self):
        home = self.base / "hermes"
        runs = self.base / "bench"
        with (
            mock.patch.object(bench, "RUNS", runs),
            mock.patch.object(bench.hermes, "hermes_root", return_value=home),
            mock.patch.object(bench.hermes, "plugin_home", return_value=repair.paths.hermretro_home()),
            mock.patch.object(bench, "current_gateway"),
            mock.patch.object(bench, "no_other_copy_games"),
            mock.patch.object(bench, "prepare_studio", return_value="hermretro_engine"),
            mock.patch.object(cli.shutil, "which", return_value="available"),
            mock.patch.object(bench_chat, "workspace", return_value=(home, None)),
            mock.patch.object(bench.hermes, "gateway_rpc", side_effect=self.gateway),
            mock.patch.object(
                bench_chat, "command", return_value=[sys.executable, "-c", "print('session_id: one')"]
            ) as chat,
            mock.patch.object(repair, "emulator"),
            mock.patch.object(repair, "score", return_value=1) as score,
            redirect_stdout(io.StringIO()),
        ):
            self.assertEqual(cli.main(["bench", "repair"]), 1)
        self.assertFalse(runs.exists())
        (trial,) = (self.base / "bench-repair").iterdir()
        prompt = trial / "repair-hermretro_engine.txt"
        chat.assert_called_once_with(prompt, "hermretro", "one")
        score.assert_called_once_with(trial)
        record = bench.run_record(trial)
        self.assertEqual(record["kind"], "gbdk")
        self.assertEqual(record["games"]["repair-hermretro_engine"]["session"], "one")
        self.assertEqual(record["games"]["repair-hermretro_engine"]["prompt"], prompt.read_text())
        self.assertTrue((trial / "game/gbdk.json").is_file())

    def built(self):
        repair.prepare(self.run, "original_modretro")
        (self.game / "build").mkdir()
        (self.game / "build/game.gbc").write_bytes(make_rom())
        record_build(self.game)
        bench.write_record(
            self.run,
            {
                "engine": "original_modretro",
                "kind": "gbstudio",
                "games": {"repair-original_modretro": {"exit": 0, "log": "repair-original_modretro.log"}},
            },
        )

    def test_rescore_passes_the_verified_bytes_to_the_probe_without_a_chat(self):
        self.built()
        with (
            mock.patch.object(bench, "run") as chat,
            mock.patch.object(repair, "emulator", return_value=Path("pyboy-python")),
            mock.patch.object(repair.subprocess, "run") as probe,
            redirect_stdout(io.StringIO()),
        ):
            probe.return_value.returncode = 1
            self.assertEqual(cli.main(["bench", "repair", "--run", str(self.run)]), 1)
            chat.assert_not_called()
            self.assertEqual(probe.call_args.args[0][-1], "gbstudio")
            self.assertEqual(probe.call_args.kwargs["input"], (self.game / "build/game.gbc").read_bytes())

    def test_a_failed_chat_or_stale_build_never_reaches_pyboy(self):
        self.built()
        record = bench.run_record(self.run)
        result = record["games"]["repair-original_modretro"]
        with mock.patch.object(repair, "emulator") as emulator, redirect_stdout(io.StringIO()):
            result["exit"] = 3
            bench.write_record(self.run, record)
            with self.assertRaisesRegex(bench.BenchError, "chat"):
                repair.score(self.run)
            result["exit"] = 0
            bench.write_record(self.run, record)
            (self.game / "project.gbsproj").write_text("{}")
            with self.assertRaisesRegex(bench.BenchError, "changed"):
                repair.score(self.run)
            record_build(self.game, ok=False)
            with self.assertRaisesRegex(bench.BenchError, "failed"):
                repair.score(self.run)
            emulator.assert_not_called()

    def test_missing_emulator_fails_before_chat(self):
        err = io.StringIO()
        with (
            mock.patch.dict(os.environ, GB_STUDIO_SETUP_ROOT=str(self.base)),
            mock.patch.object(bench, "run") as chat,
            redirect_stderr(err),
        ):
            self.assertEqual(cli.main(["bench", "repair"]), 1)
            chat.assert_not_called()
        self.assertIn("PyBoy", err.getvalue())
        self.assertIn("GB_STUDIO_SETUP_ROOT", err.getvalue())
        self.assertIn("unset", err.getvalue())
