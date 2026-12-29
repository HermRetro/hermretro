"""SGB palette, rectangular region and SNES border packing contracts."""

from .fixture import PortableGame


class SuperGameBoy(PortableGame):
    def test_monochrome_can_use_sgb_but_never_color_only_packages(self):
        info = self.convert("""g=Game(target="dmg")
g.sgb.detect()
g.build()""")
        self.assertEqual(info["profile"]["target"], "dmg")
        self.assertIs(info["profile"]["sgb"], True)
        for code, reason in [
            ("g.use('infrared')", "does not support dmg"),
            ("g.flash()", "does not support dmg"),
            ("g.background('tower',g.canvas(),slots=2)", "background palette groups"),
        ]:
            self.convert(f'g=Game(target="dmg");{code};g.build()', fails=reason)

    def test_controller_count_is_opt_in_and_gbvm_uses_zero_based_ids(self):
        self.convert("""g=Game()
assert g.sgb.pad(1,"pressed")=="pressed" and not g.sgb.enabled
g.build()""")
        self.assertIn("HR_JOYPADS 1", (self.index.parent / "game_input.h").read_text())
        for number, count in ((2, 2), (3, 4), (4, 4)):
            game = self.convert(f"""g=Game(target="compatible",seen=0)
g.gbvm("read","VM_INPUT_GET seen, .JOY{number - 1}")
assert g.sgb.pad({number})=="hr_pad_held[{number - 2}]"
g.build()""")
            self.assertIn(f"HR_JOYPADS {count}", (self.index.parent / "game_input.h").read_text())
            self.assertEqual(game["profile"]["systems"]["sgb"]["wram"], 7 + 5 * (count - 1))
        for call, reason in (('pad(5)', "controller"), ('pad(2,"repeated")', "released")):
            self.convert(f'g=Game(target="compatible");g.sgb.{call}', fails=reason)

    def test_index_transparency_mirrors_and_high_planes(self):
        game = self.convert("""from hermretro.graphics.sgb_border import border
g=Game(target="compatible")
a="40000000"
rows=[a+a[::-1]+"."*240]+["."*256]*223
tiles,picture=border(rows,"ff0000 00ff00 0000ff ffff00")
assert len(tiles)==64 and tiles[48:50]==bytes([128,0])
assert picture[:4]==bytes([1,16,1,80])
assert picture[0x808:0x80a]==bytes([255,3])
g.sgb.border(rows,palettes="ff0000 00ff00 0000ff ffff00")
g.build()""")
        self.assertTrue(game["profile"]["sgb"])
        self.assertIn("game_sgb.c", game["outputs"])
        self.assertEqual(game["profile"]["systems"]["sgb"]["wram"], 1)

    def test_png_autopacking_keeps_the_playfield_free_and_transparent(self):
        self.convert("""from PIL import Image, ImageDraw
from hermretro.graphics.sgb_border import border
g=Game(target="compatible")
im=Image.new("RGBA",(256,224))
draw=ImageDraw.Draw(im)
draw.rectangle((48,40,207,183),fill="#0000ff")
for i in range(30):
    draw.point((i,0),fill=(i*8,0,0,255))
im.save("assets/art/edge.png")
tiles,table=border("assets/art/edge.png",())
assert len(tiles)>32 and table[5*64+12:5*64+14]==bytes([0,16])
assert table[1]>>2==4 and table[3]>>2==5
g.sgb.border("assets/art/edge.png")
g.build()""")

    def test_invalid_inputs_fail_before_baking(self):
        for setup, problem in (
            ("g=Game();g.sgb.detect()", "compatible"),
            ('g.sgb.style("a")', "1–4"),
            ('g.sgb.style("dock","000000","ffffff")', "share their first"),
            ('g.sgb.style("dock","000000",areas=[(0,0,1,1,1)])', "SGB palette"),
            ('g.sgb.style("dock","000000",areas=[None])', "SGB area"),
            ("g.sgb.area(19,10,2,1,1)", "width"),
            ('g.sgb.border(["1"*256]*224,palettes="ff0000 ff0001")', "distinct"),
            ('g.sgb.border(["f"*256]*224,palettes="ff0000")', "Border pixel"),
            ('g.sgb.border(["0"*255]*224,palettes="ff0000")', "224 rows"),
            ('g.sgb.border(["1"*256]*224,palettes="ff0000");g.sgb.border([])', "one SGB border"),
        ):
            with self.subTest(setup=setup):
                self.convert(f'g=Game(target="compatible")\n{setup}\ng.build()', fails=problem)

    def test_optional_palette_storage_and_masked_regions(self):
        info = self.convert("""g=Game(target="compatible")
assert g.sgb.region(2,3,4,5,fill=0,border=3,outside=1)=="hr_sgb_region(2,3,4,5,7,28)"
assert g.sgb.region(8,2,3,2,border=0)=="hr_sgb_region(8,2,3,2,2,0)"
g.controls(a=g.sgb.recolor(2,"ffffff aaaaff 444499 000000"))
g.build()""")
        self.assertEqual(info["profile"]["systems"]["sgb"]["wram"], 33)
        for line, reason in [
            ("g.sgb.region(1,1,2,2)", "Choose fill"),
            ("g.sgb.region(1,1,2,2,border=4)", "SGB palette"),
            ('g.sgb.recolor(3,"ccccff","ffcccc")', "SGB palette count"),
        ]:
            self.convert(f'g=Game(target="compatible")\n{line}\ng.build()', fails=reason)

    def test_default_games_pay_no_transfer_cost(self):
        game = self.convert("g=Game()\ng.build()")
        self.assertNotIn("sgb", game["profile"])
        self.assertNotIn("game_sgb.c", game["outputs"])
        self.assertNotIn("hr_sgb", (self.game / "src/baked/art.c").read_text())
