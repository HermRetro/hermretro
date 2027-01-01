"""Only synthetic effect events, including invalid or oversized input streams."""

import gzip

from .effect_fixture import TRIGGER, hammer, vgm
from .fixture import PortableGame


class SoundFiles(PortableGame):
    def test_native_layers_and_imported_effects_have_accounted_voices_and_durations(self):
        self.convert("Game().build()")
        (self.game / "assets/art/bank.sav").write_bytes(hammer())
        data = vgm(TRIGGER + bytes([0x62] * 60 + [0x66]))
        (self.game / "assets/art/test.vgm").write_bytes(data)
        (self.game / "assets/art/test.vgz").write_bytes(gzip.compress(data))
        info = self.convert("""
g=Game()
g.room("port")
g.sfx("hit", {"p1":"C4 5","n":"4 8"},priority=42)
g.audio.load_effect("bank","assets/art/bank.sav",slot=59,scope="room")
g.audio.load_effect("plain","assets/art/test.vgm")
g.audio.load_effect("zipped","assets/art/test.vgz")
g.build()
""")
        sounds = info["profile"]["audio"]
        self.assertEqual(sounds["sfx_hit"]["channels"], ["p1", "n"])
        self.assertEqual(sounds["sfx_hit"]["frames"], 8)
        self.assertEqual(sounds["sfx_hit"]["priority"], 42)
        self.assertEqual(sounds["sfx_bank"]["channels"], ["p2", "n"])
        self.assertEqual(sounds["sfx_bank"]["frames"], 20)
        self.assertEqual(sounds["sfx_bank"]["scope"], "room")
        self.assertEqual(sounds["sfx_zipped"]["bytes"], sounds["sfx_plain"]["bytes"])
        self.assertEqual(sounds["sfx_plain"]["frames"], 60)
        for path in ("assets/art/bank.sav", "assets/art/test.vgm", "assets/art/test.vgz"):
            self.assertIn(path, info["inputs"])

    def test_bad_sounds_leave_the_previous_conversion_intact(self):
        self.convert("Game().build()")
        before = self.index.read_bytes()
        for data, options, error in (
            (b"wrong", "", "Use a Game Boy"),
            (hammer(), ",slot=13", "Empty FX Hammer slot"),
            (hammer()[:100], ",slot=1", "Truncated FX Hammer"),
            (vgm(TRIGGER), "", "missing its end"),
            (vgm(TRIGGER + b"\xb3"), "", "Truncated VGM"),
            (vgm(bytes([0xB3, 0x14, 0, 0x66])), "", "master volume"),
            (vgm(bytes([0xB3, 0x21, 0, 0x62, 0x66])), "", "16 wave RAM bytes"),
            (vgm(bytes([0x40, 0x66])), "", "byte 0x100"),
            (vgm(TRIGGER + TRIGGER + b"\x66"), "", "Multiple triggers"),
            (vgm(TRIGGER + bytes([0x62]) * 3700 + b"\x66"), "", "3600 frames"),
            (gzip.compress(bytes(256 * 1024 + 1)), "", "256 KiB"),
        ):
            with self.subTest(error=error):
                (self.game / "assets/art/effect.vgm").write_bytes(data)
                self.convert(
                    f'g=Game()\ng.audio.load_effect("hit","assets/art/effect.vgm"{options})\ng.build()', fails=error
                )
                self.assertEqual(self.index.read_bytes(), before)

    def test_unknown_scope_conflicting_layers_and_missing_names(self):
        for rule, issue in (
            ('g.sfx("call","1 6",scope="session")', "scope"),
            ('g.sfx("call","1 6",scope="room")', "need at least one room"),
            ('g.sfx("call",{"bad":"1 6"})', "p1, p2"),
            ('g.sfx("call",{"n":"1 6"},channel="n")', "mapping only"),
            ('g.audio.stop("lost")', "Define effects"),
            ('g.sfx("call",{"n":"3 7"})\ng.sfx("call","5 8")', "distinct name"),
        ):
            with self.subTest(rule=rule):
                self.convert(f"g=Game()\n{rule}\ng.build()", fails=issue)
