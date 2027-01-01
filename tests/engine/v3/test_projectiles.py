"""Check pool costs, forward references, hit scripts and malformed settings."""

from .fixture import PortableGame


class Projectiles(PortableGame):
    def test_projectiles_share_the_actor_timer_only_for_animated_masked_shots(self):
        setup = """from hermretro.actors.clips import FrameMask
g=Game()
g.sprite("off","1")
g.sprite("lit","2")
lamp=g.actor("lamp",sprite="lit",at=(8,16))
g.rewind(steps=3)
"""

        def blocks(poses, actor=""):
            shot = f'g.shots.define("spark",{poses},period=FrameMask(5))'
            return self.convert(setup + "\n".join((actor, shot, "g.build()")))["profile"]["rewind"]["blocks"]

        self.assertNotIn("hr_clip_tick", blocks('["lit"]'))
        single = blocks('["off","lit"]')
        self.assertEqual(single["hr_clip_tick"], 1)
        both = blocks('["off","lit"]', 'lamp.animation("idle","lit off",speed=FrameMask(1))')
        self.assertEqual(single, both)

    def test_deferred_hit_checks_charge_only_the_games_that_use_them(self):
        def cost(mode):
            reply = self.convert(f"""g=Game()
g.player()
g.shots.define("spot")
g.use("projectiles",slots=4,spread="{mode}")
g.build()""")
            return reply["profile"]["systems"]["projectiles"]["wram"]

        basic = cost("every")
        for mode in ("two", "four"):
            self.assertEqual(cost(mode), basic + 8)

    def test_only_once_per_crossing_needs_per_actor_contact_bits(self):
        def cost(pierce, count, mask=(1,)):
            reply = self.convert(f"""g=Game()
g.player()
for i in range({count - 1}):
    g.actor("tile"+str(i),at=(24+8*i,16))
g.shots.define("fire",pierce={pierce!r},mask={mask!r})
g.use("projectiles",slots=3)
g.build()""")
            return reply["profile"]["systems"]["projectiles"]["wram"]

        for count, extra in ((8, 3), (9, 6)):
            basic = cost(False, count)
            self.assertEqual(cost(True, count), basic + extra)
            self.assertEqual(cost("repeat", count), basic)
            self.assertEqual(cost(True, count, ()), basic)

    def test_forward_references_and_optional_target_groups(self):
        self.convert("""g=Game(bells=0)
g.player()
g.actor("bell",at=(80,12))
g.shots.target("bell",2,hits={3:"++bells"})
g.controls(a=g.shots.fire("pulse",target="bell"))
g.shots.define("pulse",speed=0.5,mask=[0,2])
g.build()""")
        root = self.game / "src/baked"
        self.assertIn("KIND_bell", (root / "game_receivers.c").read_text())
        self.assertIn("POSE_default_orb", (root / "game_projectiles.h").read_text())
        self.convert("""g=Game(bells=0)
g.player()
g.actor("bell",at=(80,12))
g.shots.target("bell",1,touch="++bells")
g.build()""")
        self.assertFalse((root / "game_projectiles.h").exists())

    def test_invalid_flights_are_caught_before_compilation(self):
        for line, problem in [
            ('g.shots.define("pulse",speed=0.3)', "sixteenths"),
            ('g.use("projectiles",spread="random")', "spread"),
            ('g.shots.define("pulse",mask=[8])', "target group"),
            ('g.shots.define("pulse",pierce="true")', "pierce"),
            ('g.shots.define("pulse",pierce=1)', "pierce"),
            ('g.shots.define("pulse",life=-1)', "projectile life"),
            ('g.shots.define("pulse",sprite={"up":"bell"})', "right"),
            ('g.shots.define("pulse","missing")', "unknown projectile pose"),
            ('g.shots.load(32,"pulse")', "projectile slot"),
            ('g.shots.fire("missing")', "Unknown projectiles"),
            ('g.shots.target("player",1)', "Group 0"),
            ('g.shots.target("hero",1)', "Unknown projectile target"),
        ]:
            with self.subTest(line=line):
                self.convert(f"g=Game()\ng.player()\n{line}\ng.build()", fails=problem)
