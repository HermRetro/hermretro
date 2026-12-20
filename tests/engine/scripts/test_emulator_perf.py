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


class RenderTrackingEmulator:
    def __init__(self) -> None:
        self.frame_count = 0
        self.renders: list[bool] = []
        self.memory = self
        self.slice_calls = 0

    def tick(self, count: int, render: bool, _sound: bool) -> bool:
        assert count == 1
        self.frame_count += 1
        self.renders.append(render)
        return True

    def __getitem__(self, key):
        if isinstance(key, slice):
            self.slice_calls += 1
            return [(addr & 0xFF) for addr in range(key.start, key.stop)]
        if isinstance(key, tuple) and isinstance(key[1], slice):
            self.slice_calls += 1
            bank, sl = key
            return [((bank + addr) & 0xFF) for addr in range(sl.start, sl.stop)]
        return key & 0xFF


class EmulatorPerfTests(unittest.TestCase):
    def setUp(self) -> None:
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)

    def test_advance_skips_intermediate_render_when_unobserved(self) -> None:
        emu = RenderTrackingEmulator()
        worker = worker_module.EmulatorWorker(Path(self.folder.name))
        worker.emulator = emu
        worker.advance(5)
        self.assertEqual(emu.renders, [False, False, False, False, True])

        emu.renders.clear()
        worker.advance(3, until=lambda: False)
        self.assertEqual(emu.renders, [True, True, True])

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
        root = Path(self.folder.name) / "rec"
        worker = worker_module.EmulatorWorker(Path(self.folder.name))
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

    def test_inspect_memory_uses_slice_reads_when_supported(self) -> None:
        emu = RenderTrackingEmulator()
        worker = worker_module.EmulatorWorker(Path(self.folder.name))
        worker.emulator = emu
        worker.cgb = True
        res = worker.inspect_memory({"view": "memory", "region": "wram", "offset": 0, "length": 16})
        self.assertEqual(emu.slice_calls, 1)
        self.assertEqual(res["hex"], bytes(range(16)).hex())
        res_banked = worker.inspect_memory({"view": "memory", "region": "vram", "offset": 0, "length": 8, "bank": 1})
        self.assertEqual(emu.slice_calls, 2)
        self.assertEqual(res_banked["hex"], bytes(range(1, 9)).hex())


if __name__ == "__main__":
    unittest.main()
