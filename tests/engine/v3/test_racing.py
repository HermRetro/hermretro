from .fixture import PortableGame


class Racing(PortableGame):
    def test_lane_and_course_errors_name_the_remedy(self):
        begin = 'g=Game()\ng.race.track("track")\n'
        for script, message in [
            (begin, "Add g.race.driver"),
            ('g=Game();g.race.track("track",clock="ticks")', "clock="),
            (begin + "g.race.driver(fast_grip=129)", "fast_grip"),
            ('g=Game();g.race.track("bay",finish_direction="east")', "finish_direction"),
            (begin + "g.race.driver(sprite=['a','b'])", "clockwise poses"),
            (begin + 'g.race.driver();g.race.rival("ace",lane=-3)', "crosses a barrier"),
            (begin + 'g.race.driver();g.race.rival("ace");g.race.rival("nova")', "free starting lane"),
            ('g=Game();g.race.track("track",points=[(5,5),(6,6),(10,10)])', "farther apart"),
            ('g=Game();g.race.track("track",points=[(5,5),(15,7),(5,5)])', "closes automatically"),
            ('g=Game();g.race.track("track",points=[(0,0),(15,7),(5,5)])', "track point 0 x"),
            ('g=Game();g.route("lap",("-:10",{"late":0},True))', "screen=True"),
        ]:
            with self.subTest(script=script):
                self.convert(script + "\ng.build()", fails=message)

    def test_diagonal_and_straight_runs_have_distinct_headings_and_compact_shared_poses(self):
        result = self.convert("""g=Game()
g.race.track("track",points=[(4,4),(23,4),(29,10),(29,22),(4,22)])
g.race.driver()
g.race.rival("rider",speed=0.75)
g.build()""")
        self.assertIn("race", result["game"]["plugins"])
        self.assertEqual(result["profile"]["estimates"]["sprite_tiles"], 4)
        self.assertLess(result["profile"]["mapBytes"], 1000)
