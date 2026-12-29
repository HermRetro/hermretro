"""Controller validation and the exact constants compiled into a game."""

from .fixture import PortableGame


class Controllers(PortableGame):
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
