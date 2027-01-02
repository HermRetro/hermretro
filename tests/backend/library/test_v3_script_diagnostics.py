"""A failed V3 project script points at editable lines and keeps the last good game."""

import importlib.util
import json
import shutil
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

from tests.engine_fixture import ENGINE
from backend.library import script_diagnostics
from backend.library.gateway import project_script
from backend.system import script_runner

from .plugin_fixture import ComponentCase


class HelperErrors(unittest.TestCase):
    def test_propose_recovery_for_art_and_component_errors_without_changing_older_engines(self):
        for trace, tip in (
            ("rows = HUD[ch]\nKeyError: '+'", "glyphs"),
            ("for (r, g, b) in bank:\nTypeError: cannot unpack non-iterable int object", "triples"),
            ("color = bank[shade]\nTypeError: list indices must be integers or slices, not str", "grid"),
            ("TypeError: color must be int or tuple", "rgb8"),
            ("ValueError: Color 1 needs an RGB triple", "rgb8"),
            ("grid(rows)\nValueError: Row 0 is empty. Supply at least one pixel.", "width"),
            ("NameError: name 'free0' is not defined", "scope"),
            ("assert len(self.ids) <= 256\nAssertionError: 276", "pack_many"),
            ("Palette conflicts found", "slots=8"),
            ("ValueError: Missing assets/plugins/cursor/plugin.json.", "component_search"),
        ):
            with self.subTest(trace=trace):
                self.assertIn(tip, script_diagnostics.failure_hint(1, trace, composed=True))
                self.assertIsNone(script_diagnostics.failure_hint(1, trace, composed=False))

    def test_unrelated_failures_do_not_diagnose_pixels_or_fonts(self):
        for trace in ("KeyError: '+'", "TypeError: list indices must be integers", "assert len(rooms) <= 256"):
            self.assertIsNone(script_diagnostics.failure_hint(1, trace, composed=True))


class ScriptPaths(ComponentCase):
    def test_only_suggest_a_unique_same_folder_spelling_without_running_it(self):
        scratch = self.one / "scratch"
        art = self.one / "art"
        scratch.mkdir()
        art.mkdir(exist_ok=True)
        (scratch / "make-art-v2.py").write_text("print('one')")
        (art / "make_art_v2.py").write_text("print('two')")
        args = {"script": "scratch/make_art_v2.py"}
        with patch.object(script_runner, "run") as run:
            result = json.loads(project_script.handle(args, session_id="one"))
            self.assertEqual(result["code"], "SCRIPT_REFUSED", result)
            self.assertIn("scratch/make-art-v2.py", result["nextStep"])
            self.assertNotIn("art/make_art_v2.py", result["nextStep"])
            (scratch / "make-art_v2.py").write_text("print('three')")
            result = json.loads(project_script.handle(args, session_id="one"))
            self.assertEqual(result["code"], "SCRIPT_REFUSED", result)
            self.assertNotIn("make-art", result["nextStep"])
            run.assert_not_called()

    def test_absolute_game_paths_run_only_the_staged_copy(self):
        def inspect(work, script, params, *_):
            self.assertEqual(script, relative)
            self.assertEqual(params, ["sample"])
            self.assertEqual((work / script).read_text(), "print('hello')")
            self.assertNotEqual(work, self.one)
            return 0, "hello"

        for relative in ("scratch/cleanup.py", "art/nested/draw.py", "assets/art/make.py"):
            with self.subTest(script=relative), patch.object(script_runner, "run", side_effect=inspect) as run:
                target = self.one / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text("print('hello')")
                args = {"script": str(target), "args": ["sample"]}
                result = json.loads(project_script.handle(args, session_id="one"))
                self.assertTrue(result.get("ok"), result)
                run.assert_called_once()

    def test_absolute_paths_still_require_the_bound_game_and_an_editable_helper(self):
        helper = self.one / "scratch/task.py"
        helper.parent.mkdir()
        helper.write_text("print('one')")
        other = self.two / "scratch/task.py"
        other.parent.mkdir()
        other.write_text("print('two')")
        nested = self.one / "src/task.py"
        nested.write_text("print('source')")
        with patch.object(script_runner, "run") as run:
            for path in (other, helper.parent / "../scratch/task.py", nested, self.one):
                with self.subTest(path=path):
                    result = json.loads(project_script.handle({"script": str(path)}, session_id="one"))
                    self.assertEqual(result["code"], "SCRIPT_REFUSED", result)
            linked = helper.parent / "linked.py"
            linked.symlink_to(helper)
            result = json.loads(project_script.handle({"script": str(linked)}, session_id="one"))
            self.assertEqual(result["code"], "SCRIPT_REFUSED", result)
            run.assert_not_called()


class ScriptDiagnostics(ComponentCase):
    def setUp(self):
        super().setUp()
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.scratch = self.one / "scratch"
        self.scratch.mkdir()

    def run_script(self, script, chat="one"):
        result = json.loads(project_script.handle({"script": script}, session_id=chat))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        return result

    def failed(self, source):
        (self.scratch / "probe.py").write_text(source)
        result = self.run_script("scratch/probe.py")
        self.assertEqual(result["code"], "SCRIPT_FAILED", result)
        self.assertFalse(result["ok"])
        return result

    def test_custom_art_index_can_be_preserved_and_relocated_after_refusal(self):
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(parents=True, exist_ok=True)
        generator = self.one / "assets/art/make.py"
        generator.parent.mkdir(parents=True, exist_ok=True)
        generator.write_text(
            "from pathlib import Path\n"
            "Path('src/tiles.h').write_text('new tiles')\n"
            "Path('src/baked/index.json').write_text('{\"tiles\":42}')\n"
        )
        tiles = self.one / "src/tiles.h"
        tiles.write_text("original")

        for previous, origin in [('{"outputs":{}}', "new"), ("", "existing"), ('{"tiles":24}', "existing")]:
            with self.subTest(previous=previous):
                index.write_text(previous)
                result = self.run_script("assets/art/make.py")
                self.assertEqual(result["code"], "SCRIPT_REFUSED", result)
                self.assertIn(f"{origin} src/baked/index.json", result["error"])
                self.assertIn("scratch/", result["nextStep"])
                self.assertIn("art/", result["nextStep"])
                self.assertEqual(index.read_text(), previous)
                self.assertEqual(tiles.read_text(), "original")

        index.write_text('{"tiles":24}')
        (self.scratch / "preserve.py").write_text(
            "from pathlib import Path\n"
            "index = Path('src/baked/index.json')\n"
            "Path('art').mkdir(exist_ok=True)\n"
            "with Path('art/previous.json').open('xb') as backup:\n"
            "    backup.write(index.read_bytes())\n"
            "index.write_text('')\n"
        )
        self.assertTrue(self.run_script("scratch/preserve.py")["ok"])
        generator.write_text(generator.read_text().replace("src/baked/index.json", "art/metadata.json"))
        self.assertTrue(self.run_script("assets/art/make.py")["ok"])
        self.assertEqual((self.one / "art/previous.json").read_text(), '{"tiles":24}')
        self.assertEqual((self.one / "art/metadata.json").read_text(), '{"tiles":42}')
        self.assertEqual(index.read_text(), "")
        self.assertEqual(tiles.read_text(), "new tiles")

    def test_scratch_can_probe_the_installed_game_runtime(self):
        if not importlib.util.find_spec("PIL"):
            self.skipTest("The full V3 converter requires Pillow")
        source = ENGINE / "examples/runtime/assets/art/hermretro"
        shutil.copytree(source, self.one / "assets/art/hermretro")
        self.check_imports()

    def test_scratch_imports_stay_local_and_prefer_siblings_even_without_pillow(self):
        package = self.one / "assets/art/hermretro"
        package.mkdir(parents=True)
        (package / "__init__.py").write_text("class Game: pass\n")
        self.check_imports()

    def check_imports(self):
        (self.one / "assets/art/marker.py").write_text("origin = 'art'")
        (self.scratch / "marker.py").write_text("origin = 'local'")
        (self.scratch / "probe.py").write_text(
            "from hermretro import Game\nfrom marker import origin\nprint(Game.__name__, origin)\n"
        )
        result = self.run_script("scratch/probe.py")
        self.assertTrue(result["ok"], result)
        self.assertEqual(result["output"].strip(), "Game local")
        self.assertEqual(result["changed"], [])
        (self.two / "scratch").mkdir()
        shutil.copyfile(self.scratch / "probe.py", self.two / "scratch/probe.py")
        other = self.run_script("scratch/probe.py", "two")
        self.assertIn("No module named 'hermretro'", other["error"])

    def test_row_and_call_site_survive_noisy_output_without_publishing_changes(self):
        (self.scratch / "tiles.py").write_text("def pack(row):\n    assert len(row) == 8\n")
        result = self.failed(
            "from tiles import pack\nprint('log' * 9000)\nopen('scratch/partial.h', 'w').close()\npack('short')\n"
        )
        error = result["error"]
        self.assertIn("scratch/probe.py:4: pack('short')", error)
        self.assertIn("scratch/tiles.py:2: assert len(row) == 8", error)
        self.assertIn("AssertionError", error)
        self.assertNotIn("runpy", error)
        self.assertLess(len(error), 2100)
        self.assertFalse((self.scratch / "partial.h").exists())

    def test_preserve_key_and_explain_unavailable_build_files(self):
        error = self.failed("glyphs = {}\nprint(glyphs['C'])\n")["error"]
        self.assertIn("scratch/probe.py:2:", error)
        self.assertIn("KeyError: 'C'", error)
        result = self.failed("open('build/game.gbc', 'rb')\n")
        self.assertIn("FileNotFoundError", result["error"])
        self.assertIn("editable project folders", result["nextStep"])

    def test_identify_the_failing_slice_without_echoing_contents_or_publishing(self):
        result = self.failed(
            "open('scratch/partial.h','w').close()\n"
            "tiles = ['private row']\n"
            "raw = tiles[16:32]\n"
            "label = 'é'; a, b = tiles[0], raw[1]\n"
        )
        self.assertIn("IndexError", result["error"])
        self.assertIn("len(raw) = 0", result["error"])
        self.assertNotIn("len(tiles)", result["error"])
        self.assertNotIn("private row", result["error"])
        self.assertIn("slice", result["nextStep"])
        self.assertIn("VRAM bank", result["nextStep"])
        self.assertIn("row width", result["nextStep"])
        self.assertFalse((self.scratch / "partial.h").exists())

    def test_identify_named_tile_buffers_inside_functions_when_direct_slots_are_available(self):
        result = self.failed(
            "def decode(raw, y):\n    lo, hi = raw[y * 2], raw[y * 2 + 1]\nblock = bytes(15)\ndecode(block, 7)\n"
        )
        self.assertIn("IndexError", result["error"])
        self.assertIn("slice", result["nextStep"])
        if sys.version_info >= (3, 13):
            self.assertIn("len(raw) = 15", result["error"])

    def test_no_guess_for_nested_expressions_or_calls_to_custom_length_and_comparison_methods(self):
        (self.scratch / "helper.py").write_text("rows = []\nprint(rows[0])\n")
        for source in (
            "import helper\n",
            "rows = [[]]\nprint(rows[0][1])\n",
            "class Meta(type):\n"
            "    def __eq__(self, other): raise SystemExit('comparison hook')\n"
            "class Rows(list, metaclass=Meta):\n"
            "    def __len__(self): raise SystemExit('length hook')\n"
            "    def __repr__(self): raise SystemExit('repr hook')\n"
            "rows = Rows()\nprint(rows[5])\n",
            "def index():\n    print('called')\n    return 1\nrows = []\nprint(rows[index()])\n",
            "class FrameDict(dict):\n"
            "    def items(self): raise SystemExit('namespace hook')\n"
            "class Meta(type):\n"
            "    def __prepare__(name, bases): return FrameDict()\n"
            "class Table(metaclass=Meta):\n"
            "    rows = []\n"
            "    rows[0]\n",
        ):
            with self.subTest(source=source):
                error = self.failed(source)["error"]
                self.assertIn("IndexError", error)
                self.assertNotIn("hook", error)
                self.assertLessEqual(error.count("called"), 1)
                self.assertNotIn("len(rows)", error)

    def test_report_a_correctable_input_problem_before_unrelated_log_text(self):
        for code, error, hint in (
            ("FONT = {}\nprint(FONT['0'])", "KeyError", "glyphs"),
            ("assert len('abc'.split()) == 2", "AssertionError", None),
            ("row = '.' * 23\nassert len(row) == 24", "AssertionError", "row width"),
            ("print('palette conflicts')\nprint(sum([[0,1], [2,3]]))", "TypeError", "Flatten"),
            ("for r, g, b in [(1, 2, 3, 4)]: pass", "ValueError", "triples"),
            ("colors = {k: [x for k, x in {}.items()]}", "NameError", "outer dictionary"),
            ("tile = '.'\nprint(tile & 1)", "TypeError", "grid"),
            ("raise ValueError('Use a rectangular grid of whole 8×8 blocks. Got 24×25.')", "ValueError", "height"),
            ("raise ValueError(\"Pixel (1, 1) needs an index 0–3. Got '.'.\")", "ValueError", "grid"),
            (
                "class Pen:\n"
                "    def rectangle(self, rect): raise ValueError('y1 must be greater than or equal to y0')\n"
                "Pen().rectangle((1, 2, 3, 0))",
                "ValueError",
                "positive",
            ),
        ):
            with self.subTest(code=code):
                result = self.failed(code)
                self.assertIn(error, result["error"])
                if hint:
                    self.assertIn(hint, result["nextStep"])
                else:
                    self.assertNotIn("row width", result["nextStep"])

    def test_suggest_a_staged_helper_without_running_a_different_script(self):
        (self.scratch / "make_art.py").write_text("open('scratch/ran', 'w').close()")
        answer = self.run_script("scratch/make-art.py")
        self.assertIn("No script ran", answer["error"])
        self.assertIn("scratch/make_art.py", answer["nextStep"])
        self.assertFalse((self.scratch / "ran").exists())

    def test_a_script_cannot_appear_to_publish_routes_or_half_an_edit(self):
        routes = self.one / "play-routes.json"
        routes.write_text("{}")
        (self.scratch / "probe.py").write_text(
            "open('scratch/partial.h', 'w').close()\nopen('play-routes.json', 'w').write('[]')\n"
        )
        result = self.run_script("scratch/probe.py")
        self.assertIn("play-routes.json", result["error"])
        self.assertIn("scratch/", result["nextStep"])
        self.assertEqual(routes.read_text(), "{}")
        self.assertFalse((self.scratch / "partial.h").exists())

    def test_managed_cover_output_fails_atomically_and_gives_a_working_path(self):
        cover = self.one / "cover.png"
        cover.write_bytes(b"existing")
        script = self.scratch / "draw.py"
        source = "open('scratch/partial.h', 'w').close()\nopen('cover.png','wb').write(b'new')\n"
        script.write_text(source)
        result = self.run_script("scratch/draw.py")
        self.assertIn("cover.png", result["error"])
        self.assertIn("art/cover.png", result["nextStep"])
        self.assertIn("chromatic_game_info", result["nextStep"])
        self.assertFalse((self.scratch / "partial.h").exists())
        script.write_text(source.replace("cover.png", "art/cover.png"))
        fixed = self.run_script("scratch/draw.py")
        self.assertTrue(fixed.get("ok"), fixed)
        self.assertCountEqual(fixed["changed"], ["art/cover.png", "scratch/partial.h"])
        self.assertEqual((self.one / "art/cover.png").read_bytes(), b"new")
        self.assertEqual(cover.read_bytes(), b"existing")

    def test_corrections_keep_the_actual_exception_and_do_not_stage_game_root_files(self):
        (self.one / "play-routes.json").write_text("{}")
        for code, error, help_text in (
            ("open('play-routes.json')", "FileNotFoundError", "patch"),
            ("open('README.md')", "FileNotFoundError", "write_file"),
            ("int('.')", "ValueError", "grid"),
            (r"int('\n')", "ValueError", "grid"),
            ("def encode_2bpp(row): return len(row)\nencode_2bpp(3)", "TypeError", "tiles(pixels)"),
            ("bytes([b'abc'])", "TypeError", "join"),
            ("bg_tiles = range(144)\nassert len(bg_tiles) <= 128", "AssertionError", "gbatlas"),
            ("TILES = range(257)\nassert len(TILES)<256", "AssertionError", "gbatlas"),
            ("assert False, 'Tile bank overflow: 365'", "AssertionError", "gbatlas"),
            ("raise ValueError('tile budget exceeded (512)')", "ValueError", "gbatlas"),
            ("tiles=range(513)\nassert len(tiles) <= 512", "AssertionError", "gbatlas"),
            ("print('palette conflicts {}')\nraise ValueError('Tile IDs exceed 255')", "ValueError", "gbatlas"),
            ("assert False, '264 tiles exceed bank 0'", "AssertionError", "gbatlas"),
            ("tiles=range(297)\nassert len(tiles)<256", "AssertionError", "gbatlas"),
            ("raise ValueError('too many unique tiles (257)')", "ValueError", "gbatlas"),
            ("open('outside/frames/example.png')", "FileNotFoundError", "chromatic_emulator_inspect"),
            ("raise ValueError('3 palette conflicts')", "ValueError", "slots=8"),
            ("raise ValueError('block palette conflict 1,7')", "ValueError", "default palette"),
            ("assert False, 'sprite tile 1 merged'", "AssertionError", "flip flags"),
        ):
            with self.subTest(code=code):
                result = self.failed(code)
                self.assertIn(error, result["error"])
                self.assertIn(help_text, result["nextStep"])
        self.assertEqual((self.one / "play-routes.json").read_text(), "{}")
