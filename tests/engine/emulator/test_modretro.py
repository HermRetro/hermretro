"""ModRetro boot defaults, recording compatibility and checkpoint identity."""

from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

from engine.scripts.emulator_worker import worker


class ModRetroEmulator(unittest.TestCase):
    def setUp(self):
        root = Path(self.enterContext(TemporaryDirectory()))
        self.rom = root / "game.gb"
        self.rom.write_bytes(bytes(32768))
        self.session = worker.EmulatorWorker(root)
        self.create = self.enterContext(patch.object(worker, "create_pyboy"))
        self.enterContext(patch.object(worker.importlib.metadata, "version", return_value="2.7.0"))

    def test_only_explicitly_silent_boot_disables_sound(self):
        boot = {"romPath": str(self.rom), "initialFrames": 0}
        for options, enabled in [({}, True), ({"soundEmulated": False}, False)]:
            state = self.session.open({**boot, **options})
            self.assertIs(state["runtime"]["soundEmulated"], enabled)
            self.assertIs(self.create.call_args.args[2], enabled)
        with self.assertRaisesRegex(ValueError, "boolean"):
            self.session.open({**boot, "soundEmulated": 0})
        self.assertEqual(self.create.call_count, 2)

    def test_replay_honors_the_recorded_apu_including_older_recordings_without_a_flag(self):
        branch = {
            "startingCondition": {"type": "clean-boot", "initialFrames": 0, "cgb": False},
            "actions": [],
            "evidence": [],
            "bootHashes": None,
            "frameHashes": [],
        }
        source = {
            "recordingPath": "attempt",
            "sessionId": "1" * 32,
            "branchId": "branch-0001",
            "branchesById": {"branch-0001": branch},
            "rom": {"sha256": worker.digest(self.rom.read_bytes())},
        }
        self.enterContext(patch.object(self.session, "recording_data", return_value=source))
        self.enterContext(patch.object(worker, "png_sample", return_value={}))
        for runtime, enabled in [({"soundEmulated": True}, True), ({"soundEmulated": False}, False), ({}, False)]:
            source["runtime"] = runtime
            result = self.session.replay({"romPath": str(self.rom), "recordingPath": "attempt"})
            self.assertIs(result["runtime"]["soundEmulated"], enabled)
            self.assertIs(self.create.call_args.args[2], enabled)

    def test_modretro_checkpoint_needs_the_exact_rom_even_when_save_signatures_are_the_only_difference(self):
        self.session.rom_sha256 = "a" * 64
        self.session.rom_unstamped_sha256 = "b" * 64
        self.assertTrue(self.session.same_build("a" * 64, None, exact=True))
        self.assertFalse(self.session.same_build("c" * 64, "b" * 64, exact=True))
        self.assertTrue(self.session.same_build("c" * 64, "b" * 64, exact=False))
        self.assertFalse(self.session.same_build("c" * 64, None, exact=False))
