"""Controller validation and the exact constants compiled into a game."""

from .fixture import PortableGame


class Controllers(PortableGame):
    def test_zone_bounds_and_callbacks_fail_at_the_recipe(self):
        for setup, reason in [
            ('g.zone("one",at=(0,0))', "enter or leave"),
            ('g.zone("one","1",at=(0,0),button="b",camera=True)', "repeat button"),
            ('g.zone("one","1",at=(0,0),size=(0,8))', "one width"),
            ('g.zone("one","1",at=(8,0),size=(160,8))', "one x"),
            ('g.zone("one","1",at=(0,0),room="absent")', "Choose a room"),
            ('g.zone("one","1",at="xx")', "single marker"),
            ('g.zone("one","1",at=(1,1));g.zone("one","2",at=(3,3))', "Duplicate zone"),
            ('g.test("mist","-:4").expect(zone="missing")', "Unknown zone"),
        ]:
            with self.subTest(setup=setup):
                self.convert(f'g=Game();g.room("field");g.player();{setup};g.build()', fails=reason)

    def test_zones_cost_one_latch_for_all_rooms_and_disappear_when_unused(self):
        path = self.index.parent / "game_zones.h"
        self.convert(
            """
g=Game(count=0)
g.room("yard")
g.room("hill",["...........x........"])
g.player()
g.spawn("player",room="hill",at=(0,0))
g.zone("ridge","++count",room="hill",at="x")
g.zone("town",leave="--count",room="yard",at=(0,0),size=(160,144))
g.build()"""
        )
        self.assertIn("hr_zone_offsets[] = {0, 1, 2}", path.read_text())
        self.assertIn("88, 0, 96, 8, ZONE_ridge", path.read_text())
        self.convert('g=Game();g.player();g.build()')
        self.assertFalse(path.exists())
        self.assertNotIn("HR_ZONES", (self.index.parent / "game_runtime.h").read_text())

    def test_camera_support_is_opt_in_and_ignores_comments_and_literals(self):
        base = 'g=Game(); g.room("hill"); g.player(); '
        output = self.game / "src/baked/game_camera_limits.h"
        self.convert(
            base
            + """g.native('/* hr_limit_camera() */ (void)"hr_view"; // hr_bound_view')
g.helper("int16_t hr_viewport;")
g.build()"""
        )
        self.assertFalse(output.exists())
        for action in (
            "g.camera.bounds()",
            'g.controls(a="hr_limit_camera(0,0,0,0)")',
            'g.native("hr_reset_camera_bounds();")',
            'g.helper("static void watch(void){ hr_bound_view(0,0,160,144); }")',
            'g.camera.window(0,0,160,144)',
        ):
            with self.subTest(action=action):
                self.convert(base + action + "; g.build()")
                self.assertTrue(output.is_file())
                self.convert(base + "g.build()")
                self.assertFalse(output.exists())

    def test_camera_actions_report_invalid_ranges_before_the_c_build(self):
        for call, reason in [
            ("bounds(x=0)", "Name the room"),
            ("limit(2,3,1,4)", "left <= right"),
            ("limit(2,3,3,1)", "top <= bottom"),
            ("window(0,0,32768,9)", "camera pixel"),
            ("window(0,0,'',9)", "camera pixel"),
            ("limit(True,0,3,1)", "camera pixel"),
        ]:
            with self.subTest(call=call):
                self.convert(f"g=Game(); g.camera.{call}", fails=reason)

    def test_camera_anchors_need_an_existing_room_and_player(self):
        for setup, reason in [
            ('g.camera.anchor("hill",256,0)', "anchor x"),
            ('g.camera.anchor("hill",0,-256)', "anchor y"),
            ('g.camera.anchor("hill",0,0)', "g.actor or g.player"),
            ('g.actor("guide");g.camera.anchor("hill",0,0)', "require a player"),
            ('g.player();g.camera.anchor("peak",2,2)', "unknown rooms"),
        ]:
            with self.subTest(setup=setup):
                self.convert(f'g=Game();g.room("hill");{setup};g.build()', fails=reason)
        path = self.index.parent / "game_camera_anchors.h"
        self.convert('g=Game();hill=g.room("hill");g.player();g.camera.anchor(hill,4,-8);g.build()')
        self.assertIn("{4, -8}", path.read_text())
        self.convert('g=Game();g.room("hill");g.player();g.build()')
        self.assertFalse(path.exists())

    def test_camera_ranges_are_view_origins_inside_each_room(self):
        self.convert(
            'g=Game();g.room("lake",["."*30]*18);g.shooter(at=(0,8));g.camera.bounds("lake",x=40);g.build()',
            fails="spawn the ship",
        )
        for option, label in [
            ("'lake',x=17", "lake camera x"),
            ("'lake',x=(5,4)", "lake camera x"),
            ("'lake',y=1", "lake camera y"),
            ("'lake',advance='north'", "advance"),
            ("'absent'", "unknown rooms"),
        ]:
            with self.subTest(option=option):
                self.convert(
                    f'g=Game();g.room("lake",["."*22]*18);g.player();g.camera.bounds({option});g.build()',
                    fails=label,
                )

    def test_tuned_abilities_reject_silent_clamping_or_unused_controls(self):
        for call, key in [
            ("movement(turn_frames=61)", "turn_frames"),
            ("movement(air_control=1)", "air_control"),
            ("movement(brake_turn=0)", "brake_turn"),
            ("movement(axis_priority='diagonal')", "axis priority"),
            ("movement(normalize_diagonal='yes')", "normalize_diagonal"),
            ("movement(drop_edge='toggle')", "drop edge"),
            ("movement(start_speed=3)", "start_speed"),
            ("movement(drop_jump=True,drop_button=None)", "drop_jump"),
            ("movement(jump_button='fire')", "jump_button"),
            ("movement(hold_gravity=3)", "jump_hold"),
            ("ability('run',style='rapid')", "run style"),
            ("ability('run',ramp='quick')", "run ramp"),
            ("ability('run',speed=1)", "run speed"),
            ("ability('dash',frames=3,jump_after=4)", "dash jump_after"),
            ("ability('dash',from_state='none')", "dash from_state"),
            ("ability('double_jump',extra=0)", "extra jumps"),
            ("ability('slide',speed=-1)", "slide speed"),
            ("ability('climb',walk_off=0)", "walk_off"),
        ]:
            with self.subTest(call):
                self.convert(f"g=Game(); g.player(controller='platformer').{call}; g.build()", fails=key)

    def test_shooter_validates_camera_cadence_controls_and_projectile_settings(self):
        for option, key in [
            ("movement='freefall'", "movement"),
            ("direction='reverse'", "direction"),
            ("scroll=9", "scroll"),
            ("every=0", "every"),
            ("walls='burn'", "walls"),
            ("wall_group=8", "wall_group"),
            ("follow_arrival=2", "follow_arrival"),
            ("fire='automatic'", "projectile options"),
            ("fire={'button':'left'}", "button"),
            ("fire={'velocity':3}", "unknown attack options"),
        ]:
            self.convert(f"g=Game(); g.shooter({option}); g.build()", fails=key)

    def test_hotspots_require_a_controller_usable_bounds_and_stable_controls(self):
        for call, error in [
            ("g.hotspot('lamp','',at=(0,0))", "need g.pointer"),
            ("g.pointer(cycle='a')", "distinct pointer"),
            ("g.pointer(confirm='left')", "Use a, b"),
            ("g.pointer(cancel=None,on_cancel='x=1')", "cancel button"),
            ("g.pointer(); g.hotspot('lamp','')", "live bounds"),
            ("g.pointer(); g.hotspot('lamp','',at='L')", "goal marker"),
            ("g.pointer(); g.hotspot('lamp','',actor='player')", "non-player actor"),
            ("g.pointer(); g.hotspot('lamp','',at=(153,10))", "lamp x"),
            ("g.player(); g.hotspot('lamp','',at=(8,8))", "pointer controller"),
            ("g.pointer(); g.hotspot('lamp','',at=(8,8),priority=300)", "priority"),
            ("g.pointer(); g.hotspot('lamp','',at=(8,8)); g.check('t','-:1',focus='bad')", "Unknown hotspot"),
        ]:
            with self.subTest(call=call):
                self.convert("g=Game(); g.room('den'); " + call + "; g.build()", fails=error)

    def test_static_hotspots_do_not_take_an_actor_slot(self):
        result = self.convert(
            "g=Game(); g.pointer()\nfor i in range(40): g.hotspot(f'item{i}','',at=(i%20*8,i//20*8))\ng.build()"
        )
        self.assertEqual(result["profile"]["systems"]["pointer"]["wram"], 2)
        self.assertEqual(result["profile"]["systems"]["pointer"]["rom"], 440)
        self.assertEqual(result["game"]["actors"], ["player"])
