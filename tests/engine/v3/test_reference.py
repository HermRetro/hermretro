"""Every shipped plugin has a searchable example and a check against the compiled game."""

import json

from .fixture import TEMPLATE, PortableGame


class Reference(PortableGame):
    def test_short_topics_leave_local_and_requested_plugins_in_control(self):
        self.convert("""g=Game()
assert g.describe("events")==g.describe("api:events")
assert "palette_budget" in g.describe("api:g.art.palette_budget")["calls"][0]
g.build()""")
        self.convert('g=Game().use("events")\ng.describe("events")', fails="Missing assets/plugins/events")
        self.plugin("events")
        self.convert("""g=Game()
assert g.describe("events")["id"]=="events"
assert "g.event(" in g.describe("api:events")["calls"][0]
g.build()""")

    def test_skill_examples_convert_with_their_gameplay_checks(self):
        guide = TEMPLATE.parents[2] / "skills/engine-v3"
        for page, checks in (
            ("SKILL.md", {"dark", "dock"}),
            ("references/grid.md", {"wall", "exit"}),
            ("references/art.md", {"pier"}),
            ("references/play.md", {"leave", "wait"}),
            ("references/proofs.md", {"toggle"}),
        ):
            with self.subTest(page=page):
                # The fixture imports Game. Skip fragments that assume an existing game.
                _, marker, body = (guide / page).read_text().partition("```python\nfrom hermretro import Game\n")
                self.assertTrue(marker)
                example, end, _ = body.partition("```")
                self.assertTrue(end)
                self.assertLessEqual(checks, set(self.convert(example)["checks"]))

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
        for field in ("behavior", "material"):
            self.assertEqual(sum(field in topic for topic in manual.values()), 1)
            aliases = [topic["shared"][field] for topic in manual.values() if field in topic.get("shared", {})]
            self.assertEqual(len(aliases), 1)
            self.assertIn(field, manual[aliases[0]])
        self.assertLess(len(json.dumps(manual)), 24576)

    def test_exact_lookups_name_forwarded_parameters_without_overriding_fixed_arguments(self):
        result = self.convert("""g=Game()
p=g.player(at=(8,32),jump_height=26)
g.enemy("bat",at=(96,32),distance=16)
p.attack("shot",speed=4)
assert "jump_height" in g.describe("api:g.player")["keywords"]
assert "damage" in g.describe("api:actor.attack")["keywords"]
assert "at" not in g.describe("api:actor.configure")["keywords"]
g.build()""")
        keys = result["callOptions"]
        entries = [s for topic in result["manual"].values() for s in topic["calls"]]
        declarations = [s for s in entries if "(" in s]
        calls = {s.split("(")[0]: s for s in declarations}
        self.assertEqual(len(calls), len(declarations))
        self.assertGreater(len(entries), len(declarations))
        for entry in entries:
            self.assertIn(entry.partition("(")[0], calls)
        for method, names in keys.items():
            with self.subTest(method=method):
                self.assertIn("**", calls[method])
                self.assertEqual(names, sorted(set(names)))
                self.assertTrue(all(name.isidentifier() for name in names))
        self.assertEqual(set(keys["g.controls"]), set(["a", "b", "left", "right", "up", "down", "start", "select"]))
        self.assertIn("distance", keys["g.enemy"])
        self.assertNotIn("behavior", keys["g.boss"])
        self.assertNotIn("health", keys["g.boss"])
        self.assertNotIn("persistent", keys["g.trigger"])
        self.assertNotIn("role", keys["g.pickup"])
        self.assertNotIn("style", keys["actor.attack"])
        self.assertNotIn("room", keys["room.spawn"])

    def test_only_published_methods_are_available_individually(self):
        self.convert('g=Game()\ng.describe("api:g.__init__")', fails="Unknown call")
