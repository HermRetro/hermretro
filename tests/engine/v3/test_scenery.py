"""Verify room art budgets and authoring behavior independently of the C renderer."""

from .fixture import PortableGame

MOSAIC = """
def mosaic(g, w, h, start=0):
    c=g.canvas(w*8,h*8)
    for i in range(w*h):
        x,y=i%w*8,i//w*8
        c.pixel(x,y,3).pixel(x+1,y,2)
        for bit in range(12):
            if (i+start)>>bit&1:
                c.pixel(x+1+bit%6,y+1+bit//6,1)
    return c
"""


class RoomArt(PortableGame):
    def test_room_specific_tiles_share_banks_and_identical_uploads(self):
        info = self.convert(
            MOSAIC
            + """
g=Game()
for i, name in enumerate(["pier","cave","tide"]):
    source=mosaic(g,20,18,360*(i%2))
    g.background(name,source)
view=g.review("room:pier",region=(0,0,20,18))
assert view["bank1"]==105
legend=view["region"]["legend"]
assert len(legend)==360 and sum(tile["bank"] for tile in legend.values())==105
assert g.review("room:cave",region=(0,0,20,18))["region"]==view["region"]
g.build()"""
        )
        profile = info["profile"]
        self.assertEqual(profile["estimates"]["tiles"], 361)
        self.assertEqual(profile["systems"]["room art"]["rom"], 2 * 16 * 360 + 720 + 3 * 7)
        self.assertEqual(profile["artwork"]["tide"]["bank1"], 105)
        self.assertEqual(profile["data"]["hr_scenery_map_2"]["uniqueBytes"], 0)
        self.assertEqual(profile["rooms"]["tide"]["artBytes"], 7)
        self.assertEqual(profile["rooms"]["pier"]["artBytes"], 727)
        self.assertIn("game_scenery_1.c", info["outputs"])
        self.assertNotIn("game_scenery_2.c", info["outputs"])
        self.assertEqual(info, self.convert())

    def test_direct_streaming_needs_scrollable_art_without_shared_or_priority_overrides(self):
        for width, overlay, expected in [
            (20, "", False),
            (21, "", True),
            (21, "shared", False),
            (21, "priority", False),
        ]:
            with self.subTest(width=width, overlay=overlay):
                self.convert(f"""g=Game()
w={width}
c=g.canvas(w*8,144).rect(0,0,w*8,144,1)
r=g.background("bay",c,local=True)
g.terrain("X",["20000000"]*8)
r.layer("walls",["."*w]*17+["."*(w-1)+"!"],role="collision",materials={{"!":"solid"}})
if {overlay!r}:
    ink=0 if {overlay!r}=="priority" else None
    r.layer("ink",["X"+"."*(w-1)]+["."*w]*17,role="art",ink=ink,priority=ink is not None)
g.build()""")
                header = (self.index.parent / "game_runtime.h").read_text()
                self.assertEqual("#define HR_SCENERY_ONLY 1" in header, expected)

    def test_keep_editable_terrain_layers_and_diff_the_actual_colored_pixels(self):
        self.convert("""g=Game()
g.palette("sea","000000 0000ff ffcc00 ffffff")
c=g.canvas(32,8,"sea").rect(0,0,32,8,1)
c.rect(16,0,8,8,3).rect(24,0,8,8,0)
r=g.background("bay",c,local=True,markers=["@w~."],materials={"w":"water"},terrain="~")
g.terrain("~",["22222222"]*8,"solid")
g.terrain("*",["20000000"]*8,colors="sea")
r.layer("ink",[".*.."],role="art",ink=0,priority=True)
r.layer("rules",["...!"],role="collision",materials={"!":"hurt"})
view=g.review("room:bay",region=(0,0,4,1))
area=view["region"]
row=[area["legend"][n] for n in area["rows"][0]]
assert row[1]["priority"] and row[1]["material"]==["water"],row
assert row[2]["material"]==["solid"] and row[3]["material"]==["hurt"]
assert "palette:sea" in view["uses"]
changes={"palette:sea":{"colors":"000000 ff0000 ffcc00 ffffff"}}
diff=g.revise(changes,preview=True)
assert diff["rooms"]["bay"]["pixels"]=={"count":120,"bounds":[0,0,16,8]},diff
h=g.revise(changes,revision=diff["revision"])
assert h.review()["revision"]==diff["result"]
h.build()""")

    def test_each_color_scene_can_own_eight_palettes(self):
        info = self.convert("""g=Game()
for k in range(2):
    c=g.canvas(64,8).rect(0,0,64,8,2)
    for i in range(8):
        c.palette(f"000000 222222 {k*64+i*8:02x}00ff ffffff",x=8*i,width=8)
    g.background("room"+str(k),c,local=True)
g.build()""")
        self.assertEqual(info["profile"]["estimates"]["palettes"], 8)
        self.assertEqual(info["profile"]["rooms"]["room1"]["palettes"], 8)

    def test_limits_account_for_shared_tiles_fonts_and_compatibility(self):
        for program, message in (
            ('g=Game(); g.background("sea",mosaic(g,32,16))', "sea: more than 512"),
            ('g=Game(target="compatible"); g.background("reef",mosaic(g,16,16))', "reef: more than 256"),
            ('g=Game(); g.background("pier",mosaic(g,2,1),local=1)', "local must"),
            ('g=Game(); g.background("tower",mosaic(g,20,18),local=False)', "256 background tiles"),
        ):
            with self.subTest(program=program):
                self.convert(MOSAIC + program + "\ng.build()", fails=message)

    def test_small_maps_stay_shared(self):
        info = self.convert(
            MOSAIC
            + """
g=Game()
g.background("mosaic",mosaic(g,3,2))
g.build()"""
        )
        self.assertNotIn("room art", info["profile"]["systems"])
        self.assertNotIn("game_scenery.c", info["outputs"])
        self.assertEqual(info["profile"]["estimates"]["tiles"], 7)
