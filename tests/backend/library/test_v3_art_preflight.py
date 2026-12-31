"""Check the editable art kit against combined maps, overlays and cover art."""

import json
import sys
from pathlib import Path

from backend.library.gateway import project_script

from .plugin_fixture import ComponentCase
from .test_v3_atlas import PATTERN


class ArtPreflight(ComponentCase):
    def setUp(self):
        super().setUp()
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.call("add", names=["kit:art"])

    def run_script(self, code, changed=()):
        (self.one / "art/check.py").write_text(code)
        result = json.loads(project_script.handle({"script": "art/check.py"}, session_id="one"))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result.get("ok"), result)
        self.assertCountEqual(result["changed"], changed)

    def test_share_tiles_across_art_and_dynamic_labels_with_stable_bank_and_flip_bits(self):
        self.run_script(
            PATTERN
            + """
from art.gbatlas import pack_many, TileBudgetError

scene = unique(256)
for count in [261, 262, 276, 308]:
    extra = unique(count)[64:]
    base, hud, mirrored = pack_many([scene, extra, extra[::-1]], palette=3)
    assert base.banks is hud.banks is mirrored.banks
    assert base.counts == (256, count - 256)
    assert base.ids == bytes(range(256)) and base.attributes == bytes([3]*256)
    assert hud.ids[:count-256] == bytes(range(count-256))
    assert hud.attributes[:count-256] == bytes([11]*(count-256))
    assert mirrored.region(0, mirrored.height-1, 1, 1) == (bytes([0]), bytes([75]))
    assert base.banks == pack(unique(count)).banks
    assert "set_bkg_data" in base.header("scene")
    assert "set_bkg_data" not in hud.header("hud", load_tiles=False)
    assert "set_bkg_tiles" in hud.header("hud", load_tiles=False)

try:
    pack_many([scene, scene, unique(257)[64:]], first=128)
except TileBudgetError as error:
    assert "image 2" in str(error) and "(0,0)" in str(error), error
else:
    raise AssertionError("overfull shared banks")
try:
    base.header("scene", load_tiles=0)
except ValueError as exc:
    assert "load_tiles" in str(exc)
else:
    raise AssertionError("implicit tile omission")
"""
        )

    def test_overflow_finds_the_first_distinct_cell_after_repeats_and_reports_full_cost(self):
        self.run_script(
            PATTERN
            + """
from art.gbpalette import preflight
from art.gbtiles import tilemap
from json import dumps

pic = unique(7)
pic = [row[:32] + row[:16] + row[32:240] for row in pic]
check = preflight(pic, first=254)
assert not check["ok"] and check["capacity_per_bank"] == 2
assert check["tiles"] == 7 and check["overflow"] == 3 and check["cell"] == (6,0), check
assert "first=252" in check["error"]
dumps(check)
try:
    tilemap(pic, first=252)
except ValueError as exc:
    assert "(6,0)" in str(exc) and "4 available" in str(exc), exc
else:
    raise AssertionError("overfull single bank")
"""
        )

    def test_empty_sketch_rows_keep_position_when_explicitly_padded(self):
        self.run_script("""
from art.gbart import grid
from art.gbfont import HUD, glyphs, text
from art.gbatlas import label
from art.gbpalette import preflight

pic = grid(["", "", "..1"], size=(8,8), pad=0)
assert pic[2][2] == 1 and sum(map(sum, pic)) == 1
assert grid(["", "12", ""], pad=3) == [[3,3], [1,2], [3,3]]
assert grid(map(iter, ["", "12", "3"]), pad=0) == [[0,0], [1,2], [3,0]]
assert grid([""], pad=2, size=(2,1)) == [[2,2]]
assert HUD["+"] == [0,4,4,31,4,4,0] and label("+")[3] == [0,3,3,3,3,3,0,0]
assert preflight(pic, messages=["A+B","2+3"])["ok"]
bad = preflight(pic, messages=["A+a", "aZ?", "Z"], font=glyphs({"A":[1], "+":[1]}))
assert not bad["ok"] and bad["missing"] == "aZ?", bad
assert "mapping" in preflight(pic, messages="A", font=3)["error"]
assert "strings" in preflight(pic, messages=["A", 1])["error"]
for op, detail in [
    (lambda: grid(["", "1"]), "empty"),
    (lambda: grid([None], pad=0, size=(1,1)), "Row 0"),
    (lambda: grid(["",""], pad=0), "width"),
    (lambda: grid(["", ".."], pad=0, size=(1,2)), "expected 1"),
    (lambda: text(glyphs(), "A+#x#"), "Missing glyphs '#x'"),
]:
    try:
        op()
    except ValueError as exc:
        assert detail in str(exc), exc
    else:
        raise AssertionError(detail)
""")

    def test_cover_and_header_share_validated_colors_and_palette_diagnostics(self):
        self.run_script(
            """
from art.gbpalette import fit, preflight
from art.gbexport import png
from art.gbtiles import palette, rgb8
from art.gbart import blank
from pathlib import Path

colors = ["#000000", [32, 0, 0], (64,0,0), "#FFFFFF"]
assert rgb8("#0b1cFE") == (11,28,254)
assert palette(colors) == bytes.fromhex("0000 0400 0800 ff7f")
banks = [colors, ["#000000", "#00ff00", "#0000ff", "#ffffff"]]
pic = blank(16, 8, 1)
pic[2][11] = 5
check = preflight(pic, banks)
assert not check["ok"] and check["palette_usage"] == (2,0)
assert check["cell"] == (1,0) and check["inks"] == [1,5], check
assert check["pixel"] == (11,2)
try:
    fit(pic, banks).header("title")
except ValueError as exc:
    assert "pixel (11,2)" in str(exc) and "Cell inks (1, 5)" in str(exc), exc
else:
    raise AssertionError("unapproved color changes")
exact = preflight(pic, banks, slots=3)
assert exact["ok"] and exact["palette_usage"] == (1,0,1)
paint = fit(pic, banks, slots=3)
assert paint.rgb[1] == (33,0,0)
png("art/cover.png", paint.pixels, paint.rgb)
paint.preview("scratch/proof.png")
assert Path("art/cover.png").read_bytes() == Path("scratch/proof.png").read_bytes()
assert "set_bkg_palette(0, 3" in paint.header("title")
for bad in ["#fff", "#0000gg", "#ffffffff", [1,2,999], 0x7fff, {1,2,3}]:
    result = preflight(pic, [colors, [bad]*4])
    assert not result["ok"] and "Palette 1" in result["error"] and "Color 0" in result["error"], result
pic[1][12] = "."
error = preflight(pic, banks, messages="A+a")
assert not error["ok"] and "grid" in error["error"] and "Pixel (12,1)" in error["error"], error
assert error["missing"] == "a" and pic[1][12] == "."
""",
            ["art/cover.png", "scratch/proof.png"],
        )
