"""The art toolkit is project source. Exercise the copies that the agent actually uses."""

import json
import re
import struct
import sys
import unittest
import zlib
from pathlib import Path

from backend.hermes import host
from backend.library.gateway import component_tools, project_script
from backend.system import paths
from tests.support import isolated_home, make_c_game

GUIDE = paths.PLUGIN_ROOT / "skills/c-game-development/references/pixel-art.md"


class PixelArt(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.root = make_c_game(home.base)
        registry = host.registry()
        record = registry.upsert(str(self.root), engine="hermretro")
        registry.bind(record["id"], "artist", host.profile_identity())

    def call(self, action, *, ok=True, **args):
        result = json.loads(component_tools.handle(action, args, session_id="artist"))
        self.assertEqual(result.get("ok"), ok, result)
        return result

    def install(self):
        result = self.call("add", names=["pixel_art"])
        self.assertCountEqual(result["added"], ["art/gbart.py", "art/gbtiles.py", "art/gbexport.py"])

    def run_script(self, source):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        script = self.root / "scratch/draw.py"
        script.parent.mkdir(exist_ok=True)
        script.write_text(source)
        result = json.loads(project_script.handle({"script": "scratch/draw.py"}, session_id="artist"))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result.get("ok"), result)
        return result

    def test_documented_generator_in_the_offline_runner(self):
        self.install()
        example = GUIDE.read_text().split("```python\n")[1].split("```")[0]
        result = self.run_script(example)
        self.assertCountEqual(result["changed"], ["art/star.png", "src/star.c"])
        self.assertEqual(result["output"], "4 tiles\n")
        source = (self.root / "src/star.c").read_text()
        self.assertIn("const unsigned char star_tiles[]", source)
        self.assertEqual(len(re.findall(r"0x[0-9a-f]{2}", source)), 64 + 8)
        png = (self.root / "art/star.png").read_bytes()
        self.assertEqual(png[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual(struct.unpack(">II", png[16:24]), (64, 64))
        raw = zlib.decompress(png[41:-16])
        self.assertEqual(len(raw), 64 * (64 * 3 + 1))
        self.assertEqual(raw[-192:-189], bytes([85, 70, 150]))
        self.assertEqual(self.run_script(example)["changed"], [])
        self.call("remove", name="pixel_art", ok=False)

    def test_tile_order_bitplanes_palette_clipping_and_bank_boundaries(self):
        self.install()
        self.run_script("""
from art.gbart import blank, grid, blit, line
from art.gbtiles import palette, tiles, tilemap
from art.gbexport import c_array, png

dst = blank(2, 2, 2)
blit(dst, grid(['3.', '1.']), -1, 0, transparent=0, flip_x=True, flip_y=True)
assert dst == [[1,2],[3,2]]
line(dst, 1, 3, 1, -1, 0)
assert dst == [[1,0],[3,0]]
assert grid(['ab'], {'a': 3, 'b': 0}) == [[3, 0]]
assert tiles(grid(['123.....'] * 8)) == bytes([0xa0, 0x60]) * 8
assert palette([(255,0,0),(0,255,0),(0,0,255),(255,255,255)]) == bytes.fromhex('1f00 e003 007c ff7f')
img = [[(x//8) + 2*(y//8) for x in range(16)] for y in range(16)]
packed = tiles(img)
assert tiles(img,tall=True) == packed[:16]+packed[32:48]+packed[16:32]+packed[48:]
assert tilemap(img,252) == (packed, bytes([252,253,254,255]))
assert tilemap(blank(16,8),255) == (bytes(16), bytes([255,255]))
for f in (lambda: tiles(blank(8,8),tall=True),lambda: tiles(blank(8,8,4)),lambda: tiles(blank(9,8)),
          lambda: tilemap(img,253),lambda: grid(['#']),lambda: grid(['1','11']),
          lambda: palette([(0,0,0)]*3), lambda: palette([(256,0,0)]*4),
          lambda: c_array('bad-name',[1]),lambda: png('bad.png', [[-1]], [(0,0,0)])):
    try:
        f()
    except ValueError:
        continue
    raise AssertionError(f)
""")

    def test_edits_survive_repeat_add_and_receipts_cannot_target_other_files(self):
        self.assertIn("pixel_art", self.call("search", query="sprites 2bpp PNG")["matches"])
        self.install()
        path = self.root / "art/gbtiles.py"
        path.write_text("# my own tiles")
        self.assertEqual(self.call("add", names=["pixel_art"])["added"], [])
        self.assertEqual(self.call("list")["installed"]["pixel_art"], {"art/gbtiles.py": "edited"})
        self.call("remove", name="pixel_art", ok=False)
        self.assertEqual(path.read_text(), "# my own tiles")
        self.call("save", name="unsafe", description="no", files=["art/gbtiles.py"], ok=False)
        receipt = self.root / ".hermretro/components.json"
        data = json.loads(receipt.read_text())
        data["pixel_art"]["files"]["art/other.py"] = "0" * 64
        receipt.write_text(json.dumps(data))
        self.call("remove", name="pixel_art", ok=False)

    def test_removal_preserves_other_art_and_c_components(self):
        self.install()
        self.call("add", names=["input"])
        file = self.root / "art/icon.py"
        file.write_text("print('hello')")
        self.call("remove", name="pixel_art")
        self.assertEqual(list(file.parent.iterdir()), [file])
        self.assertEqual(self.call("list")["installed"], {"input": "clean"})

    def test_fresh_chat_keeps_the_custom_grid_and_restores_only_missing_exporter(self):
        self.install()
        art = self.root / "art"
        (art / "gbart.py").write_text("def theme(): return 17\n")
        original = (art / "gbexport.py").read_bytes()
        (art / "gbexport.py").unlink()
        registry = host.registry()
        record = registry.entry_for(str(self.root))
        registry.bind(record["id"], "next", host.profile_identity(), replace="artist")
        self.call("add", names=["pixel_art"], ok=False)
        request = {"names": ["pixel_art", "input"]}
        response = json.loads(component_tools.handle("add", request, session_id="next"))
        self.assertCountEqual(response["added"], ["art/gbexport.py", "src/input.c", "src/input.h"])
        self.assertEqual((art / "gbexport.py").read_bytes(), original)
        self.assertEqual((art / "gbart.py").read_text(), "def theme(): return 17\n")

    def test_room_and_animation_example_is_repeatable_in_a_game(self):
        self.call("add", names=["kit:tilemaps", "kit:art_preview"])
        example = GUIDE.read_text().split("```python\n")[2].split("```")[0]
        result = self.run_script(example + '\nassert "cave_tiles" in source and "spark_ticks" in source')
        self.assertCountEqual(result["changed"], ["art/walls.png", "art/poses.png", "art/scene.png"])
        self.assertIn("'tiles': 2", result["output"])
        self.assertEqual(self.run_script(example)["changed"], [])
        self.call("remove", name="pixel_art", ok=False)
        self.call("remove", name="kit:tilemaps", ok=False)

    def test_ordered_room_edits_are_atomic_and_use_independent_layers(self):
        self.call("add", names=["kit:tilemaps"])
        self.run_script("""
from art.gbart import blank
from art.gbmap import Room
art = {"a":blank(8,8), "b":blank(8,8,1), "c":blank(8,8,1)}
room = Room(3,2,art,"a",motifs={"arch":[["b","c"], [None,"a"]]})
room.protect(0,1)
before = room.data()
ops = [{"collision":255, "at":[1,1]}, {"palette":2, "area":[0,0,3,1]},
       {"fill":"b", "area":[1,0,2,2]}, {"stamp":"arch", "at":[0,0]}]
report = room.apply(ops,dry_run=True)
assert report == {"tiles":2, "changed":5, "palettes":[0,2]}
assert room.data()==before
assert room.apply(ops)==report
assert room.apply(ops)["changed"]==0
assert room.collision==bytes([0,0,0,0,255,0])
assert room.data(254)==dict(tiles=bytes([255,0])*8+bytes(16), map=bytes([254]*3+[255,255,254]),
                            attrs=bytes([2,2,2,0,0,0]),collision=room.collision)
assert "const unsigned char park_attrs[]" in room.export("park")
colors = [[(j,0,0)]*4 for j in range(3)]
image, rgb = room.render(colors,overlay=True)
assert image[0][0]==9 and image[8][8]==12 and image[9][8]==0 and len(rgb)==13
saved = room.data()
for op in [{"place":"b","at":[0,1]}, {"collision":7,"at":[0,1]}, {"palette":8,"at":[2,1]},
           {"fill":"a","area":[-1,0,3,1]}, {"collision":256,"at":[1,0]}, {"stamp":"arch","at":[2,0]},
           {"place":"bad","at":[0,0]}, {"place":"b","at":[0,0],"palette":1}]:
    try:
        room.apply([{"place":"a","at":[0,0]},op])
    except ValueError:
        assert room.data()==saved
    else:
        raise AssertionError(op)
try: room.data(255)
except ValueError: pass
else: raise AssertionError("overflowing tile bank")
""")

    def test_sprite_budget_animation_and_font_measurement(self):
        self.call("add", names=["kit:art_preview", "animation", "kit:tilemaps"])
        self.run_script("""
from art.gbart import blank
from art.gbpreview import animation, budget, compact, dialogue, hud, scene, sheet, swatches
from art.gbtiles import tiles
import re
hero = blank(16,16,1)
hero[0][0] = 0
other = blank(16,16,2)
frames = [hero, other]
clip = animation("walk", frames, [4,7], tall=True, clip=True)
assert "animation_clip_t walk_clip = {walk_frames, 2, 1}" in clip
assert "{0,4}, {1,7}" in clip
assert bytes(int(n,16) for n in re.findall("0x(..)",clip))==tiles(hero,tall=True)+tiles(other,tall=True)
assert sheet([[[1]],[[2]],[[3]]],2)==[[1,0,2],[0,0,0],[3,0,0]]
actors = [("hero",0,0,hero,0),("ghost",-70,15,blank(72,8,2),1)]
assert budget(actors)==dict(objects=13,tiles=13,palettes=[0,1],peak=11,line=15,
                             actors=["hero","ghost"],overflow=1,over40=False,over256=False)
from art.gbmap import Room
room = Room(2,2,{"x":blank(8,8), "y":blank(8,8,1)},"x")
room.apply([{"place":"y","at":[0,0]}])
assert budget(actors,room=room,bg_first=126,sprite_first=126)["overlap"] is None
assert budget(actors,room=room,bg_first=127,sprite_first=126)["overlap"]==(128,128)
assert budget(actors,sprite_first=255)["over256"]
assert budget([actors[0]]*11)["over40"]
assert budget([actors[0]]*11,tall=True)["objects"]==22
assert budget([("x",2,-16,hero,0)])["peak"]==0
samples, colors = swatches([[(255,7,31)]*4,[(8,0,0)]*4],2)
assert samples[2]==[4,4,5,5,6,6,7,7] and colors[0]==(255,0,24) and colors[4]==(8,0,0)
assert compact([[(0,0,0)]*4,[(7,7,7)]*4,[(8,0,0)]*4])[1]==[0,0,1]
bg = blank(4,4,3)
image, colors = scene((bg,[(0,0,0)]*4),actors,[[(1,0,0)]*4,[(0,2,0)]*4])
assert bg==blank(4,4,3) and image[0]==[3,5,5,5] and len(colors)==12
font = {"i":[[1]],"w":[[2,2]]}
assert dialogue("iw\\ni",font,3,2,spacing=1,leading=1)==dict(widths=[4,1],height=3,wide=[0],below=1)
assert hud(bg,0,0,"iw",font,spacing=1)[0]==[1,3,2,2] and bg==blank(4,4,3)
for f in (lambda: animation("x",frames,[1]),lambda: animation("x",frames,[0,2]),
          lambda: hud(bg,3,0,"w",font),lambda: dialogue("z",font,5,5),
          lambda: budget(actors,tall=True),lambda: scene((bg,[]),actors,[])):
    try: f()
    except ValueError: pass
    else: raise AssertionError(f)
""")

    def test_lettering_alone_installs_the_grid_tools_it_imports(self):
        added = self.call("add", names=["kit:lettering"])
        self.assertIn("art/gbart.py", added["added"])
        self.run_script("from art.gbfont import glyphs, text\nassert len(text(glyphs(), 'GO!')[0]) == 17")

    def test_independent_generators_compose_editable_game_assets(self):
        self.call("add", names=["kit:lettering", "kit:illustration", "kit:sprite_sheet"])
        self.run_script("""
from art.gbfont import glyphs, text
from art.gbpaint import rect, disc, compose, background
from art.gbart import blank
from art.gbsheet import animation
assert len(text(glyphs(),"GO! 123")[0])==41
font=glyphs({"A":[2,5,7]},width=3,scale=2)
assert font["A"][0] == [0,0,1,1,0,0]
assert len(text(font,"A\\nA")) == 13
grid=blank(16,16)
rect(grid,-1,-1,4,4,1,fill=False)
disc(grid,0,0,1,2)
assert grid[0][:4]==[2,2,1,0] and grid[1][1]==0
pose=compose(16,16,[(grid,0,0,None),(text(font,"A"),0,4,0)])
assert pose[4][2]==1 and grid[4][2]==0
packed, frames=animation([pose,pose,blank(8,16)],tall=True,first=254)
assert len(packed)==32 and frames==[[(0,0,254)],[(0,0,254)],[]]
colors=[(0,0,0)]*4
data, ids, attrs, rgb=background(blank(16,8),[colors,colors],[1,0],first=3)
assert len(data)==16 and list(ids)==[3,3] and list(attrs)==[1,0] and len(rgb)==16
for bad in [lambda: animation([pose],tall=True,first=1), lambda: glyphs({"X":[8]},3),
            lambda: background(grid,[colors],[1]*4),lambda: animation([pose,blank(8,16,3)],tall=True,first=254)]:
    try: bad()
    except ValueError: pass
    else: raise AssertionError()
""")

    def test_batch_resumes_only_matching_inputs_and_stops_at_completion(self):
        self.call("add", names=["kit:search_batches"])
        source = """
from art.gbbatch_search import batch
r = batch("scratch/run.json","map1",0,lambda n:(n+1,n==2),limit=2)
print(r['state'],r['done'])
try: batch("scratch/run.json","map2",0,lambda n:(4,True))
except ValueError: pass
else: raise AssertionError()
"""
        self.assertEqual(self.run_script(source)["output"], "2 False\n")
        self.assertEqual(self.run_script(source)["output"], "3 True\n")
        self.assertEqual(self.run_script(source)["changed"], [])

    def test_script_feedback_for_time_resource_and_staging_failures(self):
        import subprocess
        from unittest.mock import patch
        from backend.system import script_runner

        scratch = self.root / "scratch"
        scratch.mkdir(exist_ok=True)
        (scratch / "test.py").write_text("pass")
        for code, output, hint in [
            (137, "", "20s CPU"),
            (-9, "progress", "20s CPU"),
            (1, "FileNotFoundError: gbdk.json", "args"),
            (1, "BlockingIOError", "single process"),
        ]:
            with patch.object(script_runner, "run", return_value=(code, output)):
                result = json.loads(project_script.handle({"script": "scratch/test.py"}, session_id="artist"))
                self.assertIn(hint, result["nextStep"])
                self.assertIn(output, result["error"])
        with patch.object(script_runner, "run", side_effect=subprocess.TimeoutExpired("helper", 30)):
            result = json.loads(project_script.handle({"script": "scratch/test.py"}, session_id="artist"))
            self.assertIn("30s wall", result["error"])
