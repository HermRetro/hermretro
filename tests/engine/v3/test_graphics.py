from .fixture import PortableGame


class Graphics(PortableGame):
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

    def test_picture_constraints_fail_during_conversion(self):
        image = "from PIL import Image\nim=Image.new('RGB',(16,8))\n"
        for code, error in [
            ("Game().background('room',im,markers=['@'])", "one marker"),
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
        self.convert('g=Game();g.printer.image("x",["0"*160]*8)', fails="multiple of 16")
        self.convert('Game(target="compatible").use("infrared").build()', fails="does not support compatible")
