"""Exercise recipe starts through the selected game's real component tools."""

import shutil
from unittest.mock import patch

from backend.library import source_files
from backend.library.components import recipes
from backend.library.gateway import component_tools
from backend.system import paths

from .plugin_fixture import ComponentCase

SCRIPT = "assets/art/make.py"
START = "recipe:platformer"
TEMPLATE = paths.PLUGIN_ROOT / "engine/examples/v3"


class GameRecipes(ComponentCase):
    def setUp(self):
        super().setUp()
        self.script = self.one / SCRIPT
        # Only the two entry points and the conversion index are needed by the tool.
        for name in (SCRIPT, "src/main.c", "src/baked/index.json"):
            path = self.one / name
            path.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(TEMPLATE / name, path)
        self.original = self.script.read_bytes()

    def test_each_recipe_starts_with_the_exact_playtested_guide_source(self):
        for name in recipes.RECIPES:
            with self.subTest(name=name):
                self.script.write_bytes(self.original)
                example = self.call("inspect", name=name)["example"]
                self.assertEqual(self.call("validate", names=[name])["files"], [SCRIPT])
                self.assertEqual(self.script.read_bytes(), self.original)
                reply = self.call("add", names=[name])
                self.assertEqual(reply["changed"], [SCRIPT])
                self.assertNotIn("example", reply)
                self.assertEqual(self.script.read_text(), example + "\n")
                self.assertEqual(self.call("add", names=[name])["changed"], [])

    def test_no_mixed_installs_partial_starts_or_implicit_replacements(self):
        for args in (
            {"names": [START, START]},
            {"names": [START, "new:local.wind"]},
            {"names": ["actors", START]},
            {"names": [START], "events": {}},
            {"names": ["recipe:../../other"]},
        ):
            with self.subTest(args=args):
                self.call("add", ok=False, **args)
                self.assertEqual(self.script.read_bytes(), self.original)
        self.assertFalse((self.one / "assets/plugins").exists())
        self.call("add", names=[START])
        installed = self.script.read_bytes()
        self.call("add", names=["recipe:tasks"], ok=False)
        self.assertEqual(self.script.read_bytes(), installed)

    def test_custom_entrypoints_and_stale_runtime_are_preserved(self):
        for name in (SCRIPT, "src/main.c", "src/baked/index.json"):
            with self.subTest(name=name):
                path = self.one / name
                original = path.read_bytes()
                path.write_bytes(original + b"\n")
                self.call("validate", names=[START], ok=False)
                self.call("add", names=[START], ok=False)
                self.assertEqual(path.read_bytes(), original + b"\n")
                path.write_bytes(original)
                self.assertEqual(self.script.read_bytes(), self.original)

    def test_bare_migrated_and_linked_games_cannot_receive_a_recipe(self):
        self.call("add", "two", names=[START], ok=False)
        self.assertFalse((self.two / SCRIPT).exists())
        other = self.script.with_name("moved.py")
        self.script.rename(other)
        self.script.symlink_to(other)
        self.call("add", names=[START], ok=False)
        self.assertEqual(other.read_bytes(), self.original)
        self.assertTrue(self.script.is_symlink())
        (self.one / "gbdk.json").write_text('{"hermretro":3,"converterVersion":2}')
        self.call("add", names=[START], ok=False)

    def test_write_guard_and_late_edits_are_respected(self):
        with patch.object(component_tools.write_guard, "refusal", return_value="protected") as guard:
            self.assertIn("protected", self.call("add", names=[START], ok=False)["error"])
            self.assertEqual(guard.call_args.args[0], [(str(self.script), False)])
        self.assertEqual(self.script.read_bytes(), self.original)
        write = source_files.write

        def concurrent_edit(path, *args):
            path.write_bytes(b"# in progress")
            write(path, *args)

        with patch.object(source_files, "write", concurrent_edit):
            self.call("add", names=[START], ok=False)
        self.assertEqual(self.script.read_bytes(), b"# in progress")
