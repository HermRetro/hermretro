from .fixture import PortableGame


class Timeline(PortableGame):
    def test_rewind_cost_includes_selected_blocks_and_ghost_sampling(self):
        profile = self.convert("""g=Game(prize=0,carry=1)
g.player(at=(0,0))
g.rewind(steps=6,every=8,fields=["prize"])
g.ghost(samples=91)
g.build()""")["profile"]
        memory = profile["rewind"]
        self.assertEqual(memory["bytesPerStep"], sum(memory["blocks"].values()))
        self.assertEqual(memory["blocks"]["prize"], 2)
        self.assertNotIn("carry", memory["blocks"])
        self.assertEqual(profile["systems"]["rewind"]["wram"], memory["bytesPerStep"] * 6 + 4)
        self.assertEqual(profile["systems"]["ghost"]["wram"], 6 * 91 + 16)

    def test_tracks_share_exact_signed_values_and_do_not_cost_per_direction(self):
        info = self.convert("""from hermretro.timeline.timers import CURVES,sample
for curve in CURVES:
    for a,b in [(-32768,32767),(123,-456),(-2,-2)]:
        values=[sample(a,b,i,513,curve) for i in range(514)]
        assert values[0]==a and values[-1]==b and values==sorted(values,reverse=a>b)
g=Game()
g.tween('bob',-120,120,10,repeat='yoyo')
g.tween('pan',-120,120,10)
g.timer('ring',100,'++pan',room=True)
g.rewind(steps=8)
g.build()""")
        self.assertEqual(info["profile"]["systems"]["timers"]["rom"], 22)
        self.assertEqual(info["profile"]["rewind"]["blocks"]["time_bob"], 2)
        self.assertIn("ring = 100;", (self.index.parent / "art.c").read_text())
        self.assertNotIn("game_timers.h", self.convert('Game().build()')["outputs"])

    def test_time_controls_fail_clearly_before_linking(self):
        for code, reason in [
            ("g.rewind(steps=255); g.player(at=(0,0))", "Use at most"),
            ('g.rewind(fields=["missing"])', "missing field"),
            ('g.rewind(terrain=True)', "needs a room"),
            ('g.rewind(); g.pause(step="select")', "separate from pause"),
            ("g.ghost()", "Add a player"),
            ('g.timer("test",0,"++rings")', "timer frames"),
            ('g.timer("test",30,"++rings",ready="")', "nonempty"),
            ('g.tween("bob",0,12,4,curve="nope")', "Choose a curve"),
            ('g.tween("bob",0,1,2048); g.tween("b2",0,2,2048)', "tween table bytes"),
            ("g.scoring(maximum=0)", "from 1 to 255"),
            ('g.ghost("shade",at=(1,2))', "Define the ghost sprite"),
        ]:
            with self.subTest(code=code):
                self.convert(f"g=Game()\n{code}\ng.build()", fails=reason)
