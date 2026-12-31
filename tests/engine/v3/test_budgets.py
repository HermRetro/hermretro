from .fixture import PortableGame


class Budgets(PortableGame):
    def test_report_explains_headroom_and_overflow_with_the_main_consumer(self):
        self.plugin("rain", cost={"sprites": 28})
        self.plugin("cloud", cost={"sprites": 6}, requires=["rain"])
        info = self.convert('Game().use("cloud").build()')
        (item,) = info["profile"]["pressure"]
        self.assertEqual(item["resource"], "sprites")
        self.assertEqual((item["owner"], item["cost"]), ("rain", 28))
        self.assertEqual((item["used"], item["limit"]), (34, 40))
        self.assertIn("background tiles", item["hint"])
        self.plugin("snow", cost={"sprites": 8}, requires=["cloud"])
        self.convert('Game().use("snow").build()', fails="above 40. rain already uses 28")

    def test_cost_of_regions_is_charged_once_across_rooms(self):
        info = self.convert("""g=Game()
g.room("one", ["."*32]*16)
g.room("two", ["."*32]*16)
g.build()
""")
        profile = info["profile"]
        rooms = profile["rooms"]
        self.assertEqual(rooms["one"]["sharedRegions"], 1)
        self.assertEqual(rooms["two"]["sharedRegions"], 2)
        self.assertEqual(rooms["two"]["mapBytes"], 4)
        self.assertEqual(sum(r["mapBytes"] for r in rooms.values()), profile["mapBytes"])
        self.assertGreater(profile["systems"]["world"]["rom"], profile["mapBytes"])
        self.assertGreaterEqual(profile["systems"]["art"]["rom"], 16)

    def test_screen_rows_share_one_budget_and_skip_rooms_that_do_not_fit(self):
        recipe = """g=Game()
g.room("floor")
g.room("costly", ["#"*20, "="*20]*9)
g.room("echo")
g.room("last", ["."*20, "#"*20]*9)
"""
        # Four lookup bytes and a single blank tile row plus 38 row ids.
        full = self.convert(recipe + "g.world.screen_cache=65; g.build()")
        rooms = full["profile"]["rooms"]
        self.assertEqual(rooms["floor"]["screenBytes"], 65)
        self.assertNotIn("screenBytes", rooms["costly"])
        self.assertNotIn("screenBytes", rooms["echo"])
        self.assertIn("game_screens.c", full["outputs"])
        packed = self.convert(recipe + "g.world.screen_cache=0; g.build()")
        self.assertNotIn("game_screens.c", packed["outputs"])
        self.assertEqual(full["profile"]["mapBytes"] - packed["profile"]["mapBytes"], 65)
        # Trying the expensive room first must leave the next two free to share.
        limited = self.convert(recipe + "g.world.screen_cache=126; g.build()")
        self.assertEqual(limited["profile"]["rooms"]["last"]["screenBytes"], 61)
        self.assertNotIn("screenBytes", limited["profile"]["rooms"]["costly"])
        self.convert(recipe + "g.world.screen_cache=-1; g.build()", fails="screen_cache bytes")

    def test_screen_peak_includes_partial_sprites_and_excludes_other_screens(self):
        info = self.convert("""g=Game(sprite_height=16)
g.room("bridge", ["."*60]*42)
for x,y in [(0,0),(166,158),(167,159),(400,250)]:
    g.actor("bird"+str(x),at=(x,y))
g.build()
""")
        room = info["profile"]["rooms"]["bridge"]
        self.assertEqual(room["pieces"], 4)
        self.assertEqual(room["spritePeak"], 2)
        self.assertEqual(room["linePeak"], 2)

    def test_many_pieces_overload_a_view_without_overloading_any_one_line(self):
        info = self.convert("""g=Game()
g.room("lake",["."*20]*18)
g.sprite("wing",["1"*32]*32)
for i in range(3):
    g.actor("crane"+str(i),sprite="wing",at=(48,8+40*i))
g.build()
""")
        profile = info["profile"]
        room = profile["rooms"]["lake"]
        self.assertEqual(room["linePeak"], 4)
        self.assertEqual(room["spritePeak"], 48)
        self.assertIn("48 initial pieces", profile["warnings"][0])
        self.assertIn("16 crane0", profile["warnings"][0])

    def test_sprite_tile_budget_tracks_the_target_and_reports_a_specific_remedy(self):
        recipe = """g=Game(target={target!r},sprite_height=16)
assert g.describe("api:game")["limits"]["sprite_tiles"]=={capacity}
for i in range({count}):
    g.sprite("ship"+str(i),["321.....",f"{{i:08b}}"]+["1......."]*14)
g.build()
"""
        for target, capacity in [("gbc", 256), ("compatible", 128), ("dmg", 128)]:
            with self.subTest(target=target):
                code = recipe.format(target=target, capacity=capacity, count=capacity // 2)
                result = self.convert(code)
                self.assertEqual(result["profile"]["estimates"]["sprite_tiles"], capacity)
                self.assertEqual(result["manual"]["api:game"]["limits"]["sprite_tiles"], capacity)
                self.assertEqual(len(result["spritePoses"]), capacity // 2)
                loader = (self.game / "src/baked/art_tiles.c").read_text()
                self.assertIn("set_sprite_data(0, 128, hr_sprite_tiles);", loader)
                self.assertEqual("hr_sprite_tiles + 2048" in loader, target == "gbc")
                self.convert(
                    recipe.format(target=target, capacity=capacity, count=capacity // 2 + 1),
                    fails="g.art.swap",
                )
