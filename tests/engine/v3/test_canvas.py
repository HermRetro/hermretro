from .fixture import PortableGame


class Canvas(PortableGame):
    def test_clip_mirror_and_text_use_the_games_palette_indices_without_a_font_plugin(self):
        info = self.convert("""from PIL import Image
g=Game()
c=g.canvas(24,16,"110000 330000 770000 ff0000")
c.rect(-4,-4,12,12,1).line(0,7,7,0,2)
c.stamp(-1,1,"3.0 12")
assert list(c.rows[1][:3])==[1,0,1]
assert c.rows[0][7]==2 and c.rows[7][0]==2
c.stamp(16,8,["30","2"],flip_x=True,flip_y=True)
assert list(c.rows[8][16:18])==[0,2] and list(c.rows[9][16:18])==[0,3]
g.ui.glyph("!",[31]*7)
c.text(14,0,"!",3,spacing=0,align="right",shadow=1)
assert list(c.rows[0][8:15])==[0,3,3,3,3,3,0]
assert list(c.rows[7][10:15])==[1]*5
c.palette("000000 003300 007700 00ff00",x=8,width=8)
g.background("roof",c,proof="proof.png")
with Image.open("proof.png") as proof:
    assert proof.size==(48,16)
    assert proof.getpixel((9,0))==(0,255,0)
    assert proof.crop((0,0,24,16)).tobytes()==proof.crop((24,0,48,16)).tobytes()
g.build()""")
        report = info["profile"]["artwork"]["roof"]
        self.assertEqual((report["palettes"], report["lostEdges"], report["maxError"]), (2, 0, 0))
        self.assertNotIn("interface", info["game"]["plugins"])
        self.assertEqual(info, self.convert())

    def test_stamps_share_pixels_across_rooms_materials_and_backgrounds(self):
        for target in ("gbc", "compatible"):
            with self.subTest(target=target):
                data = self.convert(f"""g=Game(target="{target}")
stone=g.palette("stone","000000 999999 fff000 ffffff")
pic=g.canvas(16,8,stone)
pic.stamp(0,0,"13").stamp(8,0,"13......",flip_x=True)
wall=g.tiles(pic,material="solid")
decor=g.tiles(pic.rows,stone)
assert len(wall)==1 and len(wall[0])==2 and wall!=decor
assert g.tiles(pic.rows,stone,"solid")==wall
r=g.background("bay",pic,markers=["@!"],materials={{"!":"solid"}})
assert r.rows[0]==decor[0][0]+wall[0][1]
map=g.world.layout(20,18).stamp(4,4,wall).stamp(6,4,decor)
g.room("dock",map)
g.build()""")
                self.assertEqual(data["profile"]["artwork"]["bay"]["newTiles"], 0)
                self.assertEqual(data["profile"]["estimates"]["tiles"], 2 if target == "gbc" else 3)

    def test_pixel_uses_exact_ink_and_clips_at_each_edge(self):
        self.convert("""g=Game()
c=g.canvas(8,8)
c.pixel(7,7,1).pixel(1,1,2).pixel(0,0,3).pixel(1,1,0)
for x,y in [(-1,7),(7,-1),(0,8),(8,0)]:
    c.pixel(x,y,2)
assert b"".join(c.rows)==bytes([3]+[0]*62+[1])
g.background("edge",c)
g.build()""")

    def test_same_art_never_turns_an_explicit_marker_into_an_automatic_picture_symbol(self):
        self.convert("""g=Game()
g.terrain("🌾", ["3"*8]*8)
rows=g.tiles(["3"*8]*8)
assert rows[0]!="🌾"
g.room("field",rows)
g.build()""")
        self.convert(
            """g=Game()
rows=g.tiles(["3"*8]*8)
g.terrain(rows[0],["1"*8]*8)
g.build()""",
            fails="belongs to a picture tile",
        )

    def test_invalid_picture_boundaries_and_ink_are_diagnosed_before_build(self):
        for action, error in [
            ("g.canvas(0,8)", "canvas width"),
            ("g.canvas(4096,1024)", "canvas pixel count"),
            ('g.canvas().palette("default",y=3)', "8x8"),
            ('g.canvas().stamp(0,0,"31q2")', "0 through 3"),
            ('g.canvas().rect(0,0,1,1,4)', "pixel index"),
            ('g.canvas().pixel(1,2,-1)', "pixel index"),
            ('g.canvas().pixel(0.5,2,1)', "pixel x"),
            ('g.canvas().text(0,0,"YES",scale=0)', "text scale"),
            ('g.tiles(["003"]*8)', "8-pixel multiples"),
            ('g.background("art",g.canvas(13,8))', "8-pixel multiples"),
            ('g.background("art",g.canvas().palette("000000",width=8),slots=1)', "2 palette groups"),
            ('g.background("art",g.canvas(),dither=True)', "indices are exact"),
        ]:
            with self.subTest(action=action):
                self.convert(f"g=Game()\n{action}\ng.build()", fails=error)
