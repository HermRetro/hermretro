"""A failed V3 project script points at editable lines and keeps the last good game."""

import importlib.util
import json
import shutil
import sys
from pathlib import Path
from unittest.mock import patch

from backend.library.gateway import project_script
from backend.system import paths, script_runner

from .plugin_fixture import ComponentCase


class ScriptPaths(ComponentCase):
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
        source = paths.PLUGIN_ROOT / "engine/examples/v3/assets/art/hermretro"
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
        ):
            with self.subTest(code=code):
                result = self.failed(code)
                self.assertIn(error, result["error"])
                self.assertIn(help_text, result["nextStep"])
        self.assertEqual((self.one / "play-routes.json").read_text(), "{}")
