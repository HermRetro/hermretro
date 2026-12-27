"""The library shares copies only by explicit save, and never uses a receipt to overwrite work."""

import json
import os
import re
import unittest
from pathlib import Path
from unittest.mock import patch

from backend import runs
from backend.hermes import host
from backend.library import source_files
from backend.library.components.shipped import SHIPPED
from backend.library.gateway import component_tools
from tests.support import isolated_home, make_c_game, make_library_game


class CatalogCoverage(unittest.TestCase):
    def test_every_previous_helper_has_one_v3_porting_decision(self):
        doc = Path(__file__).resolve().parents[3] / "engine/V3.md"
        table = doc.read_text().split("## Earlier helper catalog", 1)[1].split("\n## ", 1)[0]
        helpers = []
        for row in table.splitlines():
            if not row.startswith("| ") or row.startswith("| Treatment"):
                continue
            _, decision, names, location, _ = row.split("|")
            self.assertIn(decision.strip(), ("Ready", "Adapt", "Consolidate", "Rewrite", "Legacy"))
            self.assertTrue(location.strip())
            helpers.extend(re.findall(r"`([^`]+)`", names))
        self.assertCountEqual(helpers, list(SHIPPED))


class Components(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.games = host.registry()
        self.game = self.create("one")
        self.source = self.game / "src"
        self.local = self.home.data / "components"

    def create(self, chat):
        root = make_c_game(self.home.base, chat)
        record = self.games.upsert(str(root), engine="hermretro")
        self.games.bind(record["id"], chat, host.profile_identity())
        return root

    def call(self, action, chat="one", ok=True, **args):
        result = json.loads(component_tools.handle(action, args, session_id=chat))
        self.assertEqual(result.get("ok"), ok, result)
        return result

    def test_catalog_returns_short_summaries_then_one_batch_with_shared_dependencies(self):
        result = self.call("search")
        seen = set()
        while True:
            self.assertLess(len(json.dumps(result)), 850)
            self.assertFalse(seen & result["matches"].keys())
            seen.update(result["matches"])
            if "next" not in result:
                break
            self.assertEqual(result["next"], len(seen))
            result = self.call("search", offset=result["next"])
        self.assertEqual(seen, set(SHIPPED))
        self.assertEqual(set(self.call("search", query="collision")["matches"]), {"body", "impact", "overlap"})
        self.assertEqual(self.call("inspect", name="loop")["needs"], ["input"])
        before = (self.source / "main.c").read_bytes()
        installed = self.call("add", names=["loop", "tune", "input", "sound"])
        self.assertEqual(len(installed["added"]), 8)
        self.assertEqual((self.source / "main.c").read_bytes(), before)
        self.assertEqual(self.call("add", names=["loop"])["added"], [])
        self.call("remove", name="input", ok=False)
        self.call("remove", name="loop")
        self.assertEqual(self.call("list")["installed"]["input"], "clean")

    def test_names_only_browses_all_builtins_and_preserves_rank(self):
        names = self.call("search", namesOnly=True)
        self.assertNotIn("next", names)
        self.assertLess(len(json.dumps(names)), 650)
        self.assertCountEqual(names["names"], SHIPPED.keys())
        ranked = self.call("search", query="hitboxes shots waves")
        short = self.call("search", query="hitboxes shots waves", namesOnly=True)
        self.assertEqual(short["names"][:6], list(ranked["matches"]))
        self.call("search", namesOnly="yes", ok=False)

    def test_ranked_search_covers_different_mechanics_before_alternatives(self):
        for query, expected in (
            ("Wind steering, hazards, scoring and music", {"motion", "spawn", "score", "sound"}),
            ("Enemy waves, shots and hitboxes", {"spawn", "projectile", "overlap"}),
            ("I need a camera shake and cooldowns", {"shake", "countdown"}),
        ):
            with self.subTest(query=query):
                result = self.call("search", query=query)
                self.assertEqual(set(list(result["matches"])[: len(expected)]), expected)
                self.assertLess(len(json.dumps(result)), 400)
        self.assertEqual(self.call("list")["installed"], {})
        for query, expected in (("CAMERA", "camera"), ("hud-value", "hud_value"), ("invuln", "health")):
            self.assertEqual(next(iter(self.call("search", query=query)["matches"])), expected)
        self.assertEqual(self.call("search", query="a submarine with sonar")["matches"], {})
        for args in ({"offset": -1}, {"offset": True}, {"query": []}):
            self.call("search", ok=False, **args)

    def test_saved_world_and_its_dependents_keep_their_names_alongside_the_kit(self):
        self.local.mkdir(parents=True, exist_ok=True)
        for name, dependencies in (("world", []), ("castle", ["world"])):
            snapshot = {
                "files": {f"src/{name}.h": f"// local {name}"},
                "description": name,
                "dependencies": dependencies,
            }
            (self.local / f"{name}.json").write_text(json.dumps(snapshot))
        matches = self.call("search", query="world")["matches"]
        self.assertIn("world", matches)
        self.assertIn("kit:world", matches)
        self.assertEqual(self.call("inspect", name="world")["source"], "local")
        self.assertEqual(self.call("inspect", name="kit:world")["source"], "built-in")
        self.call("add", names=["castle", "kit:world"])
        self.assertEqual((self.source / "world.h").read_text(), "// local world")
        self.assertEqual(self.call("add", names=["castle"])["added"], [])
        self.call("remove", name="world", ok=False)
        self.call("remove", name="castle")
        self.call("remove", name="world")
        self.assertTrue((self.game / "art/gbworld.py").is_file())
        self.call("remove", name="kit:world")

    def test_ranked_pages_keep_local_exact_matches_and_all_alternatives(self):
        (self.source / "burst.c").write_text("// local implementation")
        self.call("save", name="burst", description="Custom enemy attack", files=["src/burst.c"])
        self.assertEqual(next(iter(self.call("search", query="burst")["matches"])), "burst")
        query = "enemy, collision, timers, jump and score"
        result = self.call("search", query=query)
        self.assertEqual(result["next"], 6)
        found = list(result["matches"])
        while "next" in result:
            result = self.call("search", query=query, offset=result["next"])
            self.assertLessEqual(len(result["matches"]), 6)
            found.extend(result["matches"])
        self.assertEqual(len(found), len(set(found)))
        self.assertTrue({"body", "impact", "overlap", "countdown", "burst", "score", "jump_window"} <= set(found))
        self.assertEqual(self.call("search", query=query, offset=len(found))["matches"], {})

    def test_gameplay_search_is_compact_and_each_piece_installs_independently(self):
        queries = {
            "terminal velocity": "motion",
            "coyote": "jump_window",
            "knockback": "impact",
            "frame timing": "animation",
            "direction": "facing",
            "damage": "health",
            "cooldown": "countdown",
            "pause": "states",
            "respawn": "checkpoint",
            "camera follow": "camera",
            "points": "score",
            "streak": "combo",
            "hud update": "hud_value",
            "free list": "pool",
            "hurtbox": "overlap",
            "bullet": "projectile",
            "patrol": "patrol",
            "flee": "pursuit",
            "spawner": "spawn",
            "loot": "pickup",
            "sparks": "particles",
            "camera shake": "shake",
            "blink": "flash",
            "hit stop": "hitstop",
            "palette cycling": "palette_cycle",
            "screen change": "transition",
            "easing": "tween",
            "dialogue": "typewriter",
            "navigation": "menu",
        }
        for query, name in queries.items():
            with self.subTest(name=name):
                self.assertIn(name, self.call("search", query=query)["matches"])
                info = self.call("inspect", name=name)
                self.assertLess(len(json.dumps(info)), 330)
                self.assertEqual(info["needs"], ["hud"] if name == "hud_value" else [])
                installed = self.call("add", names=[name])
                self.assertEqual(set(installed["use"]), {name, *info["needs"]})
                self.assertEqual(installed["issues"], [])
                self.call("remove", name=name)
        self.assertEqual(self.call("list")["installed"], {"hud": "clean"})

    def test_combining_and_customizing_motion_never_requires_the_example_loop(self):
        names = ["motion", "facing", "animation", "jump_window", "impact"]
        installed = self.call("add", names=names)
        self.assertLess(len(json.dumps(installed)), 760)
        self.assertEqual(set(installed["use"]), set(names))
        (self.source / "motion.c").write_text("// custom steering")
        self.call("save", name="drift", description="Custom steering", files=["src/motion.c", "src/motion.h"])
        other = self.create("two")
        self.call("add", chat="two", names=["drift", "camera"])
        self.assertEqual((other / "src/motion.c").read_text(), "// custom steering")
        self.assertFalse((other / "src/loop.c").exists())

    def test_edits_survive_add_remove_and_missing_files_can_be_repaired(self):
        preview = self.call("validate", names=["body", "save"])
        self.assertIn("src/body.c", preview["files"])
        self.assertEqual(len(preview["issues"]), 1)
        self.assertEqual(self.call("list")["installed"], {})
        self.assertFalse((self.source / "body.c").exists())
        self.call("add", names=["body", "save"])
        self.assertIn("saveKiB", self.call("validate")["issues"][0])
        (self.source / "body.c").write_text("// custom")
        (self.source / "body.h").unlink()
        self.assertEqual(self.call("list")["installed"]["body"], {"src/body.c": "edited", "src/body.h": "missing"})
        self.assertEqual(self.call("add", names=["body"])["added"], ["src/body.h"])
        self.call("remove", name="body", ok=False)
        self.assertEqual((self.source / "body.c").read_text(), "// custom")

    def test_references_and_untracked_files_prevent_mutations(self):
        (self.source / "tune.h").write_text("mine")
        self.call("add", names=["body", "tune"], ok=False)
        self.assertFalse((self.source / "sound.c").exists())
        self.call("add", names=["input"])
        for use in ('#include "input.h"', 'void player(void) { input_update(); }'):
            (self.source / "main.c").write_text(use)
            self.call("remove", name="input", ok=False)
        self.assertTrue((self.source / "input.c").exists())

    def test_local_snapshot_survives_edits_and_can_be_reused_by_another_game(self):
        other = self.create("two")
        self.call("add", names=["input"])
        path = self.source / "input.c"
        path.write_text("// faster")
        args = dict(name="fast", files=["src/input.c", "src/input.h"], description="Quick input")
        self.call("save", **args)
        path.write_text("// different")
        self.call("save", **args, ok=False)
        self.assertEqual(self.call("inspect", name="fast")["source"], "local")
        self.assertIn("fast", self.call("search", chat="two", query="quick")["matches"])
        self.call("add", chat="two", names=["fast"])
        self.assertEqual((other / "src/input.c").read_text(), "// faster")
        self.assertNotIn("fast", self.call("list")["installed"])
        self.assertFalse((other / "components").exists())
        self.call("add", chat="two", names=["input"], ok=False)
        self.call("remove", chat="two", name="fast")
        self.assertTrue((self.local / "fast.json").is_file())

    def test_local_dependencies_and_benchmark_separation(self):
        (self.source / "jump.c").write_text('#include "input.h"')
        args = dict(name="jump", files=["src/jump.c"], description="Jump", dependencies=["input"])
        self.call("save", **args)
        other = self.create("two")
        self.call("add", chat="two", names=["jump"])
        self.assertTrue((other / "src/input.c").is_file())
        with (
            patch.object(runs, "destination", return_value=str(self.game)),
            patch.object(runs, "workflow", return_value=("hermretro", True, 100)),
        ):
            self.assertNotIn("jump", self.call("search", query="jump")["matches"])
            self.call("inspect", name="jump", ok=False)
            self.call("save", **args, ok=False)
            self.call("add", names=["jump"], ok=False)

    def test_confined_paths_and_untrusted_receipts(self):
        outsider = self.home.base / "hidden.c"
        outsider.write_text("hidden")
        (self.source / "link.c").symlink_to(outsider)
        os.link(outsider, self.source / "alias.c")
        for path in ("src/../hidden.c", "src/link.c", "src/alias.c", "src/main.c", str(outsider)):
            self.call("save", name="escape", description="bad", files=[path], ok=False)
        self.call("inspect", name="../other", ok=False)
        self.call("add", names=["body"])
        receipt = self.game / ".hermretro/components.json"
        records = json.loads(receipt.read_text())
        records["body"]["files"]["../hidden.c"] = "a" * 64
        receipt.write_text(json.dumps(records))
        self.call("remove", name="body", ok=False)
        self.assertEqual(outsider.read_text(), "hidden")

    def test_other_engines_child_and_unbound_cannot_read_or_add(self):
        make_library_game(self.home, "Scratch", c=True, chat="scratch")
        host.on_subagent_start(parent_session_id="one", child_session_id="component-child")
        for chat in ("scratch", "component-child", "unbound"):
            self.call("search", chat=chat, ok=False)
            self.call("add", chat=chat, names=["input"], ok=False)

    def test_refused_mutations_and_linked_storage_never_publish(self):
        self.call("add", names=["input"])
        with patch.object(component_tools.plan_stages, "refusal", return_value="waiting"):
            self.call("add", names=["body"], ok=False)
            self.call("remove", name="input", ok=False)
            self.call("save", name="copy", files=["src/input.h"], description="header", ok=False)
        self.assertFalse((self.source / "body.c").exists())
        self.assertTrue((self.source / "input.h").exists())
        self.local.parent.mkdir(exist_ok=True, parents=True)
        self.local.symlink_to(self.source, target_is_directory=True)
        self.call("save", name="copy", files=["src/input.h"], description="header", ok=False)
        self.assertFalse((self.source / "copy.json").exists())

    def test_broken_or_cyclic_local_records_cannot_hide_or_change_shipped_code(self):
        self.local.mkdir(exist_ok=True, parents=True)
        (self.local / "bad.json").write_text("{")
        self.assertIn("body", self.call("search")["matches"])
        for first, second in (("a", "b"), ("b", "a")):
            (self.local / f"{first}.json").write_text(
                json.dumps({"description": "example", "files": {f"src/{first}.c": "example"}, "dependencies": [second]})
            )
        self.call("add", names=["input", "a"], ok=False)
        self.assertEqual(self.call("list")["installed"], {})

    def test_interrupted_install_rolls_back_its_copies(self):
        write = source_files.write

        def interrupted(path, *args):
            if path.name == "input.h":
                raise OSError("disk full")
            return write(path, *args)

        with patch.object(source_files, "write", interrupted):
            self.call("add", names=["input"], ok=False)
        self.assertFalse((self.source / "input.c").exists())
        self.assertEqual(self.call("list")["installed"], {})
