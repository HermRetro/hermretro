"""HermRetro project inventory, contextual discovery and independent editable generators."""

import json
import os
import sys
import unittest
from pathlib import Path

from unittest.mock import patch

from backend.hermes import file_feedback, host
from backend.library.access import Access
from backend.library.gateway import component_tools, project_script
from tests.support import isolated_home, make_c_game, make_library_game


class Helpers(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base)
        registry = host.registry()
        record = registry.upsert(str(self.root), engine="hermretro")
        registry.bind(record["id"], "game", host.profile_identity())

    def call(self, action, *, ok=True, chat="game", **args):
        result = json.loads(component_tools.handle(action, args, session_id=chat))
        self.assertEqual(result.get("ok"), ok, result)
        return result

    def test_plan_ranks_helpers_and_batch_inspection_is_read_only(self):
        self.call("search", plan=True, ok=False)
        brief = self.root / "docs/game/GAME-BRIEF.md"
        brief.parent.mkdir(parents=True, exist_ok=True)
        brief.write_text("A hidden castle with doors, tilemaps, stamps and custom palettes. Compose music.")
        ranked = self.call("search", plan=True, namesOnly=True)
        self.assertLessEqual({"kit:world", "kit:tilemaps", "kit:composer"}, set(ranked["names"]))
        self.assertNotIn("castle", json.dumps(ranked))
        first = self.call("search", plan=True, namesOnly=True, limit=1)
        self.assertEqual(first["names"], ranked["names"][:1])
        self.assertEqual(first["next"], 1)
        row = self.call("inspect", names=["kit:tilemaps", "kit:composer", "kit:tilemaps"])["helpers"]
        self.assertEqual(list(row), ["kit:tilemaps", "kit:composer"])
        self.assertEqual(row["kit:tilemaps"]["needs"], ["pixel_art"])
        self.assertEqual(row["kit:composer"]["needs"], ["sound"])
        self.assertEqual(self.call("list")["installed"], {})
        self.call("inspect", name="body", names=["input"], ok=False)

    def test_brief_edit_gives_only_hermretro_a_bounded_suggestion(self):
        path = self.root / "docs/game/FIRST-BUILD.md"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("A private story about tilemaps, stamps, floor tiles and wall motifs.")
        raw = json.dumps({"success": True, "files_modified": [str(path)]})
        answer = json.loads(file_feedback.after_edit(raw, "game", None))
        self.assertIn("kit:tilemaps", answer["components"]["optional"])
        self.assertNotIn("private", str(answer["components"]))
        for engine in ("gbdk", "gbstudio", "hermretro", "hermretro_v2"):
            with patch.object(
                file_feedback.scope, "current", return_value=Access(engine, self.root, engine != "hermretro")
            ):
                self.assertEqual(file_feedback.after_edit(raw, "game", None), raw)

    def test_hints_point_to_one_reference_and_never_copy_the_plan(self):
        path = self.root / "docs/game/GAME-BRIEF.md"
        path.parent.mkdir(parents=True, exist_ok=True)
        raw = json.dumps({"ok": True, "changed": ["docs/game/GAME-BRIEF.md"]})
        for intent, component, guide in (
            ("Animate a character", "animation", "pixel-art"),
            ("Check visual glitches", "kit:art_preview", "quality"),
            ("Test a difficult jump", "jump_window", "playing-and-faults"),
            ("Compose music", "kit:composer", "components"),
        ):
            with self.subTest(intent=intent):
                path.write_text(f"Private story. {intent}. " * 30)
                reply = file_feedback.after_edit(raw, "game", None, script=True)
                hint = json.loads(reply)["components"]
                self.assertNotIn("Private", reply)
                self.assertLess(len(reply), 260)
                self.assertIn(component, hint["optional"])
                self.assertEqual(hint["guide"], f"references/{guide}.md")
        path.write_text("New Game Boy Color ROM. Title. Gameplay. Play. Restart.")
        self.assertEqual(file_feedback.after_edit(raw, "game", None, script=True), raw)

    def test_inventory_is_scoped_bounded_and_refuses_stale_pages(self):
        src = self.root / "src"
        for i in range(34):
            (src / f"story{i}.c").write_text('#include "doors.h"\nint go_gate;')
        self.call("add", names=["kit:composer"])
        first = self.call("list", inventory={"query": "GATE", "references": True})
        self.assertEqual(first["total"], 34)
        self.assertEqual(
            first["resources"][0], {"path": "src/story0.c", "bytes": 31, "line": 2, "includes": ["doors.h"]}
        )
        more = dict(query="GATE", references=True, offset=first["next"], revision=first["revision"])
        second = self.call("list", inventory=more)
        self.assertEqual(second["next"], 32)
        (src / "story0.c").write_text("int opened;")
        self.call("list", inventory=more, ok=False)
        result = self.call("list", inventory={"folder": "art"})
        self.assertEqual(result["resources"][0]["component"], "kit:composer")
        self.call("list", inventory={"folder": "../"}, ok=False)

    def test_inventory_omits_links_private_directories_and_nested_games(self):
        src = self.root / "src"
        private = self.home.base / "secret.c"
        private.write_text("private_marker")
        (src / "soft.c").symlink_to(private)
        os.link(private, src / "hard.c")
        (src / "outside").symlink_to(self.home.base)
        (src / ".private.c").write_text("private_marker")
        nested = make_c_game(src, "nested")
        (nested / "src/main.c").write_text("private_marker")
        self.assertEqual(self.call("list", inventory={"query": "private_marker"})["total"], 0)
        make_library_game(self.home, "Scratch", c=True, chat="scratch")
        make_library_game(self.home, "Studio", chat="studio")
        for chat in ("scratch", "studio"):
            self.call("list", chat=chat, inventory={}, ok=False)
            self.call("add", chat=chat, names=["kit:tilemaps"], ok=False)

    def test_generator_dependencies_keep_edits_and_references(self):
        self.call("add", names=["kit:world", "kit:tilemaps", "kit:art_preview"])
        self.call("remove", name="pixel_art", ok=False)
        (self.root / "art/run.py").write_text("from art.gbmap import Room")
        self.call("remove", name="kit:tilemaps", ok=False)
        self.call("remove", name="kit:art_preview")
        self.assertTrue((self.root / "art/gbmap.py").exists())
        target = self.root / "art/gbworld.py"
        target.write_text("# changed")
        self.call("add", names=["kit:world"])
        self.call("remove", name="kit:world", ok=False)
        self.assertEqual(target.read_text(), "# changed")

    def test_composer_import_survives_sibling_art_script_without_changing_the_game(self):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.call("add", names=["kit:composer"])
        scratch = self.root / "scratch"
        scratch.mkdir(exist_ok=True)
        (scratch / "sibling.py").write_text("value = 7")
        source = """from art.gbmusic import song
from sibling import value
import sys
assert __name__ == "__main__"
assert sys.argv[1:] == ["example"]
print(song.__name__, value)
"""
        (scratch / "art.py").write_text(source)
        (scratch / "score.py").write_text(source)
        for script in ("scratch/art.py", "scratch/score.py"):
            result = json.loads(project_script.handle({"script": script, "args": ["example"]}, session_id="game"))
            if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
                self.skipTest("host disabled user namespaces")
            self.assertTrue(result.get("ok"), result)
            self.assertEqual(result["output"].strip(), "song 7")
            self.assertEqual(result["changed"], [])
        self.assertFalse((self.root / "art/__init__.py").exists())
        self.assertEqual((scratch / "art.py").read_text(), source)

    def test_world_and_output_batches_in_the_offline_runner(self):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.call("add", names=["kit:world", "kit:tilemaps", "kit:asset_batch", "kit:composer"])
        script = self.root / "scratch/generate.py"
        script.parent.mkdir(exist_ok=True)
        script.write_text("""
from pathlib import Path
from art.gbmap import Room
from art.gbworld import check
from art.gbmusic import track
from art.gbbatch import publish
atlas = {"a":[[0]*8 for _ in range(8)]}
rooms = {n:Room(20,18,atlas,"a") for n in ("dock","tower","hall")}
rooms["dock"].apply([{"collision":1,"area":[3,0,1,18]}])
links = [(("dock",1,2),("tower",0,0)),(("dock",4,2),("hall",1,1)),(("tower",0,0),("dock",3,0))]
report = check(rooms,links,("dock",0,0),goals=[("tower",1,2),("hall",2,2)])
assert report == {"invalid_links":[2],"unreachable_rooms":["hall"],"unreachable_exits":[("dock",4,2)],"goal_steps":[7,None]}
assert track(0,"C3 D#3:7 -",beat=2,transpose=1)==bytes([0x92,2,2,5,7,0,2,254])
for bad in ("C2","D3:0","H","B7:256"):
    try:track(0,bad)
    except ValueError:continue
    raise AssertionError(bad)
for paths in (["src/maps","src/maps/room.h"],["src/maps/room.h","src/MAPS"],["src/main.c/bad.h"]):
    try:publish(dict.fromkeys(paths,b"new"),dry_run=True)
    except ValueError:pass
    else:raise AssertionError("expected file and folder conflict")
files={"src/generated.c":"int x;","assets/map.bin":b'1234'}
publish(files,dry_run=True)
assert not Path("src/generated.c").exists()
old=publish(files)["hashes"]
files["src/generated.c"]="int y;"
publish(files,previous=old)
files["src/generated.c"]="int z;"
files["assets/map.bin"]=b'abcd'
try:publish(dict(reversed(list(files.items()))),previous=old)
except ValueError:pass
else:raise AssertionError("expected stale output")
assert Path("assets/map.bin").read_bytes()==b'1234'
""")
        result = json.loads(project_script.handle({"script": "scratch/generate.py"}, session_id="game"))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result.get("ok"), result)
        self.assertEqual((self.root / "src/generated.c").read_text(), "int y;")
