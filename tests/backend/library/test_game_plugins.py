"""Exercise the V3 catalog through the same game and profile guards as the studio."""

import json
import shutil
import unittest
from unittest.mock import patch

from backend.hermes import host
from backend.library import source_files
from backend.library.gateway import component_tools, project_script
from backend.system import engines, paths, script_runner
from tests.support import isolated_home, make_c_game


class PluginTools(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.games = host.registry()
        self.one = self.create("one")
        self.two = self.create("two")

    def create(self, chat):
        root = make_c_game(self.home.base, chat)
        (root / "gbdk.json").write_text('{"hermretro":3,"saveKiB":8}')
        record = self.games.upsert(str(root), engine=engines.HERMRETRO_V3)
        self.games.bind(record["id"], chat, host.profile_identity())
        return root

    def call(self, action, chat="one", ok=True, **args):
        result = json.loads(component_tools.handle(action, args, session_id=chat))
        self.assertEqual(result.get("ok"), ok, result)
        return result

    def new(self, name="local.wind", **attributes):
        self.call("add", names=["new:" + name])
        path = self.one / "assets/plugins" / name / "plugin.json"
        data = json.loads(path.read_text())
        path.write_text(json.dumps({**data, **attributes}))
        return path

    def test_search_and_save_reuse_an_immutable_version_under_a_new_binding(self):
        self.assertIn("drift", self.call("search", query="cursor")["matches"])
        self.assertEqual(self.call("inspect", name="drift")["source"], "built-in")
        path = self.new(description="Gentle breeze")
        self.assertEqual(self.call("inspect", name="local.wind")["source"], "project")
        self.call("save", name="local.wind")
        self.call("save", ok=False, name="local.wind")
        self.assertIn("local.wind", self.call("search", "two", query="breeze")["matches"])
        preview = self.call("validate", "two", names=["local.wind"])
        self.assertEqual(preview["plugins"], {"local.wind": "1.0.0"})
        self.assertFalse((self.two / "assets/plugins/local.wind").exists())
        self.call("add", "two", names=["local.wind@1.0.0"])
        self.assertEqual((self.two / path.relative_to(self.one)).read_bytes(), path.read_bytes())
        self.call("add", "two", ok=False, names=["local.wind@2.0.0"])
        self.call("remove", "two", name="local.wind")
        self.assertEqual(self.call("list", "two")["available"], [])

    def test_public_header_must_travel_with_the_plugin(self):
        path = self.new(exports="api.h")
        self.call("save", name="local.wind", ok=False)
        header = path.parent / "src/api.h"
        header.write_text("void HR(gust)(void) BANKED;")
        self.call("save", name="local.wind")
        self.call("add", "two", names=["local.wind"])
        self.assertEqual((self.two / header.relative_to(self.one)).read_bytes(), header.read_bytes())

    def test_dependency_upgrade_local_edits_and_rollback(self):
        path = self.new()
        self.call("save", name="local.wind")
        self.new("local.cloud", requires=["local.wind@^1.0.0"])
        self.call("save", name="local.cloud")
        self.call("add", "two", names=["local.cloud"])
        self.call("remove", "two", ok=False, name="local.wind")
        other = self.two / path.relative_to(self.one)
        original = other.read_bytes()
        for version in ("1.1.0", "2.0.0"):
            path.write_text(json.dumps({**json.loads(path.read_text()), "version": version}))
            self.call("save", name="local.wind")
        self.call("add", "two", ok=False, names=["local.wind@2.0.0"])
        self.assertEqual(other.read_bytes(), original)
        self.call("add", "two", names=["local.wind@1.1.0"])
        self.assertEqual(json.loads(other.read_text())["version"], "1.1.0")
        self.call("add", "two", names=["local.wind@1.0.0"])
        self.assertEqual(other.read_bytes(), original)
        other.write_bytes(original + b"\n")
        self.call("add", "two", ok=False, names=["local.wind@1.1.0"])
        self.assertEqual(other.read_bytes(), original + b"\n")

    def test_broken_installs_cannot_change_a_project(self):
        self.new(requires=["local.rain"])
        self.new("local.rain", requires=["local.wind"])
        for name in ("local.wind", "local.rain"):
            self.call("save", name=name)
        self.call("add", "two", ok=False, names=["local.wind"])
        self.assertFalse((self.two / "assets/plugins").exists())
        real = source_files.write

        def fail(path, *args):
            if path.suffix == ".c":
                raise OSError("disk full")
            real(path, *args)

        with patch.object(source_files, "write", fail):
            self.call("add", "two", ok=False, names=["new:local.pond"])
        self.assertEqual(self.call("list", "two")["available"], [])

    def test_malformed_packages_links_and_benchmark_isolation(self):
        path = self.new()
        for invalid in ("../escape", "/outside", "a@1.0/1", "x.y@", "local.wild@2.0.1@x"):
            self.call("add", ok=False, names=[invalid])
        with patch.object(component_tools.runs, "destination", return_value="test"):
            self.call("save", ok=False, name="local.wind")
        self.call("save", name="local.wind")
        with patch.object(component_tools.runs, "destination", return_value="test"):
            self.call("inspect", "two", ok=False, name="local.wind")
        (path.parent / "src/linked.c").symlink_to(self.one / "src/main.c")
        self.call("inspect", ok=False, name="local.wind")
        (self.two / "gbdk.json").write_text('{"hermretro":2}')
        self.call("add", "two", ok=False, names=["new:local.tree"])
        self.assertFalse((self.two / "assets/plugins").exists())

    def test_independent_builtin_and_custom_packages_converted_in_a_sandbox(self):
        root = self.one
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", root, dirs_exist_ok=True)
        self.new()
        make = root / "assets/art/make.py"
        make.write_text("from hermretro import Game\ng=Game()\ng.use('local.wind')\ng.build()\n")
        result = json.loads(project_script.handle({"script": "assets/art/make.py"}, session_id="one"))
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.call("list")["active"], ["local.wind"])
        self.assertTrue((root / "src/baked/plugin_hrp_local__wind_impl.c").is_file())
        self.assertFalse((root / "src/baked/plugin_hrp_drift_impl.c").exists())
        self.call("remove", ok=False, name="local.wind")
        duplicate = self.call("inspect", names=["local.wind", "local.wind"])
        self.assertEqual(list(duplicate["plugins"]), ["local.wind"])

    def test_last_write_failure_restores_index_lock_source_and_retired_units(self):
        root = self.one
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", root, dirs_exist_ok=True)
        make = root / "assets/art/make.py"
        make.write_text("from hermretro import Game\ng=Game(apples=3)\ng.hud('Fresh')\ng.build()\n")

        def snapshot():
            return {path.relative_to(root): path.read_bytes() for path in root.rglob("*") if path.is_file()}

        original = snapshot()
        write = source_files.write

        def fail_index(path, *args):
            if path == root / "src/baked/index.json":
                raise OSError("full disk during conversion")
            write(path, *args)

        args = {"script": "assets/art/make.py"}
        with patch.object(source_files, "write", fail_index):
            self.assertIn("full disk", json.loads(project_script.handle(args, session_id="one"))["error"])
        self.assertEqual(snapshot(), original)
        self.assertTrue(json.loads(project_script.handle(args, session_id="one"))["ok"])

    def test_game_edit_during_conversion_rejects_all_outputs(self):
        root = self.one
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", root, dirs_exist_ok=True)
        make = root / "assets/art/make.py"

        def edited(work, *_args):
            (work / "src/baked/game_new.c").write_text("stale")
            make.write_text("# a newer game")
            return 0, ""

        with patch.object(script_runner, "run", side_effect=edited):
            result = json.loads(project_script.handle({"script": "assets/art/make.py"}, session_id="one"))
        self.assertIn("make.py changed", result["error"])
        self.assertEqual(make.read_text(), "# a newer game")
        self.assertFalse((root / "src/baked/game_new.c").exists())

    def test_rollback_preserves_concurrent_edits_and_continues_with_other_files(self):
        first = self.one / "src/main.c"
        previous = first.read_bytes()
        second = self.one / "src/extra.c"
        third = self.one / "src/final.c"
        write = source_files.write

        def conflict(path, *args):
            if path == third:
                second.write_text("player edit")
                raise OSError("failed to write")
            write(path, *args)

        with patch.object(source_files, "write", conflict), self.assertRaisesRegex(ValueError, "restore extra.c"):
            source_files.apply_changes([(first, previous, b"new"), (second, None, b"added"), (third, None, b"last")])
        self.assertEqual(first.read_bytes(), previous)
        self.assertEqual(second.read_text(), "player edit")
        self.assertFalse(third.exists())
