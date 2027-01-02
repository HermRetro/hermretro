"""Run the published art kit through the same project boundary as a V3 agent."""

import json
import sys
from pathlib import Path

from backend.library.gateway import project_script
from backend.system import paths

from .plugin_fixture import ComponentCase

GUIDE = paths.PLUGIN_ROOT / "skills/engine-authoring/references/bare.md"

PATTERN = """
from art.gbatlas import pack
from art.gbart import blank
def unique(count):
    pixels = blank(256, ((count + 31) // 32) * 8)
    for n in range(len(pixels) * 4):
        x, y = (n % 32) * 8, (n // 32) * 8
        pixels[y][x] = 3
        for bit in range(10):
            pixels[y + 1 + bit // 5][x + bit % 5] = (n if n < count else 0) >> bit & 1
    return pixels
"""


class Atlas(ComponentCase):
    def setUp(self):
        super().setUp()
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.call("add", names=["kit:lettering"])

    def script(self, code):
        (self.one / "art/build.py").write_text(code)
        result = json.loads(project_script.handle({"script": "art/build.py"}, session_id="one"))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        return result

    def test_real_guide_and_failure_preserve_the_previous_header(self):
        example = GUIDE.read_text().split("```python\n", 2)[2].split("```", 1)[0]
        result = self.script(example)
        self.assertTrue(result.get("ok"), result)
        header = self.one / "src/bay.h"
        before = header.read_text()
        self.assertIn("void draw_bay(void)", before)
        self.assertIn("set_bkg_data(32,", before)
        self.assertIn("Missing glyphs", self.script(example.replace("SCORE", "score"))["error"])
        self.assertIn("513 distinct tiles", self.script(PATTERN + "pack(unique(513))")["error"])
        self.assertEqual(header.read_text(), before)

    def test_first_preview_can_use_scratch_and_is_only_published_on_success(self):
        self.call("add", names=["kit:art"])
        code = """
from art.gbart import blank
from art.gbpalette import fit
colors = [(0,0,0), (32,32,32), (64,64,64), (255,255,255)]
fit(blank(8, 8), [colors]).preview("scratch/atlas.png")
"""
        preview = self.one / "scratch/atlas.png"
        result = self.script(code + "raise ValueError('discard')\n")
        self.assertIn("ValueError: discard", result["error"])
        self.assertFalse(preview.exists())
        result = self.script(code)
        self.assertTrue(result.get("ok"), result)
        self.assertEqual(result["changed"], ["scratch/atlas.png"])
        self.assertTrue(preview.read_bytes().startswith(b"\x89PNG"))

    def test_exact_bank_boundaries_and_flips(self):
        result = self.script(
            PATTERN
            + """
from art.gbart import blit
from art.gbatlas import label
tile = label("F")
assert len(tile) == len(tile[0]) == 8
row = blank(40, 8)
for n in range(4):
    blit(row, tile, 8 * n, 0, flip_x=n & 1, flip_y=n & 2)
art = pack(row, first=255, palette=6)
assert art.counts == (1, 1)
assert art.ids == bytes([255] * 5)
assert art.attributes == bytes([6, 38, 70, 102, 14])
assert pack(unique(256)).counts == (256, 0)
assert pack(unique(257)).counts == (256, 1)
full = pack(unique(512))
assert full.counts == (256, 256)
assert full.ids == bytes(range(256)) * 2
assert full.attributes == bytes(256) + bytes([8] * 256)
assert full.header("map").count("set_bkg_data(") == 4
"""
        )
        self.assertTrue(result.get("ok"), result)

    def test_region_retains_row_stride_banks_palette_and_flips(self):
        result = self.script("""
from art.gbart import blank, blit
from art.gbatlas import label, pack

scene = blank(24, 16)
blit(scene, label("F"), 8, 0)
blit(scene, label("F"), 0, 8, flip_y=True)
blit(scene, label("F"), 16, 8, flip_x=True)
art = pack(scene, first=255, palette=3)
assert art.region(0, 0, 3, 2) == (art.ids, art.attributes)
assert art.region(1, 0, 2, 2) == (bytes([255]*4), bytes([11, 3, 3, 43]))
assert art.region(0, 1, 1, 1) == (bytes([255]), bytes([75]))
for args in [(-1, 0, 1, 1), (0, -1, 1, 1), (0, 0, 0, 1), (0, 1, 2, 2), (1, 0, 3, 1), (False, 0, 1, 1)]:
    try:
        art.region(*args)
    except ValueError as error:
        assert '3×2' in str(error)
    else:
        raise AssertionError(args)
""")
        self.assertTrue(result.get("ok"), result)

    def test_preflight_checks_export_limits_without_using_spare_slots_or_writing_files(self):
        self.call("add", names=["kit:art"])
        result = self.script(
            PATTERN
            + """
from art.gbpalette import preflight
from json import dumps

assert preflight(unique(4), first=254) == dict(ok=True, banks=(2, 2), capacity_per_bank=2)
overflow = preflight(unique(5), first=254)
assert not overflow["ok"] and "5 distinct tiles" in overflow["error"] and "first=253" in overflow["error"]
assert "first=" not in preflight(unique(513))["error"]
colors = [(i*8,0,0) for i in range(8)]
banks = [colors[:4],colors[4:]]
art = [[1,5]*4 for _ in range(8)]
check = preflight(art, banks)
assert not check["ok"] and check["conflicts"] == 1 and check["palettes"] == 2
assert "slots=8" in check["error"] and "(0,0)" in check["error"]
exact = preflight(art, banks, slots=3)
assert exact["ok"] and exact["palettes"] == 3 and exact["banks"] == (1,0)
assert art[0] == [1,5]*4 and len(banks) == 2
art[4][:5] = range(5)
over = preflight(art, banks, slots=8)
assert not over["ok"] and over["overfull"] == 1 and "slots=8" not in over["error"]
for pic, options, detail in [
    ([], {}, "8×8"), ([0]*8, {}, "rows"), (["1"*8]*8, {}, "grid"),
    (blank(8, 8) + [None], {}, "rows"), (blank(8,8) + [[0]*7], dict(palettes=banks), "Row 8"),
    (blank(264, 8), {}, "32×32"), (blank(8,8,8), dict(palettes=banks), "Pixel (0,0)"),
    (art, dict(palettes=colors[:4]), "Palette 0"), (art, dict(slots=4), "palettes"),
    (art, dict(palettes=[[{1,2,3}]*4]), "RGB triple"), (art, dict(palettes=None, first=-1), "first"),
    (art, dict(palettes=[[0]*4]), "Color 0"), (art, dict(palettes=banks,slots=1), "2–8"),
]:
    report = preflight(pic, **options)
    assert not report["ok"] and detail in report["error"], report
    dumps(report)
"""
        )
        self.assertTrue(result.get("ok"), result)
        self.assertEqual(result["changed"], [])

    def test_pose_sketches_require_whole_objects_and_padding_never_crops(self):
        self.call("add", names=["kit:art"])
        result = self.script("""
from art.gbart import grid, blank, line
from art.gbactors import poses
rows = ["3" + "."*22]*23
pose = grid(rows, size=(24,24), pad=0)
assert len(pose) == 24 and all(len(row)==24 for row in pose)
assert pose[22] == [3]+[0]*23 and pose[23] == [0]*24
assert poses([pose]).slots == 3
rows = [".1......"]*8
assert poses([rows]) == poses(["\\n".join(rows)]) == poses([grid(rows)])
assert poses([[list(row) for row in rows]]) == poses([grid(rows)])
assert poses([rows*2], tall=True) == poses([grid(rows*2)], tall=True)
for operation, detail in [
    (lambda: grid(rows, size=(9, 8)), "row 0"),
    (lambda: grid(rows, size=(8, 9)), "expected 9"),
    (lambda: grid(rows, size=(7, 8), pad=0), "expected 7"),
    (lambda: grid(rows, size=(8, 7), pad=0), "height of 7"),
    (lambda: grid(rows, size=(8, True), pad=0), "size"),
    (lambda: grid(rows, size=(257, 8), pad=0), "256×256"),
    (lambda: grid(rows, size=(8, 2**32), pad=0), "256×256"),
    (lambda: poses([pose, blank(24,25)]), "Pose 1:"),
    (lambda: poses([pose, blank(24,25)]), "24×25"),
    (lambda: poses([pose, ["!"]*8]), "Unknown pixel"),
    (lambda: poses([[list(rows[0])] + blank(8,7)]), "needs an index"),
    (lambda: line(pose, 0, 0, 2.5, 1, 3), "integer"),
]:
    try:
        operation()
    except ValueError as error:
        assert detail in str(error), error
    else:
        raise AssertionError(detail)
""")
        self.assertTrue(result.get("ok"), result)

    def test_palette_conflicts_are_reported_together_and_approximations_require_opt_in(self):
        self.call("add", names=["kit:art"])
        result = self.script("""
from art.gbart import blank
from art.gbpalette import fit
black, white = (0,0,0), (255,255,255)
ramps = [[black, (255,0,0), (254,0,0), white],
         [black, (0,0,255), (0,0,128), white]]
scene = blank(24, 8)
for row in scene:
    row[:8] = [1]*7 + [5]
    row[8:16] = [1] + [5]*7
    row[16:] = [4,0,2,1,0,1,2,0]
paint = fit(scene, ramps)
assert paint.conflicts == {(0,0):8, (1,0):8}, paint.conflicts
assert [a & 7 for a in paint.atlas.attributes] == [0,1,0]
assert paint.pixels[0] == [1]*7+[0,4]+[5]*7+[0,0,1,1,0,1,1,0]
assert scene[0][7] == 5
try:
    paint.header("map")
except ValueError as exc:
    assert "2 palette conflicts (16 pixels)" in str(exc)
    assert "Tiles (0,0) (1,0)" in str(exc)
    assert "slots=8" in str(exc)
else:
    raise AssertionError("a lossy export needs approval")
assert "draw_map" in paint.header("map", approximate=True)
assert paint.conflicts == fit(scene, ramps).conflicts
for invalid in (blank(7,8), blank(8,8,8), blank(8,8,-1), []):
    try:
        fit(invalid, ramps)
    except ValueError:
        continue
    raise AssertionError("invalid art accepted")
""")
        self.assertTrue(result.get("ok"), result)

    def test_reports_separate_full_slots_from_excess_colors_and_invalid_ink(self):
        self.call("add", names=["kit:art"])
        code = """
from art.gbart import blank
from art.gbpalette import fit
colors = [(i*8,0,0) for i in range(32)]
banks = [colors[i:i+4] for i in range(0,32,4)]
pic = blank(16,8)
pic[0][0] = 4
pic[1][8:13] = range(5)
"""
        result = self.script(code + 'fit(pic,banks).header("map")')
        self.assertIn("Tiles (0,0) (1,0)", result["error"])
        self.assertIn("over four RGB555 colors, starting at (1,0)", result["error"])
        self.assertIn("All 8 slots are in use", result["error"])
        self.assertNotIn("slots=8", str(result))
        self.assertIn("scratch/atlas.png", result["nextStep"])
        result = self.script(code + 'fit(pic,banks).header("map",approximate="False")')
        self.assertIn("approximate=True only after", result["error"])
        result = self.script(code + "pic[5][15]=32\nfit(pic,banks)")
        self.assertIn("Cell (1,0) needs inks 0–31. Pixel (15,5) has 32", result["error"])
        result = self.script(code + "from art.gbtiles import tiles\ntiles(pic)")
        self.assertIn("Pixel (0, 0) needs an index 0–3. Got 4", result["error"])

    def test_sprite_kit_extends_existing_letters_and_checks_both_budgets(self):
        for query in ("GBDK sprites", "bare sprites", "palette conflicts", "kit:art"):
            result = self.call("search", query=query, limit=1)
            self.assertEqual(list(result["matches"]), ["kit:art"])
        missing = ["art/gbactors.py", "art/gbpaint.py", "art/gbpalette.py"]
        self.assertEqual(self.call("validate", names=["kit:art"])["files"], missing)
        self.assertEqual(self.call("add", names=["kit:art"])["changed"], missing)
        self.assertEqual(self.call("add", names=["kit:art"])["changed"], [])
        result = self.script(
            PATTERN
            + """
from art.gbactors import poses
def cells(count):
    sheet = unique(count)
    for n in range(count):
        x, y = (n % 32) * 8, (n // 32) * 8
        yield [row[x:x+8] for row in sheet[y:y+8]]

art = poses(cells(255))
assert art.counts == (128,127)
assert art.frames[128] == ((0,0,0,8),)
assert art.slots == 1
full = list(cells(256))
assert poses([full[0], blank(8,8)]).frames[1] == ()
assert poses([[a + b for a,b in zip(full[0],full[1])],*full[2:]]).counts == (128,128)
paired = [cell + blank(8,8) for cell in full[:129]]
sheet = poses(paired[:128] + [paired[64][::-1]], tall=True)
assert sheet.counts == (128,128)
assert sheet.frames[63] == ((0,0,126,0),)
assert sheet.frames[64] == ((0,0,0,8),)
assert sheet.frames[127] == ((0,0,126,8),)
assert sheet.frames[-1] == ((0,0,0,0x48),)
assert poses([paired[0] + paired[1]], tall=True).frames[0][1] == (0,16,2,0)
for images, message in [
    (paired, "256 unique"),
    ([blank(8,8)], "8×16"),
    ([blank(88,16,2)], "10 objects"),
    ([blank(64,96,3)], "40 total"),
]:
    try:
        poses(images, tall=True)
    except ValueError as error:
        assert message in str(error), error
    else:
        raise AssertionError(message)
for images, message in [
    ([blank(88,8,1)], "10 objects"),
    ([blank(64,48,2)], "40 total"),
    ([blank(8,8)], "visible object"),
    (list(cells(256)), "255 poses"),
    ([[a + b + c for a,b,c in zip(*list(cells(3)))],*list(cells(257))[3:]], "256 unique"),
]:
    try:
        poses(images)
    except ValueError as error:
        assert message in str(error), error
    else:
        raise AssertionError(message)
"""
        )
        self.assertTrue(result.get("ok"), result)

    def test_spare_palettes_preserve_exact_rgb555_and_refuse_impossible_cells(self):
        self.call("add", names=["kit:art"])
        result = self.script("""
from art.gbart import blank, grid
from art.gbpalette import fit
from art.gbexport import c_array
from art.gbtiles import tiles
colors = [(i*24,0,0) for i in range(8)]
banks = [colors[:4],colors[4:]]
pic = [[1,5]*4+[2,6]*4+[0,1]*4 for _ in range(8)]
assert fit(pic,banks).conflicts
paint = fit(pic,banks,slots=3)
assert not paint.conflicts
assert len(paint.colors) == 12
assert paint.atlas.attributes[2] & 7 == 0
assert paint.colors[:8] == tuple((r>>3,0,0) for r,_,_ in colors)
assert all(paint.colors[v] == paint.colors[pic[y][x]] for y,row in enumerate(paint.pixels) for x,v in enumerate(row))
assert "set_bkg_palette(0, 3" in paint.header("dusk")
assert paint == fit(pic,banks,slots=3)
pic[0][:5] = range(5)
assert (0,0) in fit(pic,banks,slots=8).conflicts
assert grid(".1\\n2",pad=0) == [[0,1],[2,0]]
assert c_array("art",[b"ab",b"cd"]) == c_array("art",b"abcd")
for op in (lambda: fit(pic,banks,slots=1),lambda: fit(pic,banks,slots=9),lambda: fit(blank(8,8,8),banks,slots=8),
           lambda: c_array("empty",[b""]),lambda: tiles([[0]*8]*7+[[0]*6]),lambda: grid([".", ".."])):
    try:
        op()
    except ValueError:
        continue
    raise AssertionError(op)
""")
        self.assertTrue(result.get("ok"), result)

    def test_spare_palettes_reconsider_earlier_merges_before_reporting_conflicts(self):
        self.call("add", names=["kit:art"])
        result = self.script("""
from itertools import permutations
from art.gbpalette import fit

colors = [(i*8,0,0) for i in range(8)]
banks = [colors[:4], colors[4:]]
def picture(cells):
    return [[cell[i % len(cell)] for cell in cells for i in range(8)] for _ in range(8)]

# The first two pairs fit together but must split to leave room for subsequent cells.
mixed = [(0,4), (0,5), (4,1,6), (5,2,7)]
pairs = [(0,4), (1,5), (1,6), (1,7), (2,4)]
for cells in (mixed, pairs):
    for order in permutations(cells):
        pic = picture(order)
        paint = fit(pic, banks, slots=4)
        assert not paint.conflicts, order
        assert len(paint.colors) == 16
        assert all(paint.colors[ink] == (pic[y][x],0,0)
                   for y,row in enumerate(paint.pixels) for x,ink in enumerate(row))

# Keep the first arrangement when it already works, even if larger sets could go first.
stable = fit(picture([(0,4), (1,5,6,7)]), banks, slots=4)
assert [rgb[0] for rgb in stable.colors[8:]] == [0,4,0,0,1,5,6,7]
assert list(stable.atlas.attributes) == [2,3]

# With too few slots, preserve the original best effort and keep export opt-in.
lossy = fit(picture(pairs), banks, slots=3)
assert [rgb[0] for rgb in lossy.colors[8:]] == [0,1,4,5]
assert sorted(lossy.conflicts) == [(2,0), (3,0), (4,0)]
try:
    lossy.header("map")
except ValueError as exc:
    assert "3 palette conflicts" in str(exc)
else:
    raise AssertionError("lossy export without approval")
""")
        self.assertTrue(result.get("ok"), result)

    def test_palette_retry_preserves_lossy_previews_when_exact_export_is_impossible(self):
        self.call("add", names=["kit:art"])
        result = self.script("""
from art.gbatlas import TileBudgetError
from art.gbpalette import fit

def scene(cells, first=0):
    colors = [(i*8,0,0) for i in range(8)]
    pic = [[cell[i % len(cell)] for cell in cells for i in range(8)] for _ in range(8)]
    return fit(pic, [colors[:4], colors[4:]], slots=4, first=first)

# Rearranging slots to solve cell 3 would worsen the five-color cell from 8 to 24 changed pixels.
overfull = scene([(0,4), (0,5), (4,1,6), (5,2,7), (0,1,2,3,5)])
assert overfull.conflicts == {(3,0):64, (4,0):8}
assert overfull.overfull == ((4,0),)
assert [overfull.colors[i][0] for i in overfull.pixels[0][-8:]] == [0,1,2,3,3,0,1,2]

# The exact arrangement costs five distinct tiles. The original preview needs only four.
cells = [(0,4), (1,5), (1,6), (1,7), (2,4), (1,3)]
exact = scene(cells, first=253)
assert not exact.conflicts and exact.atlas.counts == (3,2)
limited = scene(cells, first=254)
assert limited.atlas.counts == (2,2) and limited.conflicts == {(4,0):32}
for paint in (overfull, limited):
    try:
        paint.header("map")
    except ValueError as exc:
        assert "palette conflicts" in str(exc)
    else:
        raise AssertionError("lossy export without approval")
    assert "draw_map" in paint.header("map", approximate=True)
try:
    scene(cells, first=255)
except TileBudgetError as exc:
    assert "4 distinct tiles after flips, 2 available" in str(exc)
else:
    raise AssertionError("tile limit ignored")
""")
        self.assertTrue(result.get("ok"), result)

    def test_malformed_export_options_cannot_silently_change_colors_or_tile_layout(self):
        self.call("add", names=["kit:art"])
        result = self.script("""
from art.gbart import blank
from art.gbexport import png
from art.gbpaint import background
from art.gbtiles import tilemap, tiles
from pathlib import Path

pic = blank(16,16)
path = Path("art/preview.png")
png(path, pic, [(12,34,56)])
original = path.read_bytes()
palettes = [[(0,0,0)]*4, [(255,0,0)]*4]
assert background(pic, palettes, [1]*4)[2] == bytes([1]*4)
for operation, message in [
    (lambda: background(pic, palettes, 4), "sequence of palette slots"),
    (lambda: png(path, pic, [3]), "RGB"),
    (lambda: png(path, pic, [(1,2,256)]), "RGB"),
    (lambda: png(path, pic, [(1,2,3)], scale=True), "scale"),
    (lambda: tiles(pic, tall="False"), "tall"),
    (lambda: tilemap(pic, first=True), "First"),
]:
    try:
        operation()
    except ValueError as exc:
        assert message in str(exc), exc
    else:
        raise AssertionError(message)
assert path.read_bytes() == original
""")
        self.assertTrue(result.get("ok"), result)
