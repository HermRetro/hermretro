"""Preflight tests use isolated games and a generated ROM. Never call hardware or a network."""

import base64
import subprocess
from unittest.mock import patch

from backend.game import game_cover
from backend.publish.gateway import discover_local as local
from tests.backend.publish.publish_fakes import PublishBase
from tests.support import make_rom


class DiscoverLocal(PublishBase):
    def setUp(self):
        super().setUp()
        self.rom = self.root / "build/game.gbc"
        self.enterContext(patch.object(local, "_SAMPLES", local.OrderedDict()))

    def test_static_is_a_warning_and_cached_only_for_this_revision(self):
        with patch.object(local, "_probe", return_value=("warning", "Check manually", ())) as probe:
            report = local.inspect(self.root)
            self.assertTrue(report["ok"], report)
            self.assertEqual(report["checks"][-1]["status"], "warning", report)
            self.assertEqual(local.inspect(self.root), report)
            probe.assert_called_once()
            self.rom.write_bytes(make_rom(fill=1))
            self.assertEqual(local.inspect(self.root)["checks"][0]["status"], "failed")
            probe.assert_called_once()
            self.rebuild()
            local.inspect(self.root)
            self.assertEqual(probe.call_count, 2)

    def test_invalid_builds_cannot_enter_emulator(self):
        with patch.object(local, "_probe") as probe:
            for rom in (make_rom(kind=0, size=65536, ram=0), make_rom(kind=0x19, ram=3), make_rom()[:-1]):
                self.rom.write_bytes(rom)
                self.rebuild()
                report = local.inspect(self.root)
                self.assertEqual(report["checks"][-1]["status"], "failed", report)
            probe.assert_not_called()

    def test_unavailable_or_timed_out_emulator_is_inconclusive(self):
        with patch.object(local, "_probe", side_effect=subprocess.TimeoutExpired("node", 5)):
            self.assertEqual(local.inspect(self.root)["checks"][-1]["status"], "warning")
        with patch.object(local, "_probe", return_value=("failed", "Crash", ())):
            self.assertEqual(local.inspect(self.root)["checks"][-1]["status"], "failed")

    def test_screenshot_is_a_160_by_144_png(self):
        frame = b"\xff\x00\xff\xff" * (160 * 144)
        width, height, pixels = game_cover.decode_png(base64.b64decode(local._png(frame)))
        self.assertEqual((width, height), (160, 144))
        self.assertEqual(pixels[-1], (255, 0, 255, 255))

    def test_build_result_distinguishes_compile_from_compatibility(self):
        from backend.hermes import host
        from backend.game import file_sha256

        for data, invalid in [(make_rom(kind=0x19, ram=0), False), (make_rom(kind=0, ram=3), True)]:
            self.rom.write_bytes(data)
            result = host.registry().observe(
                "rom_build",
                {},
                {"outputPath": str(self.rom), "sha256": file_sha256(self.rom)},
                False,
                lane_root=str(self.root),
                conversation_id=None,
            )
            build = result["lastBuild"]
            self.assertTrue(build["ok"])
            self.assertEqual(bool(build["cartridge"]["problem"]), invalid)
