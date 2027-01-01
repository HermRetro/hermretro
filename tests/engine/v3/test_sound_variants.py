"""Effect reuse, mixer diagnostics and their cost in an exported game."""

from .fixture import PortableGame


class SoundVariants(PortableGame):
    def test_layered_variants_match_hand_written_streams_and_leave_the_base_intact(self):
        profile = self.convert("""
g=Game()
g.room("yard")
layers={"p2":"C4>G4 12 v10-3 d25 ~15/5","n":". 4, 9m>3 16 v8+1","w":"C3 8 saw v14"}
g.sfx("impact",layers,scope="room",priority=7)
g.audio.vary("impact","tap",pitch=2,volume=-3,length=0.5)
g.audio.vary("tap","copy",pitch=-2,volume=3,length=2,scope="game",priority=0)
g.sfx("expected",{"p2":"D4>A4 6 v7-3 d25 ~15/5","n":". 2, 11m>5 8 v5+1","w":"D3 4 saw v11"})
g.sfx("original",layers)
g.build()
""")["profile"]
        sounds = profile["audio"]
        self.assertEqual(profile["estimates"]["audio_channels"], 3)
        self.assertEqual(sounds["sfx_tap"]["channels"], ["p2", "n", "w"])
        self.assertEqual(sounds["sfx_tap"]["frames"], 10)
        self.assertEqual(sounds["sfx_tap"]["priority"], 7)
        self.assertEqual(sounds["sfx_tap"]["scope"], "room")
        self.assertEqual(sounds["sfx_copy"]["priority"], 0)
        self.assertNotIn("scope", sounds["sfx_copy"])

        def stream(name):
            text = (self.index.parent / f"music_sfx_{name}.c").read_text()
            return text.replace("sfx_" + name, "sfx_effect")

        self.assertEqual(stream("expected"), stream("tap"))
        self.assertEqual(stream("impact"), stream("original"))
        self.assertEqual(stream("copy"), stream("original"))

    def test_single_channel_variants_can_inherit_or_override_priority_and_scope(self):
        sounds = self.convert("""
g=Game()
g.room("yard")
g.sfx("thud","8 5",priority=10,scope="room")
g.audio.vary("thud","light",volume=-4)
g.audio.vary("thud","heavy",volume=2,priority=255,scope="game")
g.build()
""")["profile"]["audio"]
        self.assertEqual(sounds["sfx_light"]["priority"], 10)
        self.assertEqual(sounds["sfx_light"]["scope"], "room")
        self.assertEqual(sounds["sfx_heavy"]["priority"], 255)
        self.assertNotIn("scope", sounds["sfx_heavy"])

    def test_invalid_variants_fail_with_actionable_errors(self):
        for setup, options, reason in (
            ('g.sfx("hit",{"n":"8 2300"})', "length=2", "3600 frames"),
            ('g.sfx("hit",{"n":"8 1"})', "priority=256", "priority"),
            ('g.sfx("hit",{"n":"8 1"})', "length=True", "duration"),
            ('g.sfx("hit",{"n":"8 1"})', 'scope="scene"', "scope"),
            ('g.audio.sample("hit",bytes(range(32)))', "volume=1", "authored"),
        ):
            with self.subTest(options=options):
                self.convert(f'g=Game()\n{setup}\ng.audio.vary("hit","echo",{options})\ng.build()', fails=reason)

    def test_imported_register_streams_cannot_be_varied_like_authored_layers(self):
        from .effect_fixture import hammer

        (self.game / "assets/art/click.sav").write_bytes(hammer())
        self.convert(
            'g=Game()\ng.audio.load_effect("click","assets/art/click.sav",slot=59)\n'
            'g.audio.vary("click","tap",volume=-1)\ng.build()',
            fails="Imported register streams",
        )

    def test_diagnostics_cost_six_bytes_only_when_enabled(self):
        game = 'g=Game()\ng.sfx("click","7 3")\n'
        header = self.index.parent / "game_runtime.h"
        normal = self.convert(game + "g.build()")["profile"]["estimates"]
        self.assertNotIn("#define HR_SOUND_DIAGNOSTICS", header.read_text())
        traced = self.convert(game + "g.audio.diagnostics().diagnostics()\ng.build()")["profile"]["estimates"]
        self.assertEqual(traced["wram"], normal["wram"] + 6)
        self.assertIn("#define HR_SOUND_DIAGNOSTICS", header.read_text())
