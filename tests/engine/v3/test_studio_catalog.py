"""Every active Studio event has one explicit path for an agent to take."""

import json

from .fixture import TEMPLATE, PortableGame


class StudioCatalog(PortableGame):
    def test_every_live_command_maps_once_and_suggests_a_published_api(self):
        catalog = json.loads((TEMPLATE.parents[1] / "src/events/gb-studio-events.json").read_text())
        events = catalog["events"]
        index = self.convert(
            """from hermretro import StudioProject
g=Game()
x=StudioProject.support("camera_move_to")
assert x["route"] == "import" and x["inspect"] == "camera"
assert g.describe("studio:EVENT_CAMERA_MOVE_TO")==x
x["verify"]="changed"
assert StudioProject.support("EVENT_CAMERA_MOVE_TO")["verify"]!="changed"
assert StudioProject.support("EVENT_MY_ACTION")["route"]=="unmapped"
g.build()"""
        )
        manual = index["manual"]
        targets = set(manual) | {
            "api:" + call.partition("(")[0] for topic in manual.values() for call in topic["calls"]
        }
        seen = set()
        for row in index["studioEvents"]:
            with self.subTest(row=row["inspect"]):
                self.assertIn(row["inspect"], targets)
                self.assertIn(row["route"], ("import", "port"))
                self.assertTrue(0 < len(row["verify"]) <= 200)
                self.assertTrue(row["commands"])
                for command in row["commands"]:
                    self.assertNotIn(command, seen)
                    self.assertIn(command, events)
                    seen.add(command)
        active = {key for key, event in events.items() if not event.get("deprecated")}
        self.assertFalse(active - seen, f"Missing commands from {catalog['gbStudioVersion']}: {active - seen}")
