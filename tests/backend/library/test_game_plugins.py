"""Exercise the V3 catalog through the same game and profile guards as the studio."""

import json
import os
import shutil
from unittest.mock import patch

from backend.library import source_files
from backend.library.gateway import component_tools, project_script
from backend.system import paths, script_runner

from .plugin_fixture import ComponentCase


class PluginTools(ComponentCase):
    def test_an_empty_placeholder_does_not_block_a_bare_game_or_authorize_a_lock(self):
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(parents=True, exist_ok=True)
        placeholders = (b"", b"{}", b"[ ]\n")
        for data in placeholders:
            index.write_bytes(data)
            self.assertEqual(self.call("list")["active"], [])
        lock = self.one / "assets/plugins.lock.json"
        lock.parent.mkdir(exist_ok=True)
        lock.write_text('{"api":1,"plugins":{}}')
        for data in (*placeholders, b"{", b"null", b"[1]"):
            index.write_bytes(data)
            self.assertIn("conversion index", self.call("list", ok=False)["error"])

    def test_batch_inspection_keeps_matches_and_suggests_only_available_packages(self):
        reply = self.call("inspect", names=["audio", "animations", "motion", "api:unknown"])
        self.assertEqual(list(reply["plugins"]), ["audio", "motion"])
        self.assertEqual(set(reply["not_found"]), {"animations", "api:unknown"})
        self.assertIn("Try animation.", reply["not_found"]["animations"])
        kits = self.call("inspect", names=["kit:art", "kit:sfx"])
        self.assertEqual(kits["plugins"]["kit:art"]["id"], "kit:art")
        self.assertIn("inspect audio", kits["not_found"]["kit:sfx"])
        self.call("inspect", names=["kit:art", "kit:../motion"], ok=False)
        self.call("inspect", names=["animations"], ok=False)
        self.call("inspect", names=["audio", "../motion"], ok=False)
        manifest = self.new()
        manifest.write_text("{}")
        self.call("inspect", names=["audio", "local.wind"], ok=False)

    def test_repeated_plugin_inspection_releases_directory_descriptors(self):
        # The package walker encounters a directory when it tries to read src as a file.
        motion = self.call("inspect", name="motion")
        self.assertTrue(any(name.startswith("src/") for name in motion["files"]))
        before = len(os.listdir("/dev/fd"))
        for _ in range(16):
            self.call("inspect", name="motion")
        self.assertEqual(len(os.listdir("/dev/fd")), before)

    def new(self, name="local.wind", **attributes):
        self.call("add", names=["new:" + name])
        path = self.one / "assets/plugins" / name / "plugin.json"
        data = json.loads(path.read_text())
        path.write_text(json.dumps({**data, **attributes}))
        return path

    def test_personal_plugin_tables_travel_with_the_package_and_inspect_by_size(self):
        manifest = self.new(data={"turns": [2, 1], "points": "assets/points.bin"})
        table = manifest.parent / "assets/points.bin"
        table.parent.mkdir()
        self.call("save", name="local.wind", ok=False)
        table.write_bytes(bytes(range(256)))
        self.call("save", name="local.wind")
        self.call("add", "two", names=["local.wind@1.0.0"])
        self.assertEqual((self.two / table.relative_to(self.one)).read_bytes(), table.read_bytes())
        self.assertEqual((self.two / manifest.relative_to(self.one)).read_bytes(), manifest.read_bytes())
        self.assertEqual(self.call("inspect", "two", name="local.wind")["data"], {"points": 256, "turns": 2})

    def test_plugin_table_validation_matches_the_converter(self):
        manifest = self.new()
        original = json.loads(manifest.read_text())
        for data in [{"a": []}, {"a": [True]}, {"a": [256]}, {"a": "assets/../x.bin"}, {"count": [0]}]:
            with self.subTest(data=data):
                manifest.write_text(json.dumps({**original, "data": data}))
                self.call("inspect", name="local.wind", ok=False)

    def test_the_personal_library_preserves_replay_recipes_beside_native_code(self):
        manifest = self.new()
        routes = manifest.with_name("play-routes.json")
        routes.write_text(json.dumps({"tap": [["a:4", {"count": 1}]]}))
        replay = "g.plugin_checks('local.wind')"
        self.assertEqual(self.call("inspect", name="local.wind")["replay"], replay)
        self.call("save", name="local.wind")
        self.call("add", "two", names=["local.wind@1.0.0"])
        self.assertEqual((self.two / routes.relative_to(self.one)).read_bytes(), routes.read_bytes())
        batch = self.call("inspect", "two", names=["local.wind", "motion"])
        self.assertEqual(batch["plugins"]["local.wind"]["replay"], replay)
        self.assertNotIn("replay", batch["plugins"]["motion"])

    def test_migrated_converter_gets_compatible_helpers_not_unusable_plugin_packages(self):
        (self.one / "gbdk.json").write_text('{"hermretro":3,"converterVersion":2}')
        self.assertEqual(self.call("inspect", name="loop")["needs"], ["input"])
        self.call("add", names=["input"])
        self.call("add", ok=False, names=["new:local.fall"])
        self.assertIn("V2 converter", self.call("save", ok=False, name="local.fall")["error"])
        self.assertFalse((self.one / "assets/plugins").exists())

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
        result = self.convert()
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.call("list")["active"], ["local.wind"])
        self.assertTrue((root / "src/baked/plugin_hrp_local__wind_impl.c").is_file())
        self.assertFalse((root / "src/baked/plugin_hrp_drift_impl.c").exists())
        self.call("remove", ok=False, name="local.wind")
        lock = root / "assets/plugins.lock.json"
        original = lock.read_bytes()
        lock.write_text('{"api":1,"plugins":{}}')
        self.assertIn("changed outside", self.call("validate", ok=False)["error"])
        self.call("remove", name="local.wind", ok=False)
        self.assertTrue((root / "assets/plugins/local.wind/plugin.json").is_file())
        lock.rename(root / "missing.json")
        self.assertIn("missing", self.call("validate", ok=False)["error"])
        self.call("remove", name="local.wind", ok=False)
        lock.write_bytes(original)
        self.call("validate")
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

        with patch.object(source_files, "write", fail_index):
            self.assertIn("full disk", self.convert()["error"])
        self.assertEqual(snapshot(), original)
        self.assertTrue(self.convert()["ok"])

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

    def test_mechanics_rank_by_intent_and_keep_recipes_in_the_selected_api(self):
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", self.one, dirs_exist_ok=True)
        for query, first, name in [
            ("one-step undo", "undo", "recipe:undo"),
            ("undo the last crate push", "push_history", "api:g.puzzle.undo"),
            ("second jump midair", "motion", "recipe:platformer"),
            ("top-down shooter", "combat", "recipe:shooter"),
            ("scrolling shooter", "shooter", "recipe:shooter"),
            ("point and click adventure", "pointer", "recipe:pointer"),
            ("move a cursor on a grid", "api:game", "recipe:cursor"),
            ("one square per tap", "api:game", "recipe:grid"),
            ("concurrent scripts", "tasks", "recipe:tasks"),
            ("battery-backed bookmark", "save", "recipe:bookmark"),
            ("resume", "save", "recipe:bookmark"),
            ("a short shield", "combat", "api:g.combat.shield"),
        ]:
            with self.subTest(query=query):
                result = self.call("search", query=query)
                self.assertEqual(next(iter(result["matches"])), first)
                self.assertEqual(result["inspect"][0], name)
                self.assertNotIn("inspect", self.call("search", query=query, namesOnly=True))
                detail = self.call("inspect", name=name)
                if name.startswith("recipe:"):
                    self.assertIn("g.build()", detail["example"])
                    self.assertIn("from hermretro import Game", detail["example"])
                    self.assertTrue(detail["calls"] and detail["uses"] and detail["reference"])
                    self.assertLess(len(json.dumps(detail)), 1700)
        result = self.call("inspect", names=["recipe:bookmark", "api:g.reboot", "api:g.reboot"])
        self.assertEqual(len(result["calls"]), 1)
        self.assertIn("hr_store", result["plugins"]["recipe:bookmark"]["example"])
        self.call("inspect", name="recipe:../controls", ok=False)
        index = self.one / "src/baked/index.json"
        data = json.loads(index.read_text())
        del data["manual"]["undo"], data["manual"]["shooter"]
        index.write_text(json.dumps(data))
        self.assertNotIn("inspect", self.call("search", query="one step undo"))
        self.call("inspect", name="recipe:undo", ok=False)
        self.assertNotIn("inspect", self.call("search", query="shooter"))
        self.call("inspect", name="recipe:shooter", ok=False)

    def test_controller_options_do_not_outweigh_explicit_guides(self):
        for query, name in [("player controls by state", "api:game"), ("pause with Start", "pause")]:
            self.assertEqual(next(iter(self.call("search", query=query)["matches"])), name)
        self.assertEqual(self.call("search", query="scrolling shooter")["inspect"], ["recipe:shooter"])

    def test_map_layers_and_moving_machines_have_distinct_lookup_results(self):
        for query in (
            "room layout generator",
            "Tiled import",
            "LDtk named layer",
            "collision layer",
            "foreground tiles",
        ):
            with self.subTest(query=query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "api:maps")
        for query in ("resize collision box", "crouch"):
            with self.subTest(query=query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "bodies")
        query = "mechanical arm on a large tiled body"
        self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "machine")

    def test_short_search_pages_cover_the_same_unique_components_as_names_only(self):
        query = "player attack shield moves camera enemies platformer"
        all_names = self.call("search", query=query, namesOnly=True)["names"]
        self.assertGreater(len(all_names), 3)
        found = []
        while len(found) < len(all_names):
            current = self.call("search", query=query, offset=len(found))
            self.assertTrue(1 <= len(current["matches"]) <= 3)
            if found:
                self.assertNotIn("inspect", current)
            found.extend(current["matches"])
            self.assertEqual(current.get("next"), len(found) if len(found) < len(all_names) else None)
        self.assertEqual(found, all_names)

    def test_search_reads_the_selected_games_supported_settings_and_moves(self):
        root = self.one
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", root, dirs_exist_ok=True)
        index = root / "src/baked/index.json"
        data = json.loads(index.read_text())
        data["manual"]["motion"]["ability"]["springboard"] = {}
        index.write_text(json.dumps(data))
        for query, expected in [
            ("springboard", "motion"),
            ("stomp", "motion"),
            ("patrol", "encounters"),
            ("guard hears the player and investigates", "encounters"),
            ("trade between consoles", "link"),
            ("turn based JRPG", "battle"),
            ("pause menu with load slots", "interface"),
        ]:
            with self.subTest(query=query):
                result = self.call("search", query=query)
                self.assertIn(expected, result["matches"])
                self.assertLessEqual(len(result["matches"]), 6)
        self.assertNotIn("motion", self.call("search", "two", query="springboard")["matches"])

    def test_project_and_personal_search_find_capabilities_and_enum_options(self):
        self.new(
            provides=["airflow"],
            settings={"gust": {"type": "enum", "values": ["breeze", "tempest"], "default": "breeze"}},
        )
        self.call("save", name="local.wind")
        for chat in ("one", "two"):
            for query in ("airflow", "gust", "tempest"):
                with self.subTest(chat=chat, query=query):
                    matches = self.call("search", chat, query=query)["matches"]
                    self.assertIn("local.wind", matches)
                    self.assertNotIn("enum", json.dumps(matches))

    def test_scripted_shots_do_not_hide_weapons_or_generic_actor_queries(self):
        for query, first in [
            ("piercing bullet", "projectiles"),
            ("launch projectile from a slot", "projectiles"),
            ("aim at a moving target", "projectiles"),
            ("block a projectile", "combat"),
            ("trigger volumes", "actors"),
        ]:
            with self.subTest(query=query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), first)

    def test_shared_signatures_expand_in_order_from_the_current_project_only(self):
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(parents=True, exist_ok=True)
        manual = {
            "motion": {"calls": ["g.player(name='pilot')"]},
            "bodies": {"calls": ["g.resize(width)", "g.player"]},
            "actors": {"calls": ["g.missing"]},
            "camera": {"calls": ["g.player"] * 70},
        }
        index.write_text(json.dumps(dict(version=3, manual=manual)))
        bodies = self.call("inspect", name="bodies")
        self.assertEqual(bodies["guide"]["calls"], ["g.resize(width)", "g.player(name='pilot')"])
        self.assertNotIn("guide", self.call("inspect", name="actors"))
        self.assertNotIn("guide", self.call("inspect", name="camera"))
        self.assertEqual(json.loads(index.read_text())["manual"], manual)

    def test_discovery_uses_the_project_api_without_loading_game_code_or_private_assets(self):
        root = self.one
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", root, dirs_exist_ok=True)
        (root / "assets/art/hermretro/game.py").write_text('raise RuntimeError("not a search index")')
        (root / "assets/plugins/motion/src/extra.c").write_text("do not read during search")
        with patch.object(source_files, "read", wraps=source_files.read) as reads:
            names = self.call("search", query="enemy follows the player, avoids walls and retreats when injured")
        self.assertEqual(next(iter(names["matches"])), "encounters")
        self.assertLess(len(json.dumps(names)), 1100)
        self.assertTrue(all(call.args[0].suffix == ".json" for call in reads.call_args_list))
        self.assertIn("api:art", self.call("search", query="sprite sheet", namesOnly=True)["names"])
        motion = self.call("inspect", name="motion")
        self.assertIn("platformer", motion["guide"]["controller"])
        self.assertEqual(motion["guide"]["ranges"]["jump_height"], [1, 96])
        self.assertIn("g.test", motion["checks"][0])
        self.assertNotIn("keywords", motion)
        self.assertLess(len(json.dumps(motion)), 2200)
        self.assertNotIn("brake_turn", motion["guide"]["defaults"])
        self.assertNotIn("air_control", motion["guide"]["defaults"])
        self.assertEqual(motion["guide"]["defaults"]["directions"], 8)
        self.assertIn("api:controller", motion["guide"]["inspect"])
        callbacks = self.call("inspect", name="api:controller")["guide"]
        self.assertIn("dashReady", callbacks["events"])
        self.assertIn("g.motion.on", callbacks["calls"][0])
        batch = self.call("inspect", names=["motion", "encounters", "api:checks"])["plugins"]
        self.assertNotIn("files", batch["motion"])
        self.assertIn("example", batch["encounters"])
        self.assertLess(len(json.dumps(batch)), 1000)
        self.assertEqual(self.call("inspect", name="api:game")["source"], "conversion")
        self.assertIn("wram", self.call("inspect", name="drift")["lastEstimate"])
        self.assertEqual(self.call("inspect", "two", name="api:game")["source"], "template")
        self.call("add", ok=False, names=["api:art"])
        self.call("inspect", ok=False, name="api:nonsense")

    def test_exact_method_includes_only_the_selected_games_forwarded_keywords(self):
        method = "api:g.player"
        player = self.call("inspect", name=method)["guide"]
        self.assertIn("jump_height", player["keywords"])
        self.assertIn("at", player["keywords"])
        self.assertLess(len(json.dumps(player)), 720)
        self.assertEqual(player["also"], "api:actor.movement")
        movement = self.call("inspect", name=player["also"])["guide"]
        self.assertEqual(movement["defaults"]["jump_cut"], 50)
        self.assertIs(movement["defaults"]["brake_turn"], False)
        self.assertIs(movement["defaults"]["air_control"], True)
        self.assertEqual(movement["defaults"]["axis_priority"], "horizontal")
        self.assertEqual(self.call("inspect", name="api:actor.ability")["guide"]["ability"]["dash"]["frames"], 6)
        batch = self.call("inspect", names=[method, "api:g.enemy"])
        self.assertNotIn("keywords", json.dumps(batch))
        self.assertLess(len(json.dumps(batch)), 220)

        index = self.one / "src/baked/index.json"
        index.parent.mkdir(exist_ok=True)
        record = {"version": 3, "manual": {"motion": {"calls": ["g.player(**options)"]}}}
        for names in (None, ["thrust"], ["read a file"], ["x"] * 65, [7], {"bad": []}):
            with self.subTest(names=names):
                record["callOptions"] = {"g.player": names}
                index.write_text(json.dumps(record))
                info = self.call("inspect", name=method)
                self.assertEqual(info["source"], "conversion")
                self.assertEqual(info["guide"]["calls"], ["g.player(**options)"])
                self.assertEqual(info["guide"].get("keywords"), names if names == ["thrust"] else None)

    def test_api_lookup_stays_with_the_selected_converter_and_never_executes_examples(self):
        result = self.call("inspect", names=["api:g.controls", "api:actor.react", "api:game"])
        self.assertIn("g.controls(", result["calls"][0])
        self.assertIn("alerted=None", result["calls"][1])
        self.assertIn("g.check(", result["plugins"]["api:game"]["guide"]["example"])
        self.assertLess(len(json.dumps(result)), 600)
        self.call("inspect", name="api:g.__init__", ok=False)
        # Projects authored before compact examples keep their own signatures.
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(exist_ok=True)
        calls = ["g.old()", "g.one()", "g.two()", "g.three()"]
        manual = {"api:game": {"calls": calls}}
        index.write_text(json.dumps({"version": 3, "manual": manual}))
        old = self.call("inspect", names=["api:game", "api:g.old", "api:g.pose"])
        self.assertEqual(old["plugins"]["api:game"]["guide"]["calls"], calls[:3])
        self.assertEqual(old["source"], "conversion")
        self.assertEqual(old["calls"], calls[:1])
        self.assertNotIn("actor.pose", old["not_found"]["api:g.pose"])
        self.call("inspect", name="api:g.controls", ok=False)

    def test_an_unknown_method_keeps_the_rest_of_a_batch_and_suggests_the_right_owner(self):
        result = self.call(
            "inspect", names=["api:g.pose", "api:canvas.pixel", "api:c.palette", "api:canvas.pixel", "api:g.player"]
        )
        self.assertEqual(result["not_found"]["api:g.pose"], "Try api:actor.pose.")
        self.assertIn("api:canvas.palette", result["not_found"]["api:c.palette"])
        self.assertEqual([call.split("(")[0] for call in result["calls"]], ["canvas.pixel", "g.player"])
        self.assertNotIn("plugins", result)
        self.assertEqual(result["source"], "template")
        self.assertLess(len(json.dumps(result)), 480)
        mixed = self.call("inspect", names=["motion", "api:g.pose"])
        self.assertIn("motion", mixed["plugins"])
        self.assertIn("api:g.pose", mixed["not_found"])
        bad = self.call("inspect", names=["api:g.pose"], ok=False)
        self.assertIn("api:actor.pose", bad["error"])
        partial = self.call("inspect", names=["missingpackage", "api:g.player"])
        self.assertIn("missingpackage", partial["not_found"])
        self.assertTrue(partial["calls"][0].startswith("g.player("))

    def test_plan_search_finds_v3_names_and_single_inspection_expands_the_exported_api(self):
        brief = self.one / "docs/game/GAME-BRIEF.md"
        brief.parent.mkdir(parents=True, exist_ok=True)
        brief.write_text("Private story detail. Drive a racing circuit against rivals.")
        result = self.call("search", plan=True)
        self.assertIn("race", result["matches"])
        self.assertNotIn("Private story detail", json.dumps(result))
        path = self.new(exports="api.h")
        (path.parent / "src/api.h").write_text("void HR(gust)(uint8_t force) BANKED;\n")
        api = self.call("inspect", name="local.wind")
        self.assertEqual(api["native"], ["void hrp_local__wind_gust(uint8_t force)"])
        path.write_text(json.dumps({**json.loads(path.read_text()), "source": "built-in", "ok": True}))
        self.call("inspect", ok=False, name="local.wind")

    def test_validate_active_checks_the_actual_lock_without_the_install_batch_limit(self):
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", self.one, dirs_exist_ok=True)
        names = [f"local.leaf{n}" for n in range(17)]
        self.call("add", names=["new:" + name for name in names[:16]])
        self.call("add", names=["new:" + names[16]])
        self.call("validate", ok=False, names=names)
        make = self.one / "assets/art/make.py"
        make.write_text(
            "from hermretro import Game\ng=Game()\n" + "".join(f"g.use('{name}')\n" for name in names) + "g.build()\n"
        )
        result = self.convert()
        self.assertTrue(result["ok"], result)
        verified = self.call("validate")
        self.assertSetEqual(set(verified["plugins"]), set(names))
        self.assertEqual(verified["declared"], {"wram": 17})
        package = self.one / "assets/plugins" / names[0]
        self.call("save", name=names[0])
        source = package / "src/plugin.c"
        original = source.read_bytes()
        source.write_bytes(original + b"\n")
        self.assertIn("differs from its lock", self.call("validate", ok=False)["error"])
        source.write_bytes(original)
        package.rename(self.one / "scratch-leaf")
        self.assertIn("missing", self.call("validate", ok=False)["error"])
        self.assertFalse(package.exists())

    def test_buffer_preview_counts_defaults_and_validation_counts_converted_settings(self):
        shutil.copytree(paths.PLUGIN_ROOT / "engine/examples/v3", self.one, dirs_exist_ok=True)
        self.new(
            settings={"span": {"default": 3, "minimum": 1, "maximum": 100}},
            state={"count": "u8", "trace": {"type": "i16", "count": "span", "save": False, "restart": True}},
        )
        self.assertEqual(self.call("validate", names=["local.wind"])["declared"], {"wram": 7})
        make = self.one / "assets/art/make.py"
        make.write_text('from hermretro import Game\nGame().use("local.wind",span=11).build()\n')
        result = self.convert()
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.call("validate")["declared"], {"wram": 23})

    def test_bad_buffers_cannot_be_promoted_to_the_personal_library(self):
        source = self.new()
        meta = json.loads(source.read_text())
        for spec in [
            {"type": "u8", "count": 0},
            {"type": "i8", "initial": 128},
            {"type": "u8", "count": "missing"},
            {"type": "bool", "initial": 2},
            {"type": "u8", "restart": 1},
            {"type": "i16", "count": 2, "initial": 1},
            {"type": "u8", "lifetime": "always"},
        ]:
            with self.subTest(spec=spec):
                source.write_text(json.dumps({**meta, "state": {"count": spec}}))
                result = self.call("save", name="local.wind", ok=False)
                self.assertIn("local.wind.count", result["error"])

    def test_preview_catches_unsupported_hooks_typed_defaults_and_resource_conflicts(self):
        path = self.new()
        valid = json.loads(path.read_text())
        for change in [
            {"hooks": ["unsupported"]},
            {"hooks": ["update", "update"]},
            {"hooks": ["enter"]},
            {"settings": {"step": {"minimum": 3, "default": 2}}},
            {"settings": {"step": {"type": "boolean", "default": 1}}},
            {"settings": {"step": {"type": "enum", "values": ["a", "a"], "default": "a"}}},
            {"state": {"update": "u8"}},
            {"state": {"foo": "i64"}},
            {"cost": {"sprites": 41}},
            {"some_mistake": 1},
            {"targets": ["future"]},
            {"type": []},
            {"license": "a" * 129},
            {"checks": [12]},
            {"conflicts": ["foo@1.0.0"]},
        ]:
            with self.subTest(change=change):
                path.write_text(json.dumps({**valid, **change}))
                self.call("validate", names=["local.wind"], ok=False)
                self.call("save", name="local.wind", ok=False)
        path.write_text(json.dumps({**valid, "cost": {"sprites": 30}, "targets": ["compatible"]}))
        self.new("local.rain", cost={"sprites": 11})
        self.call("validate", names=["local.wind", "local.rain"], ok=False)
        self.call("validate", names=["local.wind", "infrared"], ok=False)
        self.call("validate", names=["local.wind", "new:local__wind"], ok=False)
        self.assertFalse((self.one / "assets/plugins/local__wind").exists())
        self.assertFalse((self.one / "assets/plugins/infrared").exists())

    def test_every_shipped_package_passes_the_same_preview_as_an_authored_one(self):
        root = paths.PLUGIN_ROOT / "engine/examples/v3/assets/plugins"
        for path in sorted(root.glob("*/plugin.json")):
            name = path.parent.name
            with self.subTest(package=name):
                result = self.call("validate", names=[name])
                self.assertIn(name, result["plugins"])
        self.assertFalse((self.one / "assets/plugins").exists())
