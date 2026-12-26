"""Exercise exactly the local art and sound modules shipped in a V2 game."""

import hashlib
import importlib.util
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

TEMPLATE = Path(__file__).resolve().parents[3] / "engine/examples/v2"
PILLOW = importlib.util.find_spec("PIL") is not None


class V2Assets(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.art = self.root / "assets/art"
        shutil.copytree(TEMPLATE, self.root, dirs_exist_ok=True)
        self.enterContext(patch.object(sys, "path", [str(self.art), *sys.path]))
        self.enterContext(patch.dict(sys.modules))
        for module in self.art.glob("*.py"):
            sys.modules.pop(module.stem, None)

    def test_exact_colours_are_kept_and_painted_tiles_are_deterministic(self):
        from palette import fit

        ink, sun = (8, 0, 40), (248, 208, 24)
        small = [[ink] * 63 + [sun], [sun] * 64]
        palettes, cells, _ = fit(small, 1)
        self.assertEqual([[palettes[p][v] for v in tile] for p, tile, _ in cells], small)
        self.assertFalse(any(changed for _, _, changed in cells))
        self.assertEqual(fit([list(map(list, tile)) for tile in small], 1), fit(small, 1))
        picture = [[(i * 3, j * 4, (j + i) & 255) for j in range(64)] for i in range(48)]
        fitted = fit(picture, 7)
        self.assertEqual(fit(picture, 7), fitted)
        self.assertLessEqual(len(fitted[0]), 7)
        self.assertTrue(all(1 <= len(p) <= 4 for p in fitted[0]))
        self.assertTrue(all(max(tile) < len(fitted[0][p]) for p, tile, _ in fitted[1]))

    @unittest.skipUnless(PILLOW, "Pillow unavailable")
    def test_tile_previews_share_only_identical_bank_palette_and_orientation(self):
        from kit import encode, shown

        # Asymmetric corners make the four reflections distinguishable.
        tile = tuple([1] + [0] * 6 + [2] + [0] * 48 + [3] + [0] * 7)
        other = tuple(3 - v for v in tile)
        row = [128, 1] + [0, 0] * 6 + [128, 128]
        self.assertEqual(encode(list(tile)), row)
        self.assertEqual(encode(tile + other), row + [v ^ 255 for v in row])
        colors = [(n * 64, 0, 0) for n in range(4)]
        blues = [(0, 0, n * 64) for n in range(4)]
        scene = {
            "w": 3,
            "h": 1,
            "map": [0, 1, 0],
            "blocks": [([0] * 4 + [0, 32, 64, 96],), ([0] * 4 + [1, 8, 128, 105],)],
            "tiles": [tile] * 160 + [other],
            "pals": [colors, blues],
        }
        preview = shown(scene)
        corners = [preview.getpixel((x, y)) for x in range(0, 48, 8) for y in (0, 8)]
        first = [colors[n] for n in (1, 3, 2, 0)]
        self.assertEqual(corners, first + [blues[1], colors[1], colors[2], blues[3]] + first)
        scene["pals"][0] = blues
        self.assertEqual(shown(scene).getpixel((0, 0)), blues[1])

    def test_merges_always_fit_and_flat_foreground_preserves_transparency(self):
        from palette import merge, see_through

        tiles = [tuple((i >> (j % 6)) & 1 for j in range(64)) for i in range(64)]
        kept, mapping = merge(tiles, 32)
        self.assertEqual(len(kept), 32)
        self.assertEqual(len(mapping), 64)
        self.assertEqual(set(mapping), set(range(32)))
        with self.assertRaises(ValueError):
            merge(tiles, 31)
        palettes = [[(0, 0, 0)]]
        cells = [(0, (0,) * 64, False)]
        see_through(palettes, cells, {0: [True] * 16 + [False] * 48})
        self.assertEqual(cells[0][1], (1,) * 16 + (0,) * 48)
        self.assertEqual(palettes[0][0], palettes[0][1])

    @unittest.skipUnless(PILLOW, "Pillow unavailable")
    def test_rebake_is_repeatable_and_preserves_hand_edits(self):
        baked = self.root / "src/baked"
        index = baked / "index.json"

        def convert():
            return subprocess.run(
                [sys.executable, "-B", "assets/art/make.py"], cwd=self.root, capture_output=True, text=True, timeout=30
            )

        reference = json.loads(index.read_text())
        for _ in range(2):
            result = convert()
            self.assertEqual(result.returncode, 0, result.stderr)
            generated = json.loads(index.read_text())
            self.assertEqual(generated["inputs"], reference["inputs"])
            self.assertEqual(generated["outputs"], reference["outputs"])
            self.assertEqual(generated["spritePoses"], reference["spritePoses"])
            self.assertEqual(set(generated["spritePoses"].values()), {"ship_fly", "star_glow"})
            self.assertTrue(all(len(bytes.fromhex(key)) == 32 for key in generated["spritePoses"]))
            preview = (self.root / "assets/preview.png").read_bytes()
            self.assertEqual(generated["preview"], hashlib.sha256(preview).hexdigest())
        make = self.art / "make.py"
        make.write_text(make.read_text().replace("write()", 'sprite("twin", fly=skiff(10))\nwrite()'))
        self.assertEqual(convert().returncode, 0)
        labels = json.loads(index.read_text())["spritePoses"]
        self.assertTrue(set(labels) < set(reference["spritePoses"]))
        self.assertNotIn("twin_fly", labels.values())
        hand = baked / "art.c"
        hand.write_text("mine")
        self.assertNotEqual(convert().returncode, 0)
        self.assertEqual(hand.read_text(), "mine")

    @unittest.skipUnless(PILLOW, "Pillow unavailable")
    def test_big_animated_sprite_uses_shared_colours_and_skips_empty_pieces(self):
        from PIL import Image
        import kit
        from sprites import pieces

        hero = Image.new("RGBA", (40, 40))
        hero.putdata([(i % 256, 240 - i % 240, 80, 255) for i in range(1600)])
        blank = Image.new("RGBA", hero.size)
        kit.sprite("aerial", turns=[hero, hero.copy(), blank])
        _, poses, layers = kit.sprites[0]
        a, b, c = poses["turns"]
        self.assertEqual(len(layers), 2)
        self.assertEqual(a.tobytes(), b.tobytes())
        self.assertLessEqual(len(a.getcolors()), 6)
        self.assertLessEqual(len(list(pieces(a, layers))), 30)
        self.assertFalse(list(pieces(c, layers)))
        kit.sprite_flat("squad", turns=[hero, hero.copy(), blank])
        _, flat, single = kit.sprites[-1]
        self.assertEqual(len(single), 1)
        one, two, empty = flat["turns"]
        self.assertEqual(one.tobytes(), two.tobytes())
        self.assertLessEqual(len(one.getcolors()), 3)
        self.assertEqual(len(list(pieces(one, single))), 15)
        self.assertFalse(list(pieces(empty, single)))
        with self.assertRaises(ValueError):
            kit.sprite("oversize", run=Image.new("RGBA", (41, 1)))

    @unittest.skipUnless(PILLOW, "Pillow unavailable")
    def test_map_blocks_front_and_under_are_the_tiles_in_the_preview(self):
        from PIL import Image
        import kit

        kit.reserve(tiles=4, palettes=1)
        base = Image.new("RGB", (32, 16), (24, 48, 64))
        overlay = Image.new("RGBA", (16, 16))
        overlay.putpixel((3, 6), (248, 240, 128, 255))
        kit.scene("hill", base, ["TX"], kinds={"T": "SOLID GATE"}, spots="X", things={"T": overlay}, front="T")
        room = kit.scenes[0]
        first = room["blocks"][room["map"][0]]
        self.assertEqual((first[1], room["spots"]), (5, [("X", 1, 0)]))
        self.assertEqual(first[2], room["map"][1])
        self.assertTrue(first[0][4] & 128)
        view = kit.shown(room)
        self.assertEqual(view.getpixel((3, 6)), (248, 240, 128))
        self.assertEqual(view.getpixel((19, 6)), (24, 48, 64))
        for bad in [Image.new("RGB", (15, 16)), Image.new("RGB", (128 * 16, 30 * 16))]:
            with self.assertRaises(ValueError):
                kit.scene("bad", bad)
        with self.assertRaises(ValueError):
            kit.scene("bad", base, ["T"])

    def test_wave_pulse_and_noise_streams_share_a_repeated_bar_and_fit_one_bank(self):
        from song import compile_book
        from streams import Output
        from instruments import SongError

        score = "\n".join(
            [
                "song probe bpm 100 bar 4",
                "[A]",
                "p1 lead: c4:4",
                "p2: echo 1 4",
                "w sub: c3:4",
                "n: k...",
                "play: A | A*3",
                "sfx tick !4 = 7>1 4 v10-1",
                "sfx lighter = tick v-2",
            ]
        )
        files, report, _ = compile_book(score, "music")
        self.assertIn("song_probe", files["music.h"])
        self.assertIn("sfx_lighter", files["music.h"])
        self.assertIn("_probe_w_loop:", files["music_probe.c"])
        self.assertIn(".db 0xE0", files["music_probe.c"])
        self.assertIn(".db 0xA0", files["music_probe.c"])
        self.assertEqual(len(report), 2)
        stream = Output("_oversize")
        stream.stream("_test", [(1,) * 16384])
        with self.assertRaisesRegex(SongError, "one bank"):
            stream.text()

    def test_bad_scores_fail_before_emitting_broken_streams(self):
        from instruments import SongError
        from song import compile_book

        for bad in (
            "sfx nope = 8 0",
            "sfx bad-name = c4 1",
            "song blank\n[A]\nplay: A",
            "song empty\n[A]\nn: k.......\nplay: A |",
            "song bad bpm 0",
            "sfx bad = c4 3 v16",
            "song bad\n[A]\np1: echo p1\nplay: A",
            "song bad\n[A]\nn: (k)x100000000\nplay: A",
            "song bad\n[A]\nn: k.......\nplay: A*99999999",
            "inst wrong = pulse 12*999999",
        ):
            with self.subTest(bad), self.assertRaises(SongError):
                compile_book(bad, "music")
