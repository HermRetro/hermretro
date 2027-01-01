from __future__ import annotations

import hashlib
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

WORKER_PATH = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "emulator_worker.py"
spec = importlib.util.spec_from_file_location("emulator_worker_perf_test", WORKER_PATH)
worker_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_module)


class MemoryStubEmulator:
    def __init__(self) -> None:
        self.memory = self
        self.slice_calls = 0

    def __getitem__(self, key):
        if isinstance(key, slice):
            self.slice_calls += 1
            return [(addr & 0xFF) for addr in range(key.start, key.stop)]
        if isinstance(key, tuple):
            bank, target = key
            if isinstance(target, slice):
                raise AssertionError("banked reads must not slice")
            return (bank + target) & 0xFF
        return key & 0xFF


class EmulatorPerfTests(unittest.TestCase):
    def setUp(self) -> None:
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)

    def test_unstamped_rom_digest_matches_reference_copy(self) -> None:
        rom = bytes(range(256)) * 128  # 32 KiB
        address = 0x1234
        symbols = f"DEF _save_signature 0x{address:04X}\n".encode("ascii")
        expected_buf = bytearray(rom)
        expected_buf[address : address + 4] = bytes(4)
        expected_buf[0x14E:0x150] = bytes(2)
        expected = hashlib.sha256(b"save_signature@%d\n" % address + bytes(expected_buf)).hexdigest()
        self.assertEqual(worker_module.unstamped_rom_digest(rom, symbols), expected)

    def test_recording_append_and_manifest_convergence_match_canonical_encoding(self) -> None:
        base = Path(self.folder.name).resolve()
        root = base / "rec"
        worker = worker_module.EmulatorWorker(base)
        rec = worker_module.Recording(
            root,
            limits={"sampleEveryFrames": 4, "maxBytes": 1024 * 1024, "maxFrames": 1000, "maxWallTimeMs": 60_000},
            rom={"sha256": "a" * 64, "cgb": False},
            runtime={
                "name": "PyBoy",
                "version": "2.7.0",
                "protocolVersion": 1,
                "workerSha256": "b" * 64,
                "soundEmulated": True,
            },
            initial_frames=0,
            resolve_path=worker.resolve_project_path,
        )
        row = rec.append("action", action={"type": "step", "frames": 2}, actionIndex=1, source="manual")
        without_digest = {k: v for k, v in row.items() if k != "digest"}
        self.assertEqual(row["digest"], worker_module.digest(worker_module.encoded(without_digest)))
        lines = (root / "events.jsonl").read_bytes().splitlines()
        self.assertEqual(lines[-1], worker_module.encoded(row))

        rec.finish("stopped")
        manifest_bytes = (root / "recording.json").read_bytes()
        manifest = json.loads(manifest_bytes)
        self.assertEqual(manifest["bytesUsed"], rec.bytes_used)

    def test_lcdc_inspection_is_one_unbanked_byte_on_the_current_frame(self) -> None:
        worker = worker_module.EmulatorWorker(Path(self.folder.name))
        worker.emulator = MemoryStubEmulator()
        worker.frame = 42
        request = {"view": "memory", "region": "lcdc", "offset": 0, "length": 1}
        self.assertEqual(worker.inspect(request), {**request, "frame": 42, "address": "0xff40", "hex": "40"})
        for extra in ({"offset": 1}, {"length": 2}, {"bank": 0}, {"view": "vram"}, {"region": "io"}):
            with self.subTest(extra=extra), self.assertRaises(ValueError):
                worker.inspect({**request, **extra})
        self.assertEqual(worker.emulator.slice_calls, 0)
        self.assertEqual(worker.frame, 42)

    def test_inspect_memory_slices_unbanked_and_reaches_end_of_vram_and_wram_banks(self) -> None:
        emu = MemoryStubEmulator()
        worker = worker_module.EmulatorWorker(Path(self.folder.name))
        worker.emulator = emu
        worker.cgb = True
        res = worker.inspect_memory({"view": "memory", "region": "wram", "offset": 0, "length": 16})
        self.assertEqual(emu.slice_calls, 1)
        self.assertEqual(res["hex"], bytes(range(16)).hex())
        # CGB attribute map at the end of VRAM bank 1 (0x9C00..0xA000) and end of WRAM bank 1 (0xDC00..0xE000).
        vram_end = worker.inspect_memory(
            {"view": "memory", "region": "vram", "offset": 0x1C00, "length": 0x400, "bank": 1}
        )
        self.assertEqual(vram_end["hex"], bytes(((1 + 0x9C00 + i) & 0xFF) for i in range(0x400)).hex())
        wram_end = worker.inspect_memory(
            {"view": "memory", "region": "wram", "offset": 0x0C00, "length": 0x400, "bank": 1}
        )
        self.assertEqual(wram_end["hex"], bytes(((1 + 0xDC00 + i) & 0xFF) for i in range(0x400)).hex())


if __name__ == "__main__":
    unittest.main()
