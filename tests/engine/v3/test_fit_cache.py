from .fixture import PortableGame

PICTURE = """
from pathlib import Path
from PIL import Image
from hermretro.graphics import quantize

im = Image.new("RGB", (160, 144))
im.putdata([((i % 8) * 31, (i // 160 % 8) * 30, 44) for i in range(160 * 144)])
g = Game()
"""
RECIPE = (
    PICTURE
    + """
def forbid(*args):
    raise AssertionError("Fitting colors again")
if Path("warm").exists():
    quantize.solve = forbid
g.background("city", im, dither=True, proof="proof.png")
g.illustration("poster", im, protect="ff0000", proof="bands.png")
g.build()
"""
)


class FitCache(PortableGame):
    def setUp(self):
        super().setUp()
        self.folder = self.game / "scratch/v3-fits"
        self.fit = self.folder / "00.fit"

    def test_warm_reports_previews_and_outputs_match_a_clean_run(self):
        info = self.convert(RECIPE)
        self.assertTrue(self.fit.is_file())
        self.assertFalse(any(name.startswith("scratch/") for name in info["inputs"]))
        before = [(self.game / name).read_bytes() for name in ("proof.png", "bands.png")]
        (self.game / "warm").touch()
        self.assertEqual(info, self.convert())
        self.assertEqual(before, [(self.game / name).read_bytes() for name in ("proof.png", "bands.png")])

    def test_damage_and_oversized_entries_recover_without_changing_art(self):
        info = self.convert(RECIPE)
        expected = self.fit.read_bytes()
        for corrupt in (b"", expected[:52], expected[:-1] + bytes([expected[-1] ^ 1]), bytes(300000)):
            self.fit.write_bytes(corrupt)
            self.assertEqual(self.convert(), info)
            self.assertEqual(self.fit.read_bytes(), expected)

    def test_match_includes_source_pixels_options_and_converter(self):
        self.convert(RECIPE)
        before = self.fit.read_bytes()
        for change in (
            RECIPE.replace("dither=True", "dither=False"),
            RECIPE.replace(", 44)", ", 84)"),
            RECIPE.replace("dither=True", "protect='ffffff', dither=True"),
        ):
            self.convert(change)
            self.assertNotEqual(before, self.fit.read_bytes())
        for module in ("quantize.py", "indexed.py"):
            code = self.make.parent / "hermretro/graphics" / module
            code.write_text(code.read_text() + "\n# New converter\n")
            self.convert(RECIPE)
            self.assertNotEqual(before, self.fit.read_bytes())
            before = self.fit.read_bytes()

    def test_inspect_and_failed_builds_leave_scratch_alone(self):
        body = PICTURE + 'g.background("city", im)\n'
        self.convert(body + 'g.inspect(); assert not Path("scratch").exists(); Game().build()')
        self.convert(body + 'g.use("unknown"); g.build()', fails="unknown")
        self.assertFalse(self.folder.exists())

    def test_links_and_unwritable_scratch_are_optional(self):
        other = self.game / "unrelated"
        other.mkdir()
        target = other / self.fit.name
        target.write_bytes(b"unchanged")
        self.folder.parent.mkdir()
        self.folder.symlink_to(other)
        info = self.convert(RECIPE)
        self.assertEqual(list(other.iterdir()), [target])
        self.assertEqual(target.read_bytes(), b"unchanged")
        self.folder.unlink()
        self.folder.mkdir()
        self.fit.symlink_to(target)
        self.assertEqual(self.convert(), info)
        self.fit.unlink()
        self.fit.hardlink_to(target)
        self.assertEqual(self.convert(), info)
        self.assertEqual(target.read_bytes(), b"unchanged")

    def test_cache_stays_bounded_for_big_projects(self):
        self.convert(
            PICTURE
            + """
from hermretro.graphics.cache import LIMIT
for i in range(LIMIT + 8):
    quantize.convert(im.crop((0, 0, 8, 8)), cache=g.art.cache)
g.build()
assert len(list(Path("scratch/v3-fits").iterdir())) == LIMIT
"""
        )
