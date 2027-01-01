"""Per-instance clocks and actions for ordered enemy reactions."""

from .fixture import PortableGame


class Alertness(PortableGame):
    def test_reactions_charge_only_selected_options_in_live_slots_and_rewind(self):
        game = """g=Game(alarms=0)
watch=g.enemy("watch",at=(48,24))
bat=g.enemy("bat",at=(96,64))
{}
g.rewind(steps=3)
g.build()"""
        for rules, clocks, extra in [
            ('watch.react("still",health=1,after=1,linger=0)', None, 0),
            ('watch.react("still",health=1,enter="++alarms")', 0, 1),
            ('watch.react("still",health=1,after=255,linger=255)\nbat.react("vertical",health=1,after=3)', 1, 2),
            ('watch.react("still",health=1,linger=1).react("orbit",health=2,after=3)', 2, 3),
        ]:
            with self.subTest(rules=rules):
                profile = self.convert(game.format(rules))["profile"]
                self.assertEqual(profile["systems"]["encounters"]["wram"], 2 * (1 + extra))
                self.assertEqual(profile["rewind"]["blocks"]["actors"], 2 * (54 + extra))
                header = (self.index.parent / "game_runtime.h").read_text()
                if clocks is None:
                    self.assertNotIn("#define HR_REACTION_TIMERS", header)
                else:
                    self.assertIn(f"#define HR_REACTION_TIMERS {clocks}\n", header)

    def test_invalid_reaction_timing_and_actions_preserve_the_previous_build(self):
        self.convert('g=Game();g.enemy("watch");g.build()')
        previous = self.index.read_bytes()
        for options, reason in [
            ("after=0", "watch reaction after"),
            ("after=True", "watch reaction after"),
            ("after=256", "watch reaction after"),
            ("linger=-1", "watch reaction linger"),
            ("linger=256", "watch reaction linger"),
            ("linger=1.5", "watch reaction linger"),
            ("enter=1", "watch reaction enter"),
            ('leave="  "', "watch reaction leave"),
        ]:
            with self.subTest(options=options):
                self.convert(f'g=Game();g.enemy("watch").react("still",health=1,{options});g.build()', fails=reason)
                self.assertEqual(self.index.read_bytes(), previous)
        self.convert('g=Game();g.enemy("watch").react("still",after=4);g.build()', fails="reaction condition")
        self.convert(
            'g=Game()\na=g.enemy("watch")\nfor _ in range(256): a.react("still",health=1,linger=1)\ng.build()',
            fails="watch tracked reaction count",
        )
