from .fixture import PortableGame


class Graphics(PortableGame):
    def test_palette_preflight_counts_unique_and_independent_colors_without_allocating(self):
        self.convert("""g=Game()
g.palette("sea","003355")
g.palette("flash","003355",independent=True)
g.sprite("fish","123","sea")
check=g.art.palette_budget
assert check(["sea","003355","flash"],sprite=True)=={
    "used":1,"required":2,"free":6,"first_overflow":None}
assert check(["default","sea"])["required"]==2
many=[f"{i:02x}00dd" for i in range(9)]
assert check(many,sprite=True)=={"used":1,"required":10,"free":0,"first_overflow":7}
assert len(g.art.obj)==len(g.art.bg)==1
g.build()""")

    def test_unnamed_sprite_palettes_offer_a_concrete_choice_without_recoloring(self):
        self.convert(
            """g=Game()
for i in range(8):
    g.sprite("gem"+str(i),"123",f"000000 {i*32:02x}0000 0000aa aaaaaa")
g.sprite("spark","12","ffffff 410000 0000aa aaaaaa")
""",
            fails='slot 2, try "000000 400000 0000aa aaaaaa"',
        )

    def test_monochrome_mappings_validate_and_charge_only_the_optional_queue(self):
        for row in ['"013"', '"4142"', '"00000"', '"dark"', "None", "123"]:
            self.convert(f'g=Game(target="dmg");g.shades({row})', fails="four monochrome shades")
        self.convert('g=Game();g.shades()', fails="dmg")
        bare = self.convert('g=Game(target="dmg");g.use("palettes");g.build()')
        custom = self.convert('g=Game(target="compatible");g.use("palettes");g.shades("3210","0013","0023");g.build()')
        self.assertEqual(custom["profile"]["estimates"]["wram"] - bare["profile"]["estimates"]["wram"], 2)
        header = (self.index.parent / "game_runtime.h").read_text()
        self.assertIn("#define HR_DMG_BG 27u", header)
        self.assertIn("#define HR_DMG_OBJ0 208u", header)
        self.assertIn("#define HR_DMG_OBJ1 224u", header)

    def test_coloring_reserves_a_slot_only_for_deliberately_independent_palettes(self):
        self.convert("""g=Game()
sea="000000 114488 77bbff ffffff"
g.palette("sea",sea)
g.palette("pond",sea)
g.palette("ink",sea,independent=True)
g.tile("lake",["1"*8]*8,"sea")
g.tile("pool",["1"*8]*8,"pond")
g.tile("writing",["1"*8]*8,"ink")
assert len(g.art.bg)==3
assert g.recolor("sea")==g.recolor("pond")
assert g.recolor("sea")!=g.recolor("ink")
assert len(g.art.changes.indices)==1
g.build()""")

    def test_recoloring_rejects_missing_names_and_redefinitions(self):
        for line, reason in [
            ('g.recolor("missing")', "Define missing"),
            ('g.palette("ink","ff0000")', "g.recolor"),
            ('g.recolor("ink",sprite=1)', "sprite=True"),
        ]:
            with self.subTest(line=line):
                self.convert(f'g=Game()\ng.palette("ink","aaaaff",independent=True)\n{line}\ng.build()', fails=reason)

    def test_tile_swap_checks_all_four_source_patterns_and_the_sequence_cursor(self):
        prefix = """g=Game(frame=0)
g.data("tree",bytes(16*8))
g.data("partial",bytes(17))
"""
        for args, reason in [
            ('"missing",0,0', "Define missing with g.data"),
            ('"partial",0,0', "whole 16-byte"),
            ('"tree",0,0,3,size=16,columns=4', "crosses the edge"),
            ('"tree",0,0,4,size=16,columns=4', "Frame range exceeds"),
            ('"tree",0,0,1,size=16,columns=4,frames=2,cursor="frame"', "crosses the edge"),
            ('"tree",0,0,frames=2', "Give cursor"),
            ('"tree",0,0,cursor="phase"', "Declare the tile cursor"),
        ]:
            with self.subTest(args=args):
                self.convert(prefix + f"g.replace_tile({args})\ng.build()", fails=reason)

    def test_palette_limit_names_the_consumer_and_offers_an_existing_palette(self):
        prefix = """g=Game()
for i in range(7):
    g.tile("stone"+str(i),["12312312"]*8,f"{(i+1)*24:02x}0000 223344 445566 ffddaa")
g.hud("HARBOR")
"""
        self.convert(
            prefix + 'g.ui.style(palette="ff0000 111111 222222 333333")\ng.build()',
            fails='palettes at HUD. The HUD shares the background bank. Try g.ui.style(palette="default")',
        )
        self.convert(
            prefix + 'g.tile("gate", ["1"*8]*8, "ff0000")\ng.build()',
            fails="palettes at tile gate. Reuse a palette such as default",
        )
        profile = self.convert(prefix + 'g.ui.style(palette="default")\ng.build()')["profile"]
        self.assertEqual(profile["estimates"]["palettes"], 8)

    def test_sprite_palette_errors_identify_the_new_pose(self):
        self.convert(
            """g=Game()
for i in range(9):
    name="sky"+str(i)
    g.palette(name,f"{(i+1)*23:02x}0000 223344 445566 ffddaa")
    g.sprite("kite"+str(i),"123",name)
g.build()""",
            fails="More than eight sprite palettes at sprite kite8. Reuse a palette such as sky0",
        )

    def test_picture_fit_keeps_protected_colors_and_reports_lost_detail(self):
        info = self.convert("""from PIL import Image
from hermretro.graphics.quantize import convert
im=Image.new("RGB",(16,8))
for y in range(8):
    for x in range(16):
        im.putpixel((x,y),((x%2)*120,(x%3)*56,y*32))
im.putpixel((5,0),(255,0,0))
protected="ff0000 00ff00 0000ff ffffff"
g=Game()
result=convert(im,slots=1,protect=protected,dither=True)
assert result.preview.getpixel((5,0))==(255,0,0)
assert len(set(result.palettes[0]))==4
assert result.preview.tobytes()==convert(im,slots=1,protect=protected,dither=True).preview.tobytes()
room=g.background("roof",im,markers=["@#"],materials={"#":"solid"},slots=1,protect=protected,proof="compare.png")
assert not room.reachable("@","#")
with Image.open("compare.png") as proof:
    assert proof.size==(32,8) and proof.crop((0,0,16,8)).tobytes()==im.tobytes()
poses=g.art.sheet("tiles",im)
assert poses==["tiles_0","tiles_1"]
g.build()""")
        report = info["profile"]["artwork"]["roof"]
        self.assertGreater(report["lostEdges"], 0)
        self.assertIn("edges collapsed", info["profile"]["warnings"][0])
        self.assertEqual(info, self.convert())

    def test_indexed_art_reassigns_palette_slots_to_protect_thin_edges(self):
        info = self.convert("""from PIL import Image
from hermretro.graphics.quantize import convert, rgb
colors = ("111b37", "816a94", "d67e87", "f5af74", "ffe8aa", "3e7876")
art = Image.new("RGB", (32, 8))
for tile, stripe in enumerate(((5,4,1), (3,5), (2,4), (3,0))):
    for x in range(8):
        pos=8*tile+x
        art.paste("#"+colors[stripe[x % len(stripe)]], (pos,0,pos+1,8))
converted=convert(art,slots=2)
assert converted.lost == 0
preview=converted.preview
for x in range(32):
    assert preview.getpixel((x,0)) == rgb(art.getpixel((x,0)))
pinned=convert(art,slots=2,protect="111b37")
assert all(rgb((17,27,55)) in bank for bank in pinned.palettes)
g=Game()
g.background("stripes",art,slots=2)
g.build()""")
        self.assertEqual(info["profile"]["artwork"]["stripes"]["lostEdges"], 0)
        self.assertEqual(info, self.convert())

    def test_large_or_high_color_images_keep_the_bounded_clustering_path(self):
        self.convert("""from PIL import Image
from hermretro.graphics import indexed, quantize
def expensive(tile):
    raise AssertionError("palette search should not run for this input")
indexed.contours=expensive
colors=[(i*8, i*8, 0) for i in range(24)]
for size, n in [(8,24), (256,15)]:
    art=Image.new("RGB",(size,size))
    art.putdata([colors[i%n] for i in range(size*size)])
    assert quantize.convert(art,slots=2).image.size==(size,size)
Game().build()""")

    def test_distinct_edges_survive_a_palette_change_across_either_tile_boundary(self):
        self.convert("""from PIL import Image
from hermretro.graphics.quantize import convert
ink=["111b37","816a94","d67e87","f5af74","ffe8aa","3e7876","353962"]
image=Image.new("RGB",(24,8))
for i, stripe in enumerate(((2,4,3),(1,5,6,0),(6,3,5))):
    for x in range(8):
        image.paste("#"+ink[stripe[x%len(stripe)]],(i*8+x,0,i*8+x+1,8))
for source in (image, image.transpose(Image.Transpose.TRANSPOSE)):
    fit = convert(source, slots=2)
    assert fit.lost == 0 and fit.error <= 152
Game().build()""")

    def test_picture_overlay_spends_no_tile_slots_on_covered_cells(self):
        info = self.convert("""from PIL import Image
g=Game()
image=Image.new("RGB",(24,8),"#555555")
image.putpixel((9,0),(255,255,255))
image.putpixel((18,1),(255,255,255))
room=g.background("garden",image,markers=["@~e"],terrain="~e",slots=1)
g.terrain("~",["11111111"]*8,"water")
g.terrain("e",["00000000"]*8)
assert room.rows[0][1:]=="~e"
g.player(at="@")
g.build()""")
        report = info["profile"]["artwork"]["garden"]
        self.assertEqual(report["terrainCells"], 2)
        self.assertLessEqual(report["newTiles"], 1)

    def test_picture_constraints_fail_during_conversion(self):
        image = "from PIL import Image\nim=Image.new('RGB',(16,8))\n"
        for code, error in [
            ("Game().background('room',im,markers=['@'])", "one marker"),
            ("Game().background('bay',im,materials=['@#'])", "markers=rows, materials={'#':'solid'"),
            ("Game().background('bay',im,markers={'#':'solid'})", "pass tile rows to markers"),
            ("Game().background('bay',im,materials={'floor':'solid'})", "one map symbol"),
            ("Game().background('bay',im,materials={'#':['solid']})", "material names as text"),
            ("Game().background('yard', im, terrain='~')", "supply markers"),
            ("Game().background('yard', im, markers=['@.'], terrain='~')", "missing from the overlay"),
            ("Game().background('a', im, markers=['@~'], terrain='~',materials={'~':'water'})", "on g.terrain"),
            ("Game().background('room',im.resize((15,8)))", "8-pixel multiples"),
            ("Game().background('room',im,slots=0)", "palette groups"),
            ("Game().background('room',im,protect=[(300,0,1)])", "RGB triples"),
            ("Game().art.sheet('jog',im,width=5)", "does not divide"),
            ("Game().illustration('face',im)", "160 by 144"),
            ("Game(target='compatible').illustration('face',im)", "need target='gbc'"),
        ]:
            with self.subTest(code=code):
                self.convert(image + code, fails=error)

    def test_effects_validate_costs_targets_and_timing(self):
        for code, error in [
            ("g.lighting.fade('unknown')", "Define lights"),
            ("g.lighting.tint('light','ffffff',strength=12)", "tint strength"),
            ("g.trail()", "trail needs a player"),
            ("g.weather('rain',count=30);g.weather('snow',count=12)", "weather.sprites"),
            ("g.burst('smoke',0,0,count=10)", "slots=10"),
            ("g.burst('sparks',2,2,duration=0)", "particle duration"),
            ("g.animated_tile('boo',[['1']]*2)", "8x8 pixels"),
            ("g=Game(target='compatible');g.flash()", "does not support compatible"),
        ]:
            with self.subTest(code=code):
                self.convert("g=Game();" + code + ";g.build()", fails=error)

    def test_raster_preflights_display_memory_and_interrupt_owners(self):
        for setup, error in [
            ("g.band(0,['...'])", "repeats across"),
            ("g.band(16,['.']*2);g.band(8,['.']*2)", "overlaps another"),
            ("g.band(8,['c'])", "backdrop symbol"),
            ("g.band(8,['.']);g.use('illustration')", "both own lcd.stat"),
            ("g.band(0,['.']*18);g.hud('SCORE', row=15)", "of 32 rows"),
        ]:
            with self.subTest(setup=setup):
                self.convert(f"g=Game();{setup};g.build()", fails=error)

    def test_prints_share_data_and_contenders_cannot_own_the_same_port(self):
        basic = """g=Game()
for ticket in ("north","east"):
    g.printer.image(ticket,["0123"*40]*16)
"""
        info = self.convert(basic + "g.build()")
        self.assertEqual(info["profile"]["systems"]["printer"]["rom"], 640)
        self.convert(basic + 'g.use("link");g.build()', fails="both own serial")
        self.convert(basic + 'g.link.join();g.build()', fails="both own serial")
        for args, reason in [
            ('"sprites"', "background or overlay"),
            ('"overlay",y=15,height=4', "printer height"),
            ("height=3", "even number"),
            ("margin=16", "paper feed"),
            ("invert=1", "boolean invert"),
        ]:
            self.convert(f"g=Game();g.printer.capture({args})", fails=reason)
        self.convert('g=Game();g.printer.image("x",["0"*160]*8)', fails="multiple of 16")
        self.convert('Game(target="compatible").use("infrared").build()', fails="does not support compatible")
