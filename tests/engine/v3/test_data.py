"""Read-only cartridge tables share banks across native game and package code."""

from .fixture import PortableGame


class CartridgeData(PortableGame):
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
