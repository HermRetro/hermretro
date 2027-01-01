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

    def test_more_short_checks_share_the_original_combined_frame_budget(self):
        def suite(count, frames=450):
            return f"""g=Game(coins=0)
for i in range({count}):
    g.check("visit"+str(i), "-:{frames}", coins=0)
"""

        info = self.convert(suite(32) + "g.build()")
        self.assertEqual(len(info["checks"]), 32)
        self.convert(suite(33, 5) + "g.build()", fails="32 distinct")
        self.convert(suite(32, 451) + "g.build()", fails="14400")
        self.convert(suite(32, 5) + 'g.player(); g.door("gate", at=(112,80)); g.build()', fails="idle test")

    def test_expectations_report_the_check_and_expanded_step_without_publishing(self):
        before = self.index.read_bytes()
        for code, reason in [
            ('g.check("view","-:6",screen=True)', "view step 1: add an expectation such as overflow=0"),
            (
                'g.test("jump","a:4").expect(coins=0).then("-:1",'
                'coins=0,won=0,lost=0,overflow=0,hero={"x":0,"y":0,"health":1,"vx":0,"vy":0},'
                '**{f"extra{i}":0 for i in range(8)})',
                "jump step 2: 17 globals after expansion, maximum 16",
            ),
            ('g.goal("find",["a:4"],{"coins":65536})', "find: expect a compiled field"),
            ('g.measure("door","a:4",room="inn",expect={"stage":1})', "door: Use the same room"),
            ('g.check("hunt","-:4",actors={"fish":{"x":1}})', "hunt step 1: Unknown actor"),
            ('g.measure("scan","a:4",enemy="fish")', "scan: Unknown actor"),
        ]:
            with self.subTest(code=code):
                self.convert(f'g=Game(coins=0)\ng.room("inn")\ng.player(at=(8,8))\n{code}\ng.build()', fails=reason)
                self.assertEqual(self.index.read_bytes(), before)

    def test_measurements_keep_room_variables_distinct_from_named_rooms(self):
        checks = self.convert("""g=Game()
g.states("room", ["empty","full"])
g.room("inn")
g.room("pier")
g.enemy("watch",at=(64,56),behavior="still",room="pier")
for i,value in enumerate(["full",1]):
    g.measure("visit"+str(i),"-:4",room="pier",enemy="watch",
              expect={"room":value,"actors":{"watch":{"x":64}}})
g.build()""")["checks"]
        for check in checks.values():
            self.assertEqual(check["expect"], {"room": 1, "stage": 1, "actors[0].x": 64})
            self.assertEqual(check["signals"]["alert"], "actors[0].alert")

    def test_check_names_explain_invalid_characters_and_collisions_separately(self):
        for name in ("first tray", "2fast", "café", "a" * 33, None):
            with self.subTest(name=name):
                self.convert(f"Game().test({name!r})", fails="ASCII letters, digits or underscores")
        self.convert(
            'g=Game(); g.test("tray"); g.check("tray", "b:4", buns=0)',
            fails="Check tray already exists",
        )
        name = "A" + "_72" * 10 + "z"
        checks = self.convert(f'g=Game(buns=0); g.check("{name}", "b:4", buns=0); g.build()')["checks"]
        self.assertIn(name, checks)

    def test_video_checks_select_one_or_two_real_steps(self):
        checks = self.convert("""g=Game(coins=0)
g.test("walk","a:4",screen=(0,1)).expect(coins=0).then("b:3",coins=1)
g.route("step",("-:4",{"coins":0}),screen=[0])
g.check("exact","-:2",sync=True,screen=True,coins=0)
g.route("ticks",("-:4",{"coins":0}),screen=[0],sync=True)
g.build()""")["checks"]
        self.assertEqual(checks["walk"]["screen"], [0, 1])
        self.assertEqual(checks["step"]["screen"], [0])
        self.assertIs(checks["exact"]["screen"], True)
        self.assertEqual(checks["ticks"]["screen"], [0])
        for value, reason in [
            ("[0,1,2]", "one or two step indices"),
            ("[0,0]", "distinct screen indices"),
            ("[True]", "distinct screen indices"),
            ("[-1]", "distinct screen indices"),
            ("[1]", "screen indices from 0 to 0"),
            ("'false'", "screen=True"),
        ]:
            with self.subTest(value=value):
                self.convert(f'g=Game()\ng.check("tap","a:1",screen={value},won=0)\ng.build()', fails=reason)
        self.convert('g=Game()\ng.goal("win",["a:2"],{"won":1},screen=[0])\ng.build()', fails="screen=True for a goal")

    def test_malformed_input_reports_its_check_step_and_token_before_compiling(self):
        before = self.index.read_bytes()
        for code, reason in [
            ('g.route("slots",("-:20",{"coins":0}),("down:4 -:4a:4",{"coins":0}))', "slots step 2 input 2 ('-:4a:4')"),
            ('g.test("path","left+right:1").expect(coins=0)', "opposite directions"),
            ('g.check("move","a+a:8",coins=0)', "distinct buttons"),
            ('g.check("win","a:6 start:0 -:0",coins=0)', "win step 1 input 2 ('start:0'): omit zero-frame inputs"),
            ('g.check("win","a:01",coins=0)', "separate buttons:frames"),
            ('g.check("move","a:8",coins=0,sync=1)', "sync=True"),
            ('g.test("step","-:1",sync=True,screen=[1]).expect(coins=1)', "screen indices from 0"),
            ('g.route("long",*[("a:3600",{"coins":0})]*5,sync=True)', "18000 frames"),
            ('g.goal("door", ["-:5","w:8"],{"coins":3})', "door move 2 input 1"),
            ('g.reboot("loaded","a:6",after="-:0",expect={"coins":0})', "after reboot input 1"),
            ('g.measure("timing","-:3601")', "3601 frames"),
            ('g.route("budget", *[("-:3600",{"coins":0})]*5)', "18000 frames"),
            ('g.response("key","fire","coins")', "choose one button"),
            ('g.timing("jump","-:$wait",vary={"wait":[0,1]},expect={"coins":0})', "one frame"),
            ('g.timing("jump","a:$delay",vary={"wait":[2,3]},expect={"coins":0})', "undeclared timing"),
            ('g.timing("jump","a:4",vary={"wait":[2,3]},expect={"coins":0})', "use $wait"),
            ('g.goal("long", ["-:3600"]*4,{"coins":0})', "12000"),
        ]:
            with self.subTest(code=code):
                self.convert(f"g=Game(coins=0); {code}; g.build()", fails=reason)
                self.assertEqual(self.index.read_bytes(), before)

    def test_timing_allows_zero_waits_and_the_exact_frame_budget(self):
        self.convert("""g=Game(coins=0)
g.timing("check","-:$wait a:3",vary={"wait":[0,1,2]},expect={"coins":0})
g.build()""")
        info = self.convert('g=Game(coins=0); g.route("long", *[("-:3600",{"coins":0})]*4); g.build()')
        self.assertIn("long", info["checks"])
