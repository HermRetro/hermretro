from .fixture import PortableGame


class NativeHelpers(PortableGame):
    def test_file_and_inline_helpers_keep_order_and_regenerate_on_demand(self):
        folder = self.make.parent / "logic"
        folder.mkdir()
        tiles = folder / "tiles.h"
        tiles.write_text("#define CAP 8\n")
        native = self.make.parent / "board.c"
        native.write_text("static void reset_board(void) { total = CAP; }\n")
        data = self.convert("""g=Game(total=0)
g.helper(file="logic/tiles.h").helper("#define HALF (CAP/2)").helper(file="board.c")
assert g.inspect()["game"]["helpers"] == ["assets/art/logic/tiles.h", "assets/art/board.c"]
g.build()""")
        self.assertTrue(data["game"]["native"])
        source = (self.index.parent / "art.c").read_text()
        self.assertLess(source.index("game_helper_0.h"), source.index("#define HALF"))
        self.assertLess(source.index("#define HALF"), source.index("game_helper_1.h"))
        self.assertEqual(self.convert(), data)
        native.write_text(native.read_text().replace("CAP", "HALF"))
        modified = self.convert()
        changed = [k for k, old in data["outputs"].items() if modified["outputs"][k] != old]
        self.assertEqual(changed, ["game_helper_1.h"])
        self.convert("Game().build()")
        self.assertFalse(list(self.index.parent.glob("game_helper_*.h")))

    def test_diagnoses_ambiguous_or_untracked_helpers_before_publication(self):
        script = self.make.parent / "board.c"
        script.write_text("static int turns;\n")
        (self.make.parent / "other.c").symlink_to(script)
        before = self.index.read_bytes()
        for value, message in [
            ("", "declarations"),
            ("'  '", "declarations"),
            ("'static int x;', file='board.c'", "either"),
            ("file='missing.c'", "regular project file"),
            ("file='../board.c'", "relative"),
            ("file='/board.c'", "relative"),
            ("file='other.c'", "without links"),
            ("file='board.c').helper(file='board.c'", "already included"),
        ]:
            with self.subTest(value=value):
                self.convert(f"Game().helper({value}).build()", fails=message)
        self.assertEqual(self.index.read_bytes(), before)
