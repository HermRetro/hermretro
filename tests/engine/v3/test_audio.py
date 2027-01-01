from .fixture import PortableGame


class Audio(PortableGame):
    def test_audio_reports_exact_grid_and_costs_with_zero_driver_in_silent_projects(self):
        self.assertEqual(self.convert("Game().build()")["profile"]["audio"], {})
        self.assertFalse(any(self.index.parent.glob("*audio*")))
        info = self.convert("""g = Game()
g.audio.reserve("p1")
g.audio.score('''song test bpm 300 step 1/4 bar 4
[p]
p1: a4 ...
play: p | p*3''')
g.sfx("buzz","15>8 10 v5-1",priority=12)
g.audio.vary("buzz","quiet",volume=-1,length=0.5)
g.audio.sample("blip",bytes(range(256)))
g.build()""")["profile"]
        sounds = info["audio"]
        self.assertEqual(sounds["song_test"]["frames"], 192)
        self.assertEqual(sounds["song_test"]["loop"], 48)
        self.assertEqual(sounds["sfx_quiet"]["frames"], 5)
        self.assertEqual(sounds["sfx_quiet"]["priority"], 12)
        self.assertEqual(sounds["sfx_blip"]["frames"], 8)
        self.assertEqual(info["estimates"]["audio_channels"], 3)
        self.assertIn("reserved channels", info["warnings"][0])

    def test_wave_names_and_variation_settings_stay_separate_from_volume_and_base_effects(self):
        self.convert("""from hermretro.audio.effects import effect
fx={}
effect(fx,"bell w !7 = e4 4 vox v9-2 d25 ~20/4, . 2")
effect(fx,"bright = bell +1 *0.5 v-1 d12")
base=fx["bell"][1][0]
channel,steps,priority=fx["bright"]
assert channel=="w" and priority==7 and steps[0]["wave"]=="vox"
assert base["env"]==(9,-2) and base["duty"]==25 and base["n"]==4
assert steps[0]["env"]==(8,-2) and steps[0]["duty"]==12 and steps[0]["n"]==2
assert steps[0]["vib"]==(20,4,0) and steps[1]["vib"] is None
assert steps[0]["a"]==base["a"]+1 and steps[1]["rest"]
g=Game()
g.sfx("bell","e4 4 vox v9-2 d25 ~20/4, . 2",channel="w")
g.build()""")

    def test_effect_syntax_errors_show_the_maker_a_valid_setting(self):
        for step, correction in [
            ("", "sfx NAME"),
            ("a4", "PITCH[>PITCH] FRAMES"),
            ("a4 2,", "PITCH[>PITCH] FRAMES"),
            ("a4 2 duty2", "Use d12, d25, d50 or d75"),
            ("base duty2", "Use d12, d25, d50 or d75"),
            ("base *-2", "length with *0.8"),
            ("a4 2 v", "v12-3"),
            ("a4 2 ~20/0", "~50/6"),
            ("a4 2 ~-1/-3", "~50/6"),
            ("12>a4 2", "12>3 8"),
        ]:
            with self.subTest(step=step):
                self.convert(f'g=Game()\ng.sfx("base","e4 3")\ng.sfx("tap",{step!r})\ng.build()', fails=correction)

    def test_only_footsteps_charge_their_cadence_counter(self):
        prefix = 'g=Game()\ng.player(at=(24,24))\ng.sfx("tap","6>2 3 v4")\n'
        base = self.convert(prefix + "g.build()")["profile"]["estimates"]
        steps = self.convert(prefix + 'g.audio.footsteps({"default":"tap"})\ng.build()')["profile"]["estimates"]
        self.assertEqual(steps["wram"], base["wram"] + 1)

    def test_audio_rejects_invalid_voices_and_missing_cues_during_conversion(self):
        for code, reason in [
            ('g.audio.play("intro")', "Define tracks"),
            ('g.audio.footsteps({"default":"tap"})', "Footsteps need a player"),
            ('g.audio.footsteps({"default":"tap"},interval=0)', "step interval"),
            ('g.audio.footsteps({"default":"tap"},when="")', "C condition"),
            ('g.audio.footsteps("tap")', "mapping of surface"),
            ('g.sfx("hit")', "Define effects"),
            ('g.audio.score("sfx buzz x = 3 5")', "priority"),
            ('g.sfx("hit", "a4 15", channel="n")', "noise channel"),
            ('g.sfx("chirp", "a4 0")', "positive duration"),
            ('g.audio.sample("short",b"")', "unsigned"),
            ('g.audio.on_beat("++score")', "need a score"),
            ('g.audio.score("song tone bpm 300\\n[p]\\np1: a4 ...\\nplay: p"); g.audio.cue("tone")', "use once"),
            ('g.audio.score("song tone bpm 500")', "bpm 10"),
            ('g.audio.score("song tone\\n[p]\\np1: a4 ...\\nplay: p*999999")', "512 sections"),
        ]:
            with self.subTest(code=code):
                self.convert(f"g = Game()\n{code}\ng.build()", fails=reason)
