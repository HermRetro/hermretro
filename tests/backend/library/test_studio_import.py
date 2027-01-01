"""Find the import and repair surface without opening the game's source."""

import json

from backend.system import paths
from tests.backend.library.plugin_fixture import ComponentCase


class ImportDiscovery(ComponentCase):
    def test_all_catalog_titles_find_the_same_guide_as_the_exact_id(self):
        events = json.loads((paths.PLUGIN_ROOT / "engine/src/events/gb-studio-events.json").read_text())["events"]
        for key, row in events.items():
            with self.subTest(command=key):
                query = "studio:" + row["name"]
                names = self.call("search", query=query, namesOnly=True)
                self.assertEqual(names["names"], ["studio:" + key])
        example = self.call("search", query="EVENT_ACTOR_MOVE_TO")
        self.assertEqual(self.call("search", query="GB Studio:  ACTOR   Move to "), example)
        self.assertEqual(self.call("search", query="gb studio actor move to"), example)
        self.assertEqual(self.call("inspect", name="studio:Actor Move To")["guide"]["command"], "EVENT_ACTOR_MOVE_TO")
        self.assertNotIn("studio:EVENT_ACTOR_MOVE_TO", self.call("search", query="actor move to")["matches"])

    def test_exact_event_queries_show_the_next_check_and_batch_with_other_lookups(self):
        for cmd, package in (("EVENT_CAMERA_MOVE_TO", "camera"), ("EVENT_OVERLAY_SHOW", "overlay")):
            with self.subTest(cmd):
                name = "studio:" + cmd
                found = self.call("search", query=cmd.lower())
                self.assertEqual(list(found["matches"]), [name])
                self.assertEqual(found["inspect"], [name, package, "api:studio"])
                self.assertEqual(self.call("search", query=name, namesOnly=True)["names"], [name])
                self.assertEqual(self.call("search", query=cmd, offset=1)["matches"], {})
                guide = self.call("inspect", name=name)["guide"]
                self.assertEqual(guide["route"], "import")
                self.assertIn(guide["verify"], found["matches"][name])
                self.assertLess(len(json.dumps(guide)), 256)
                batch = self.call("inspect", names=[name, "api:g.check"])
                self.assertEqual(batch["plugins"][name]["guide"], guide)
                self.assertIn("g.check(", batch["calls"][0])

    def test_older_and_malformed_conversion_indexes_cannot_borrow_template_support(self):
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(exist_ok=True)
        cmd = "EVENT_TEXT"
        name = "studio:" + cmd
        row = dict(commands=[cmd], inspect="interface", route="port", verify="Check the answer.")
        manifest = dict(version=3, manual={"interface": {"calls": ["g.hud(text)"]}})
        for bad in (None, {}, ["text"], [{**row, "route": True}], [{**row, "inspect": "missing"}]):
            index.write_text(json.dumps(dict(manifest, studioEvents=bad)))
            self.call("inspect", name=name, ok=False)
            self.assertNotIn(name, self.call("search", query=cmd)["matches"])
            self.assertNotIn(name, self.call("search", query="studio:Display Dialogue")["matches"])
        index.write_text(json.dumps(dict(manifest, studioEvents=[row])))
        record = self.call("inspect", name=name)
        self.assertEqual(record["source"], "conversion")
        self.assertEqual(record["guide"]["route"], "port")
        self.assertEqual(self.call("search", query=cmd)["inspect"], [name, "interface", "api:events"])

    def test_import_and_script_guides_stay_distinct(self):
        for query in ("import GB Studio project", "migrate my gbsproj", "preflight GB Studio zip"):
            with self.subTest(query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "api:studio")
        self.assertEqual(next(iter(self.call("search", query="GBVM")["matches"])), "api:gbvm")
        self.assertEqual(next(iter(self.call("search", query="tween a number")["matches"])), "timers")
        guide = self.call("inspect", name="api:studio")["guide"]
        self.assertIn("StudioProject", guide["example"])
        self.assertIn(
            "StudioProject(source,*,target=None,overrides=None,extensions=None,repairs=(),ports=None)", guide["calls"]
        )
        self.assertIn("StudioProject.report(*,limit=None)", guide["calls"])
        self.assertIn("p.report(limit=3)", guide["example"])
        signature = self.call("inspect", name="api:StudioProject.name")["guide"]["calls"]
        self.assertEqual(signature, ["StudioProject.name(kind,identifier)"])
        events = self.call("inspect", name="api:StudioProject.events")["guide"]["calls"]
        self.assertEqual(events, ["StudioProject.events(command,*,source=None,**where)"])
