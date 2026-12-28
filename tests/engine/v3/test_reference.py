"""Every shipped plugin has a searchable example and a check against the compiled game."""

import json

from .fixture import PortableGame


class Reference(PortableGame):
    def test_reference_topics_match_all_shipped_plugins_and_cannot_mutate_defaults(self):
        source = """g=Game()
sheet=g.describe("motion")
assert "g.player" in sheet["example"]
sheet["guide"]["ability"]["dash"]["frames"]=999
assert g.describe("motion")["guide"]["ability"]["dash"]["frames"] == 6
assert "g.check(" in g.describe("api:checks")["calls"][0]
assert g.describe("api:checks")["example"]
assert g.describe("api:g.check") == {"calls": g.describe("api:checks")["calls"][:1]}
assert "alerted=None" in g.describe("api:actor.react")["calls"][0]
g.player().ability("dash")
g.build()"""
        manual = self.convert(source)["manual"]
        packages = self.game / "assets/plugins"
        names = {path.parent.name for path in packages.glob("*/plugin.json")}
        self.assertSetEqual({name for name in manual if not name.startswith("api:")}, names)
        for name in names:
            with self.subTest(name=name):
                plugin = json.loads((packages / name / "plugin.json").read_text())
                self.assertTrue(plugin["example"] and plugin["checks"])
                self.assertTrue(manual[name]["calls"])
        self.assertIn("speed=1", manual["interface"]["calls"][3])
        self.assertIn("time_to_apex", manual["motion"]["ranges"])
        self.assertLess(len(json.dumps(manual)), 24576)

    def test_only_published_methods_are_available_individually(self):
        self.convert('g=Game()\ng.describe("api:g.__init__")', fails="Unknown call")
