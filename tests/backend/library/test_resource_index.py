"""Scoped, non-executing project discovery through the agent's component tool."""

import json
import shutil

from backend.system import paths
from tests.backend.library.plugin_fixture import ComponentCase


class ResourceIndex(ComponentCase):
    def setUp(self):
        super().setUp()
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", self.one, dirs_exist_ok=True)
        self.index = self.one / "src/baked/index.json"
        self.make = self.one / "assets/art/make.py"

    def lookup(self, query="", *, ok=True, **options):
        return self.call("list", inventory=dict(folder="game", query=query, **options), ok=ok)

    def test_only_the_last_conversion_is_read_and_bound_to_this_chat(self):
        self.assertIn("sprite:moth", self.lookup()["resources"])
        self.call("list", "two", inventory={"folder": "game"}, ok=False)
        self.make.write_text("raise RuntimeError('this should never be imported')")
        actual = self.lookup("sprite:moth", references=True)
        self.assertTrue(actual["recipeChanged"])
        self.assertEqual(actual["mentionedBy"], ["phase:render"])
        self.assertNotIn("RuntimeError", json.dumps(actual))

    def test_zone_and_hotspot_coordinates_preserve_the_source_trigger(self):
        self.make.write_text("""from hermretro import Game
g=Game(count=0)
g.room("lake")
g.pointer()
g.zone("arrival","++count",at=(8,0),size=(152,144),camera=True)
g.hotspot("beacon","++count",at=(32,16),size=(24,8))
g.studio_ids={"zone:arrival":"trigger:inlet","hotspot:beacon":"trigger:tower"}
g.build()""")
        result = self.convert()
        self.assertTrue(result.get("ok"), result)
        for source, key, at in [("inlet", "zone:arrival", [8, 0]), ("tower", "hotspot:beacon", [32, 16])]:
            self.assertEqual(self.lookup(source)["resources"], [key])
            detail = self.lookup(key, references=True)
            self.assertEqual(detail["at"], at)
            self.assertEqual(detail["studioId"], "trigger:" + source)
            self.assertIn("room:lake", detail["usedBy"])

    def test_imported_scene_can_be_found_by_source_id_without_reopening_the_archive(self):
        source = paths.PLUGIN_ROOT / "engine/examples/starter"
        uid = json.loads((source / "project/scenes/start/scene.gbsres").read_text())["id"]
        shutil.make_archive(str(self.one / "assets/source"), "zip", source)
        self.make.write_text("""from hermretro import StudioProject
p=StudioProject("assets/source.zip")
p.game().build()""")
        result = self.convert()
        self.assertTrue(result.get("ok"), result)
        self.make.write_text("raise RuntimeError('no execution')")
        names = self.lookup(uid)["resources"]
        self.assertEqual(len(names), 1)
        self.assertTrue(names[0].startswith("room:gs_start_"))
        self.assertEqual(self.lookup(names[0])["studioId"], "scene:" + uid)

    def test_converted_room_and_assets_keep_structured_edges_separate_from_native_code(self):
        self.make.write_text("""from hermretro import Game
g=Game(cash=2)
g.palette("night", "122340 720000 771100 ffffff")
g.tile("floor",["..11...."]*8,"night")
g.terrain("f","floor",name="flooring")
r=g.room("bay",["f"*20]*18)
r.layer("People",[".@..k....D"+"."*10]+["."*20]*17,role="markers")
g.sprite("bat",["22222222"]*8,"night")
g.player(sprite="bat",at="@")
g.pickup("coin",at="k",field="cash")
g.door("gate",at="D",requires={"cash":3})
g.dialogue("seller","Trade {cash}?",portrait="bat")
g.task("meeting",("say","seller"),room="bay",start=False)
g.on("pressed & J_A","hr_task_start(TASK_meeting) /* MSG_seller */")
g.check("open","-:8",cash=2,hero={"x":8},room="bay")
g.build()""")
        result = self.convert()
        self.assertTrue(result.get("ok"), result)
        room = self.lookup("room:bay")
        self.assertEqual(room["placements"][0], ["player", 8, 0, 8, 8])
        self.assertEqual(room["exits"], [["gate", "win", 72, 0]])
        self.assertEqual(room["size"], [20, 18])
        self.assertNotIn("recipeChanged", room)
        self.assertIn("layer:bay/People", self.lookup("room:bay", references=True)["uses"])
        self.assertEqual(self.lookup("actor:gate")["requires"], ["cash"])
        self.assertEqual(self.lookup("task:meeting", references=True)["mentionedBy"], ["phase:events"])
        dialogue = self.lookup("dialogue:seller", references=True)
        self.assertNotIn("mentionedBy", dialogue)
        self.assertIn("task:meeting", dialogue["usedBy"])
        self.assertIn("field:cash", dialogue["uses"])
        self.assertNotIn("Trade", json.dumps(dialogue))
        self.assertCountEqual(self.lookup("sprite:bat", references=True)["usedBy"], ["actor:player", "dialogue:seller"])
        self.assertIn("terrain:flooring", self.lookup("tile:floor", references=True)["usedBy"])
        self.assertIn("room:bay", self.lookup("terrain:flooring", references=True)["usedBy"])
        self.assertIn("tile:floor", self.lookup("palette:night", references=True)["usedBy"])
        self.assertEqual(self.lookup("actor:")["resources"], ["actor:coin", "actor:gate", "actor:player"])

    def test_revision_guards_pages_and_limits_fields_from_an_untrusted_game(self):
        data = json.loads(self.index.read_text())
        graph = data["resources"]
        graph["items"].update({f"room:r{i}": dict(uses=["actor:extra"]) for i in range(40)})
        graph["items"]["actor:extra"] = {"source": "forbidden", "role": "hide this", "material": -1.2}
        data["nativeUnits"] = {"art.c": "private"}
        self.index.write_text(json.dumps(data))
        current = self.lookup("actor:extra", references=True)
        self.assertNotIn("role", current)
        self.assertNotIn("forbidden", json.dumps(current))
        self.assertNotIn("material", current)
        self.assertTrue(current["nativeEdits"])
        seen = list(current["usedBy"])
        while "next" in current:
            current = self.lookup("actor:extra", references=True, offset=current["next"], revision=current["revision"])
            seen.extend(current["usedBy"])
        self.assertEqual(len(set(seen)), 40)
        self.assertEqual(len(seen), 40)
        graph["revision"] = "1" * 16
        self.index.write_text(json.dumps(data))
        self.assertIn("revision", self.lookup(ok=False, revision=current["revision"])["error"])
        graph["items"]["../outside"] = {}
        self.index.write_text(json.dumps(data))
        self.lookup(ok=False)
        self.lookup(ok=False, offset=-1)

    def test_index_links_and_unindexed_older_projects_do_not_fall_back_to_template_data(self):
        self.index.rename(self.index.with_name("alternate.json"))
        self.index.symlink_to("alternate.json")
        self.lookup(ok=False)
        sources = self.call("list", "two", inventory={"folder": "src"})
        self.assertEqual([entry["path"] for entry in sources["resources"]], ["src/main.c"])
