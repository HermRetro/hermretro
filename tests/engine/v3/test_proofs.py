"""Authoring checks for button-removal controls and displayed pixels."""

from .fixture import PortableGame


class Proofs(PortableGame):
    def test_check_and_route_attach_proof_to_the_latest_fixed_step_and_keep_chaining(self):
        result = self.convert("""g=Game(gy=1)
g.check("start","-:4",gy=1).check("win","up:6",gy=0).prove("up",field="gy").route(
    "two",("-:4",dict(gy=1)),("up:4",dict(gy=0))
).prove("up",region=(0,0,8,8),minimum=3)
g.build()""")
        checks = result["checks"]
        self.assertNotIn("proof", checks["start"]["steps"][0])
        self.assertEqual(checks["win"]["steps"][0]["proof"], {"without": "up", "field": "gy"})
        self.assertNotIn("proof", checks["two"]["steps"][0])
        self.assertEqual(checks["two"]["steps"][1]["proof"], {"without": "up", "region": [0, 0, 8, 8], "minimum": 3})
        for before, message in (
            ("", "after g.check"),
            ('g.check("one","up:4",gy=0).goal("two",["a:4"],{"gy":0})', "after g.check"),
            ('g.check("one","a:4",gy=0)', "does not press"),
            ('g.check("one","up:4",gy=0).prove("up")', "one comparison"),
        ):
            with self.subTest(before=before):
                self.convert(f'g=Game(gy=1)\n{before}\ng.prove("up")\ng.build()', fails=message)

    def test_restart_can_compare_sixteen_fields_after_merging_the_baseline(self):
        script = """g=Game(page=0)
first={f"field{i}":0 for i in range(8)}
last={f"field{i}":0 for i in range(8,16)}
for sync in (True,False):
    g.test("reset"+str(sync),"-:4",sync=sync).expect(**first).then("start:3",**last).same_as(0)
g.build()"""
        result = self.convert(script)
        for check in result["checks"].values():
            self.assertEqual(len(check["steps"][1]["expect"]), 16)
        self.convert(script.replace("8,16", "8,17"), fails="compare up to 16 fields")

    def test_read_text_uses_screen_coordinates_and_fixed_font_pixels(self):
        result = self.convert("""g=Game(page=0)
g.test("end","-:8").expect(page=0).reads(" A",column=18)
g.build()""")
        proof = result["checks"]["end"]["steps"][0]["proof"]
        self.assertEqual(proof["region"], [144, 136, 16, 8])
        self.assertEqual(proof["mask"][0], "0000000000111000")
        self.assertEqual(proof["mask"][3], "0000000001111100")
        self.assertIn("scenario.reads(", str(result["manual"]["api:checks"]["calls"]))

    def test_nonblank_checks_only_the_requested_pixels_and_keeps_each_steps_fields(self):
        result = self.convert("""g=Game(page=0,score=0)
g.test("ending","-:8").expect(page=0,score=0).nonblank((0,0,160,144)).then(
    "a:4 -:12",page=1).nonblank([158,142,2,2],minimum=3,changed_from=0)
g.build()""")
        first, last = result["checks"]["ending"]["steps"]
        self.assertEqual(first["proof"], {"nonblank": True, "region": [0, 0, 160, 144], "minimum": 1})
        self.assertEqual(last["expect"], {"page": 1})
        self.assertEqual(last["proof"], {"nonblank": True, "region": [158, 142, 2, 2], "minimum": 3, "changedFrom": 0})
        self.assertIn(
            "scenario.nonblank(region,*,minimum=1,changed_from=None)", result["manual"]["api:checks"]["calls"]
        )

    def test_tick_proofs_keep_their_fields_and_allow_explicit_pixel_only_comparisons(self):
        result = self.convert("""g=Game(lit=0,page=0)
g.test("route","-:2",sync=True).expect(lit=0,page=1).then("a:5",lit=1).prove("a").then(
    "b:6",lit=0,page=2).same_as(fields=False)
g.build()""")
        route = result["checks"]["route"]
        self.assertEqual(route["probe"], "sync")
        self.assertEqual(route["steps"][1]["proof"], {"without": "a"})
        reset = route["steps"][2]
        self.assertEqual(reset["expect"], {"lit": 0, "page": 2})
        self.assertIs(reset["proof"]["pixelsOnly"], True)

    def test_restart_reuses_the_opening_fields_and_honors_exclusions(self):
        result = self.convert("""g=Game(life=3,bag=0)
g.test("retry","-:1").expect(life=3,bag=0).then("a:3",bag=1).prove("a",region=(1,1,5,5)).then(
    "start:3",life=3).same_as(ignore=[(0,8,32,32)],tolerance=10)
g.build()""")
        steps = result["checks"]["retry"]["steps"]
        self.assertEqual(steps[1]["proof"], {"without": "a", "region": [1, 1, 5, 5], "minimum": 1})
        self.assertEqual(steps[2]["expect"], steps[0]["expect"])
        self.assertEqual(steps[2]["proof"]["ignore"], [[0, 8, 32, 32]])

    def test_incomplete_or_vacuous_proofs_fail_conversion(self):
        base = 's=g.test("tap","a:4").expect(lit=1)'
        for expr, hint in [
            ('s.prove("a",minimum=3)', "region"),
            ('s.prove("a",region=(159,0,2,6))', "width"),
            ('s.prove("a",region=(0,0,2,2),minimum=5)', "minimum"),
            ('s.prove("a",field="other")', "field"),
            ('s.prove("b")', "does not press"),
            ('s.prove("a").prove("a")', "one comparison"),
            ('s.reads("HI",column=19)', "Available cells: 1"),
            ('s.reads("OK",row=18)', "screen row"),
            ('s.reads("   ")', "visible text"),
            ('s.reads("↗")', "font lacks"),
            ('s.nonblank((159,0,2,6))', "width"),
            ('s.nonblank((0,0,1,1))', "two pixels"),
            ('s.nonblank((0,0,2,2),minimum=0)', "minimum"),
            ('s.nonblank((0,0,2,2),minimum=4)', "minimum"),
            ('s.nonblank((0,0,2,2),minimum=True)', "minimum"),
            ('s.nonblank((0,0,2,2),changed_from=0)', "earlier step"),
            ('s.then("-:4",lit=1).nonblank((0,0,2,2),changed_from=False)', "earlier step"),
            ('s.prove("a").nonblank((0,0,2,2))', "one comparison"),
            ('s.same_as()', "earlier step"),
            ('s.then("-:4",lit=0).same_as()', "differs"),
            ('s.then("-:4",lit=1).same_as(ignore=[(0,0,160,144)])', "unmasked"),
            ('s.then("-:4",lit=1).same_as(region=(4,5,4,5),tolerance=20)', "differences"),
            ('s.then("-:4",lit=1).same_as(fields=0)', "fields=False"),
            ('g.test("tick","a:4",sync=True).expect(lit=1).prove("a",audio=True)', "sync"),
        ]:
            with self.subTest(expr=expr):
                self.convert(f"g=Game(lit=0)\n{base}\n{expr}\ng.build()", fails=hint)

    def test_replays_charge_the_prefix_including_prior_steps(self):
        base = """g=Game(lit=0)
s=g.test("tap","-:3600").expect(lit=0).then("a:3600",lit=1).prove("a")"""
        self.convert(base + "\ng.build()")
        self.convert(base + '\ns.then("-:1",lit=1)\ng.build()', fails="14401 frames")
        tick = base.replace('"-:3600"', '"-:3600",sync=True')
        self.convert(tick + '\ns.then("-:1",lit=1)\ng.build()', fails="14401 frames")
