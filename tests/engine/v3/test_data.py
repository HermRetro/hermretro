"""Read-only cartridge tables share banks across native game and package code."""

from .fixture import PortableGame


class CartridgeData(PortableGame):
    def test_lookup_columns_and_signed_rows_are_checked_before_c(self):
        for fields, rows, reason in [
            ([], [[1]], "1 to 32 field names"),
            (["a", "a"], [[1, 2]], "distinct destination"),
            (["missing"], [[1]], "declare field"),
            (["a"], [], "1 to 32768 rows"),
            (["a", "b"], [[1, 2], [1]], "row 1 needs 2 values"),
            (["a"], [[-32769]], "row 0 column a"),
            (["a"], [[True]], "row 0 column a"),
        ]:
            with self.subTest(reason=reason):
                self.convert(f'g=Game(a=1,b=2); g.lookup("stats","a",{fields!r},{rows!r}); g.build()', fails=reason)

    def test_codec_reverses_every_pair_of_native_plane_bytes_and_both_sprite_heights(self):
        self.convert("""from hermretro import encode_tiles,decode_tiles,encode_palette,preview_tiles
g=Game()
rows=["01233210"]*8
data=encode_tiles(rows)
assert data == bytes([90,60])*8
assert decode_tiles(data)==rows
for size in [8,16]:
    for i in range(0,65536,2048):
        table=b''.join(n.to_bytes(2,"little") for n in range(i,i+2048))
        assert encode_tiles(decode_tiles(table,columns=8,height=size),height=size)==table
colors="000000 ff0000 00ff00 0000ff"
assert encode_palette(colors)==bytes.fromhex("00001f00e003007c")
picture=preview_tiles(data,colors,sprite=True)
assert picture.mode=="RGBA" and picture.size==(8,8)
assert picture.getpixel((0,2))[3]==0 and picture.getpixel((3,2))==(0,0,255,255)
assert encode_tiles(picture,sprite=True,colors=colors)==data
g.data("ribbon",data,check_tiles=rows)
g.build()""")

    def test_checked_tables_explain_plane_order_but_allow_intentional_raw_data(self):
        game = """from hermretro import encode_tiles
g=Game()
rows=["01233210"]*8
packed=encode_tiles(rows)
raw=packed[::2]+packed[1::2]
g.data("raw",raw)
"""
        self.convert(game + "g.build()")
        self.convert(game + 'g.data("test",raw,check_tiles=rows)', fails="tile 0, row 0, byte 1")
        self.convert(game + 'g.data("test",raw,check_tiles=rows)', fails="Interleave low")
        self.convert(game + 'g.data("test",raw[:-1],check_tiles=rows)', fails="15 tile bytes")
        self.convert(game + 'encode_tiles(["123"])', fails="complete 8 by 8")

    def test_unused_packages_cost_nothing_and_shared_pages_pay_once(self):
        self.plugin("local.palette", data={"sea": "assets/swatch.bin", "keys": [8, 6]})
        file = self.game / "assets/plugins/local.palette/assets/swatch.bin"
        file.parent.mkdir()
        file.write_bytes(bytes([5]) * 8192)
        blank = self.convert("Game().build()")
        self.assertFalse(any(name.startswith("game_data") for name in blank["outputs"]))
        authored = """g=Game()
g.use("local.palette")
assert g.data("scene", bytes([5])*16384 + bytes([8,6])) == "DATA_scene"
assert g.describe("local.palette")["data"] == {"sea":8192,"keys":2}
assert g.inspect()["profile"]["data"]["DATA_scene"]["pages"] == 3
g.build()"""
        info = self.convert(authored)
        measured = info["profile"]
        self.assertEqual(measured["systems"]["game data"]["rom"], 8194 + 13)
        self.assertEqual(measured["systems"]["local.palette"]["rom"], 14)
        self.assertEqual(measured["data"]["hrp_local__palette_sea"]["uniqueBytes"], 0)
        self.assertEqual(len(list(self.index.parent.glob("game_data_[0-9]*.c"))), 2)
        self.assertEqual(info["outputs"], self.convert()["outputs"])
        file.write_bytes(b"changed")
        self.convert(authored.replace("8192", "7"), fails="changed since")
        self.assertEqual(self.convert("Game().build()")["outputs"], blank["outputs"])
        self.assertFalse(list(self.index.parent.glob("game_data*")))

    def test_bad_ranges_paths_symbols_and_missing_files_fail_before_link(self):
        for code, error in [
            ('g.data("a",[True])', "0 to 255"),
            ('g.data("a",[256])', "0 to 255"),
            ('g.data("a",[])', "nonempty"),
            ('g.data("a",bytes(2**21+1))', "2 MiB"),
            ('g.data("a",[0]);g.data("a",[1])', "already defined"),
            ('g.data("a",[1]);g.state(DATA_a=0)', "reserved"),
        ]:
            with self.subTest(code=code):
                self.convert(f"g=Game()\n{code}\ng.build()", fails=error)
        for source, error in [
            ("assets/../file.bin", "byte list"),
            ("assets/secret.txt", "byte list"),
            ("assets/not_here.bin", "nonempty"),
            ([-1], "byte"),
            ([True], "byte"),
            ([], "byte list"),
        ]:
            with self.subTest(source=source):
                self.plugin("local.b", data={"wave": source})
                self.convert('Game().use("local.b").build()', fails=error)
        self.plugin("local.b", state={"wave": "u8"}, data={"wave": [1]})
        self.convert('Game().use("local.b").build()', fails="distinct data name")
        self.plugin("local.b", state={"tile_id": "u8"})
        self.plugin("local.b_tile", data={"id": [1]})
        self.convert('Game().use("local.b").use("local.b_tile").build()', fails="namespace collision")

    def test_reject_invalid_vram_transfers_in_the_recipe(self):
        prefix = 'g=Game(target="compatible")\ng.data("tiles",bytes(32))\n'
        for code, reason in [
            ('g.upload("absent",1)', "with g.data"),
            ('g.upload("tiles",255,2)', "first tile"),
            ('g.upload("tiles",0,3)', "at least 48"),
            ('g.upload("tiles",0,offset=17)', "byte offset"),
            ('g.upload("tiles",0,offset=1)', "multiple of 16"),
            ('g.upload("tiles",0,bank=1)', "VRAM bank"),
            ('g.upload_map("tiles",31,2,2,1)', "map x"),
            ('g.upload_map("tiles",4,31,1,2)', "map y"),
            ('g.upload_map("tiles",4,8,1,2,attributes=True)', "color cartridge"),
        ]:
            with self.subTest(code=code):
                self.convert(prefix + code + "\ng.build()", fails=reason)
        self.convert('Game().use("tile_stream").build()', fails="needs g.data")
