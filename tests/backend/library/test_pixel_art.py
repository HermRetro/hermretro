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
