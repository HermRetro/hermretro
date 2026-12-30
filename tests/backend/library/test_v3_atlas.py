"""Run the published art kit through the same project boundary as a V3 agent."""

import json
import sys
from pathlib import Path

from backend.library.gateway import project_script
from backend.system import paths

from .plugin_fixture import ComponentCase

GUIDE = paths.PLUGIN_ROOT / "skills/engine-v3/references/bare.md"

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
