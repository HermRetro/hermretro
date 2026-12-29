from .fixture import PortableGame


class Controls(PortableGame):
    def test_motion_tuning_checks_units_and_generates_only_referenced_storage(self):
        for line, hint in [
            ("g.motion.tune()", "at least one"),
            ("g.motion.tune(speed=17)", "speed"),
            ("g.motion.tune(dash_frames=0)", "dash_frames"),
            ("g.motion.read('friction')", "Unknown movement setting"),
            ("g.motion.read([])", "Unknown movement setting"),
        ]:
            with self.subTest(line=line):
                self.convert(f"g=Game()\ng.player()\n{line}\ng.build()", fails=hint)
        self.convert("""g=Game()
g.player()
g.controls(a=g.motion.tune(speed=3),b=g.motion.tune(speed=None))
g.build()""")
        tuning = (self.game / "src/baked/game_tuning.c").read_text()
        self.assertIn("hr_tune_speed", tuning)
        self.assertNotIn("hr_tune_jump", tuning)

    def test_movement_handler_errors_point_to_the_missing_edge_or_binding(self):
        for line, hint in [
            ('g.motion.set("warp")', "Unknown movement state"),
            ('g.motion.on("flyStart","++count")', "Unknown movement event"),
            ('g.motion.on("jumpStart","++count",room="dock")', "Unknown room"),
            ('g.motion.bounce(32)', "bounce speed"),
            ('g.motion.on("runEnd","++count"); g.motion.on("runEnd","--count")', "Already listening"),
        ]:
            with self.subTest(line=line):
                self.convert(f"g=Game(count=0)\ng.player()\n{line}\ng.build()", fails=hint)

    def test_interaction_warnings_name_competing_actors_and_consumed_inputs(self):
        info = self.convert("""g=Game()
g.room("shop")
g.player()
g.trigger("gate","won=1",button="a",at=(40,48),reach=8)
g.npc("keeper","HI",at=(52,48))
g.trigger("key","won=1",button="a",at=(48,48),priority=2)
g.trigger("door","won=1",button="b",at=(48,48))
g.controls(b="lost=1",phase="input")
g.controls("won",a="lost=1",phase="input")
g.build()""")
        warnings = info["profile"]["warnings"]
        self.assertEqual(len(warnings), 2)
        self.assertIn("door: a binding in input consumes B", warnings[0])
        self.assertIn("shop: gate and keeper overlap on A", warnings[1])

    def test_contact_policy_errors_stop_before_c_compilation(self):
        for option, label in [
            ("button='activate'", "button"),
            ("edge='inside'", "edge"),
            ("priority=256", "priority"),
            ("priority=1,consume=False", "consume"),
            ("reach=-1", "reach"),
            ("facing=1", "facing"),
            ("when=''", "when"),
            ("once=1", "once"),
        ]:
            with self.subTest(option=option):
                self.convert(f"g=Game();g.player();g.trigger('pad','won=1',{option});g.build()", fails=label)

    def test_named_values_are_normal_game_fields_in_saves_tests_and_the_public_header(self):
        data = self.convert("""g=Game()
phase=g.states("round_state", {"pick":42,"battle":2},initial="battle")
g.states("seed_kind", "pip fig sun")
g.save.enable(fields=["round_state"])
g.controls(phase.is_("pick"),a=phase.set("battle"))
g.check("open","-:3",round_state="battle",seed_kind="sun")
g.goal("pick",["b:4"],{"round_state":"pick"})
assert phase.value("pick")==42
assert g.inspect()["game"]["states"]["round_state"]["battle"]==2
g.build()""")
        self.assertEqual(data["game"]["states"]["seed_kind"], {"pip": 0, "fig": 1, "sun": 2})
        self.assertEqual(data["checks"]["open"]["steps"][0]["expect"], {"round_state": 2, "seed_kind": 2})
        self.assertEqual(data["checks"]["pick"]["expect"], {"round_state": 42})
        self.assertIn("#define HR_STATE_round_state_pick 42", (self.index.parent / "game_runtime.h").read_text())
        self.assertIn("int16_t round_state = 2;", (self.index.parent / "art.c").read_text())
        self.assertTrue(any(text.startswith("g.controls(") for text in data["manual"]["api:game"]["calls"]))

    def test_restart_clears_the_shared_edge_table_once_before_game_code(self):
        self.convert("""g=Game(count=0)
g.player()
g.on("held & J_A","++count",edge="rise")
g.on("held & J_B","--count",edge="fall")
g.native("count = 7;",phase="restart")
g.build()""")
        source = (self.index.parent / "art.c").read_text()
        self.assertIn("uint8_t hr_edges[2];", source)
        self.assertEqual(source.count("memset(hr_edges,"), 1)
        self.assertLess(source.index("memset(hr_edges,"), source.index("count = 7;"))

    def test_only_reachable_defaults_are_reported_and_conflicts_suggest_a_fix(self):
        info = self.convert("""g=Game()
g.player()
g.pause("select")
g.on("pressed & J_START","won=1")
g.controls(select="lost=1")
g.controls("ticks > 40",phase="update",start="hr_restart()")
g.build()""")
        self.assertEqual(info["game"]["restart"], "button")
        self.assertEqual(info["game"]["pause"], "select")
        self.assertEqual(info["game"]["controls"][2]["when"], "conditional")
        self.assertEqual(len(info["profile"]["warnings"]), 2)
        self.assertIn("restart=False", info["profile"]["warnings"][0])
        self.assertIn("pause", info["profile"]["warnings"][1])
        for setting in ["g.player(restart=False)", 'g.player();g.replace("after_collision","",system="contact")']:
            with self.subTest(setting=setting):
                data = self.convert(f'g=Game()\n{setting}\ng.controls(start="won=1")\ng.build()')
                self.assertEqual(data["game"]["restart"], "manual")
                self.assertFalse(data["profile"]["warnings"])

    def test_state_and_control_mistakes_are_local_conversion_errors(self):
        for source, error in [
            ('g.states("round_state","")', "1 to 256"),
            ('g.states("round_state","run run")', "distinct"),
            ('g.states("round_state",{"run":1,"go":1})', "distinct"),
            ('g.states("round_state","run stop",initial="pause")', "Choose from run, stop"),
            ('g.states("round_state","run stop").set("pause")', "Choose from run, stop"),
            ('g.states("round_state","run stop");g.check("init","-:5",round_state="ready")', "unknown state"),
            ('g.states("round_state","run");g.states("round","state_run")', "Ambiguous state"),
            ('g.controls(l="won=1")', "button actions"),
            ('g.controls()', "button actions"),
            ('g.controls(a=("", "won=1"))', "nonempty"),
            ('g.controls(a="lost=1",phase="start")', "frame phase"),
            ('g.controls(a="lost=1",consume="yes")', "boolean"),
            ('g.controls(a="lost=1",after=False)', "after"),
        ]:
            with self.subTest(source=source):
                self.convert(f"g=Game()\n{source}\ng.build()", fails=error)
