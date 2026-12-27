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

    def test_time_controls_fail_clearly_before_linking(self):
        for code, reason in [
            ("g.rewind(steps=255); g.player(at=(0,0))", "Use at most"),
            ('g.rewind(fields=["missing"])', "missing field"),
            ('g.rewind(terrain=True)', "needs a room"),
            ('g.rewind(); g.pause(step="select")', "separate from pause"),
            ("g.ghost()", "Add a player"),
            ('g.ghost("shade",at=(1,2))', "Define the ghost sprite"),
        ]:
            with self.subTest(code=code):
                self.convert(f"g=Game()\n{code}\ng.build()", fails=reason)
