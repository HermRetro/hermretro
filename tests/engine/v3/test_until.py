"""Conversion checks for bounded field transitions in a cartridge route."""

from .fixture import PortableGame


class Until(PortableGame):
    def test_transition_resolves_names_and_keeps_the_full_input_budget(self):
        data = self.convert("""g=Game(taps=0)
g.player(at=(16,40))
g.dialogue("entry", "A NOTE")
g.test("trip","-:1").expect(taps=0).then("right+a:30").until(
    hero={"x":32},dialogue="entry",hr_ui_complete=1,taps=1).prove("a")
g.build()""")
        first, last = data["checks"]["trip"]["steps"]
        self.assertNotIn("until", first)
        self.assertEqual(last["inputs"], "right+a:30")
        self.assertIs(last["until"], True)
        self.assertEqual(last["expect"], {"actors[0].x": 32, "dialogue": 1, "hr_ui_complete": 1, "taps": 1})
        self.assertEqual(last["proof"], {"without": "a"})
        self.assertIn("scenario.until(**values)", data["manual"]["api:checks"]["calls"])

    def test_rejects_unobservable_invalid_and_unbounded_waits(self):
        for step, reason in (
            ('g.test("r","-:4").until()', "expectation"),
            ('g.test("r","a:2",sync=True).until(n=1)', "without sync=True"),
            ('g.test("r","-:2").until(n=1).expect(n=1)', "expectation"),
            ('g.test("r","-:3601").until(n=1)', "3600"),
            ('g.test("r","-:10").until(hero={"x":16,"y":32},n=1,m=2,p=3)', "four resolved fields"),
            (
                'g.test("r","-:1").expect(n=1,m=2,p=3).then("-:1").until(hero={"x":16,"y":32}).same_as()',
                "four resolved fields",
            ),
        ):
            with self.subTest(step=step):
                self.convert(f"g=Game(n=0,m=0,p=0)\ng.player(at=(16,32))\n{step}\ng.build()", fails=reason)
