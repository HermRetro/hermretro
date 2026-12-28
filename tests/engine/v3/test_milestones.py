"""Ordered transitions are checked at conversion, including limits shared with the emulator."""

from .fixture import PortableGame


class Milestones(PortableGame):
    def test_named_states_and_actors_become_the_same_globals_as_fixed_checks(self):
        check = self.convert("""g=Game()
g.room("roof",[".@.."])
g.player(at="@",health=3)
g.milestones("jump","a:4 -:20",(1,8,{"hero":{"health":2},"room":"roof"}),
             (8,24,{"grounded":1}),presses={"a":1},screen=True)
g.build()""")["checks"]["jump"]
        self.assertEqual(check["events"][0]["expect"]["actors[0].health"], 2)
        self.assertEqual(check["events"][1], {"first": 8, "last": 24, "expect": {"grounded": 1}})
        self.assertEqual(check["presses"], {"a": 1})
        self.assertTrue(check["screen"])

    def test_bad_windows_and_over_budget_requests_name_the_repair(self):
        for options, hint in [
            ("", "milestones or count"),
            ("(1,2)", "first, last"),
            ('(1,3,{"x":1}),(2,3,{"x":2}),(3,3,{"x":3}),(3,3,{"x":4})', "separate event"),
            ('(2,11,{"x":1})', "last frame"),
            ('(4,5,{})', "expectation"),
            ('presses={"a":True}', "a presses"),
            ('presses={"left":11}', "left presses"),
            ('presses={"jump":2}', "by button"),
            ('presses={"b":1},screen=1', "screen"),
            ('(1,2,{f"f{i}":0 for i in range(8)}),(3,8,{"a":1,"b":1,"c":1}),presses={"a":1,"b":0}', "12 distinct"),
        ]:
            with self.subTest(options=options):
                self.convert(f'g=Game()\ng.milestones("trip","-:10",{options})\ng.build()', fails=hint)
