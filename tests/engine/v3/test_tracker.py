"""Tracker validation, reachable data and opt-in cost."""

from .fixture import PortableGame
from .tracker_fixture import protracker, uge

SOURCE = """g=Game(seen=0)
g.on("pressed & J_A",g.audio.tracker("clock","assets/art/test.uge"))
g.on("pressed & J_B",g.audio.halt())
g.audio.on_routine(1,"seen+=song_value")
g.build()"""


class Tracker(PortableGame):
    def test_module_speed_and_metadata_are_per_track(self):
        (self.game / "assets/art/check.mod").write_bytes(protracker())
        profile = self.convert("""g=Game()
g.audio.tracker("scaled","assets/art/check.mod")
g.audio.tracker("straight","assets/art/check.mod",speed_conversion=False)
g.build()""")["profile"]
        self.assertEqual(profile["audio"]["song_scaled"]["ticks"], 7)
        self.assertEqual(profile["audio"]["song_straight"]["ticks"], 6)
        self.assertIn("Ignored unsupported MOD effects: 8", str(profile["warnings"]))
        self.assertEqual(profile["audio"]["song_scaled"]["orders"], 2)
        self.assertEqual(profile["estimates"]["audio_channels"], 4)

    def test_module_rejects_a_bad_signature_or_unreachable_pattern_data(self):
        for data, issue in [
            (protracker()[:-1], "Truncated MOD"),
            (bytes(1084), "four-channel MOD"),
            (protracker()[:950] + bytes((128,)) + protracker()[951:], "127 orders"),
        ]:
            (self.game / "assets/art/test.mod").write_bytes(data)
            self.convert(SOURCE.replace("test.uge", "test.mod"), fails=issue)

    def track(self, data, **kwargs):
        (self.game / "assets/art/test.uge").write_bytes(data)
        return self.convert(SOURCE, **kwargs)

    def test_read_all_versions_and_reuse_an_ordered_pattern(self):
        for version in range(7):
            with self.subTest(version=version):
                result = self.track(uge(version, repeated=version == 5))
                profile = result["profile"]
                self.assertEqual(profile["estimates"]["audio_channels"], 4)
                song = profile["audio"]["song_clock"]
                self.assertEqual(song["source"], "uge")
                self.assertEqual(song["bytes"], 940)
                self.assertIn("game_tracker.c", result["outputs"])
                self.assertIn("game_routines.c", result["outputs"])
        result = self.convert("Game().build()")
        self.assertNotIn("game_tracker.c", result["outputs"])
        self.assertFalse((self.index.parent / "game_tracker.c").exists())

    def test_only_reachable_patterns_and_tables_occupy_the_bank(self):
        result = self.track(uge(automation=True, note=24, count=24) + b"NEVER_EMIT_THIS_TEXT")
        self.assertEqual(result["profile"]["audio"]["song_clock"]["bytes"], 940 + 96)
        data = (self.index.parent / "game_track_1.c").read_text()
        self.assertNotIn("NEVER_EMIT_THIS_TEXT", data)
        self.assertEqual(data.count("static const uint8_t t0[]"), 1)
        result = self.track(uge(automation=True))
        self.assertEqual(result["profile"]["audio"]["song_clock"]["bytes"], 940)

    def test_bad_data_never_reaches_the_driver(self):
        for data, reason in [
            (uge(7), "Unsupported UGE version"),
            (uge()[:100], "Truncated UGE"),
            (uge()[:-200], "Truncated UGE"),
            (uge(tempo=0), "ticks per row"),
            (uge(note=72), "Invalid tracker note"),
            (uge(count=1), "missing pattern"),
            (uge(repeated=True), "Duplicate pattern"),
            (uge(effect=16), "Invalid tracker effect"),
            (uge(effect=11, param=2), "Position jump"),
            (uge(effect=13, param=65), "Pattern break"),
        ]:
            with self.subTest(reason=reason):
                self.track(data, fails=reason)

    def test_actions_cannot_claim_unsupported_timing_or_an_unbound_routine(self):
        self.convert('g=Game(); g.audio.on_routine(5,"ticks=0"); g.build()', fails="need a tracker")
        self.convert('g=Game(); g.audio.on_routine(16,"ticks=0")', fails="tracker routine")
        (self.game / "assets/art/test.uge").write_bytes(uge())
        self.convert(SOURCE.replace("g.build()", 'g.audio.play("clock",sync="bar")'), fails="adaptive score")
