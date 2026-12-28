"""Controller validation and the exact constants compiled into a game."""

from .fixture import PortableGame


class Controllers(PortableGame):
    def test_shooter_validates_camera_cadence_controls_and_projectile_settings(self):
        for option, key in [
            ("movement='freefall'", "movement"),
            ("direction='reverse'", "direction"),
            ("scroll=9", "scroll"),
            ("every=0", "every"),
            ("walls='burn'", "walls"),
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
