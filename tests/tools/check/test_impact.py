"""Selectors must cover the failures that a full run would catch, including across file boundaries."""

import io
import json
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from tests.support import commit_all, git

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import cli, common, dependencies, impact, paths as repo_paths, unit_shards
from tools.review import tier


class Impact(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.files = set()
        for path in (
            "tests/__init__.py",
            "tests/repo/__init__.py",
            "tests/repo/test_layout.py",
            "tests/engine/device/native-capture-session.test.mjs",
            "tests/engine/device-capture/native-client.test.mjs",
            "tests/engine/device-capture/native-replay.test.mjs",
            "tests/engine/emulator/emulator-play.test.mjs",
            "tests/engine/build/build.test.mjs",
            "tests/engine/engine-root.test.mjs",
            "tests/engine/shared.test.mjs",
            "tests/engine/imports.test.mjs",
            "tests/engine/project/c-game-project.test.mjs",
        ):
            self.write(path)

    def write(self, path, text=""):
        self.files.add(path)
        target = self.root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text)

    def choice(self, *names):
        for name in names:
            if name not in self.files:
                self.write(name)
        choice = impact.select(self.root, set(names), self.files)
        self.assertTrue({"scan", "credentials", "unit"} <= set(choice.checks))
        if choice.modules is not None:
            self.assertIn("tests.repo.test_layout", choice.modules)
        return choice

    def test_independent_groups_and_shared_boundaries(self):
        docs = self.choice("AGENTS.md")
        self.assertEqual(docs.jobs, ["unit", "scan"])
        page = self.choice("desktop/plugin.js", "page/pages/build/chat/store.js")
        self.assertIsNone(page.page)
        self.assertEqual(page.engine, [])
        self.assertNotIn("macos", page.jobs)
        capture = self.choice("engine/native/capture/macos/recorder.json", "engine/contract/manifest.json")
        self.assertIn("macos", capture.jobs)
        self.assertIn("tests/engine/device/native-capture-session.test.mjs", capture.engine)
        self.assertEqual(capture.parts, [])
        combined = self.choice("engine/scripts/emulator_worker/worker.py", "engine/src/device/native-capture-http.js")
        self.assertEqual(combined.parts, list(impact.PARTS))
        self.assertIn("tests/engine/emulator/emulator-play.test.mjs", combined.engine)
        self.assertIn("tests/engine/device/native-capture-session.test.mjs", combined.engine)
        self.assertEqual(self.choice("engine/src/build/build.js").parts, list(impact.PARTS))
        for name in (
            "plugin.yaml",
            "tools/ci/selection.py",
            "page/core/rpc-names.js",
            "engine/dist/server.js",
            "desktop/plugin.js",
            "new/area",
            ".github/workflows/ci.yml",
        ):
            self.assertEqual(self.choice(name).areas, ["full"], name)

    def test_capture_and_replay_select_consumer_checks(self):
        consumer = {
            "tests/engine/device/native-capture-session.test.mjs",
            "tests/engine/device-capture/native-client.test.mjs",
            "tests/engine/device-capture/native-replay.test.mjs",
        }
        for path in (
            "engine/native/capture/macos/recorder.json",
            "tests/engine/device/native-capture-session.test.mjs",
            "tools/engine/replay_capture.mjs",
            "tests/engine/device-capture/native-replay.test.mjs",
        ):
            with self.subTest(path=path):
                choice = self.choice(path)
                self.assertIn("macos", choice.jobs)
                self.assertEqual(set(choice.engine), consumer)
        self.assertTrue(consumer <= set(impact.select(self.root, set(), self.files, "capture").engine))
        self.files.remove("tests/engine/device-capture/native-replay.test.mjs")
        self.assertEqual(self.choice("engine/native/capture/macos/recorder.json").areas, ["full"])

    def test_every_engine_module_change_checks_paths_and_cycles(self):
        for folder in ("build", "device-capture", "emulator", "recording"):
            choice = self.choice(f"engine/src/{folder}/example.js")
            self.assertIn("tests/engine/imports.test.mjs", choice.engine)
            self.assertIn("tests/engine/engine-root.test.mjs", choice.engine)
            self.assertIn("tests/engine/shared.test.mjs", choice.engine)

    def test_engine_tests_keep_their_groups_by_their_own_names_in_any_folder(self):
        self.write("tests/engine/build/direct-player.test.mjs")
        compiler = self.choice("engine/src/build/build.js")
        self.assertIn("tests/engine/build/build.test.mjs", compiler.engine)
        self.assertNotIn("tests/engine/build/direct-player.test.mjs", compiler.engine)
        self.assertIn("tests/engine/build/direct-player.test.mjs", self.choice("player/web/index.html").engine)
        self.assertEqual(impact.area("tests/engine/device-capture/linux-helper/list.json"), "capture")
        self.assertEqual(impact.area("tests/engine/build/build.test.mjs"), "engine-tests")
        self.assertEqual(self.choice("tests/engine/c-real/c-art-real.test.mjs").parts, ["compiler"])

    def test_compiler_diagnostics_reach_the_agent_contract_test(self):
        for path in (
            "tests/backend/__init__.py",
            "tests/backend/library/__init__.py",
            "tests/backend/library/test_new_game_kind.py",
        ):
            self.write(path)
        choice = self.choice(
            "engine/src/build/c-diagnostics.js", "engine/dist/server.js", "engine/contract/manifest.json"
        )
        self.assertIn("tests.backend.library.test_new_game_kind", choice.modules)
        self.assertIn("tests/engine/shared.test.mjs", choice.engine)

    def test_real_compiler_tests_and_executable_guides_select_their_acceptance_parts(self):
        real = "tests/engine/c-real/c-pieces-real.test.mjs"
        self.assertEqual(self.choice(real).parts, ["compiler"])
        skill = self.choice("skills/c-game-development/templates/pieces/example.c")
        self.assertIn(real, skill.engine)
        self.assertEqual(skill.parts, ["compiler"])
        for page in ("event-cookbook", "shooting", "custom-scene-types"):
            self.assertEqual(self.choice(f"skills/game-development/references/{page}.md").parts, ["author"])
        self.assertEqual(self.choice("skills/rom-debugging/references/plan-replay.md").parts, ["play"])
        focused = impact.select(self.root, set(), self.files, "emulator")
        self.assertEqual(focused.parts, ["author", "compiler", "repeat", "play"])
        self.assertNotIn("tests/engine/device/native-capture-session.test.mjs", focused.engine)
        for worker in ("engine/src/recording/session.js", "engine/scripts/emulator_worker/worker.py"):
            self.assertEqual(self.choice(worker).parts, list(impact.PARTS))

    def test_file_consumers_outside_the_import_graph(self):
        self.write("tests/backend/__init__.py")
        for name, module in (
            ("page/shared/art/providers/index.js", "setup.test_page_art"),
            ("art/providers/openai.png", "setup.test_page_art"),
            (".agents/skills/hermretro-dev-page/references/build-page.md", "assets.test_asset_versions"),
            ("skills/game-planning/templates/TEST-PLAN.md", "benchmark.test_driver_complete"),
            ("tests/engine/c-real/c-sample-game-real.test.mjs", "hermes.test_c_game_skill"),
        ):
            self.write("tests/backend/" + module.split(".")[0] + "/__init__.py")
            self.write("tests/backend/" + module.replace(".", "/") + ".py")
            self.assertIn("tests.backend." + module, self.choice(name).modules)

    def test_focused_groups_keep_the_tests_that_left_the_library(self):
        self.write("tests/backend/__init__.py")
        for group, module in (
            ("capture", "device.test_flash_rules"),
            ("emulator", "benchmark.test_keep"),
            ("emulator", "game.test_play"),
        ):
            self.write("tests/backend/" + module.split(".")[0] + "/__init__.py")
            self.write("tests/backend/" + module.replace(".", "/") + ".py")
            self.assertIn("tests.backend." + module, impact.select(self.root, set(), self.files, group).modules)

    def test_shared_player_changes_rebuild_the_shim_and_keep_player_tests(self):
        self.write("tests/engine/web-annotations/player-view.test.mjs")
        choice = self.choice("page/shared/player/keys.js", "player/frame-shim.js", "desktop/plugin.js")
        self.assertIn("player", choice.areas)
        self.assertIn("bundle", choice.checks)
        self.assertIn("tests/engine/web-annotations/player-view.test.mjs", choice.engine)

    def test_acceptance_edit_keeps_the_complete_matrix_without_unrelated_capture_tests(self):
        alone = self.choice("tests/acceptance/checkpoints.py")
        self.assertIn("acceptance", alone.checks)
        self.assertEqual(alone.parts, list(impact.PARTS))
        choice = self.choice("engine/scripts/emulator_worker/worker.py", "tests/acceptance/checkpoints.py")
        self.assertEqual(choice.parts, list(impact.PARTS))
        self.assertNotIn("tests/engine/device/native-capture-session.test.mjs", choice.engine)
        self.assertIn("tests/engine/emulator/emulator-play.test.mjs", choice.engine)

    def test_runtime_subscribers_and_skin_assets(self):
        self.write("tests/engine/web-annotations/player-view.test.mjs")
        for name in ("backend/setup/maintenance.py", "backend/broker/server.py", "backend/library/gateway/rpcs.py"):
            choice = self.choice(name)
            self.assertEqual(choice.parts, list(impact.PARTS))
            self.assertIsNone(choice.modules)
            self.assertIsNone(choice.page)
            self.assertIn("update", choice.jobs)
        skins = self.choice("player/skins/cloud/skin.webp")
        self.assertIn("tests/engine/web-annotations/player-view.test.mjs", skins.engine)
        self.assertNotIn("macos", skins.jobs)
        self.assertEqual(self.choice("page/backgrounds/index.js").engine, [])
        for name in ("page/core/background.js", "page/app/background-layer.js"):
            self.assertEqual(impact.area(name), "backgrounds", name)

    def test_page_alias_literal_dynamic_import_and_reverse_reexport(self):
        self.write("page/shared/value.js")
        self.write("page/app/export.js", "export {value} from '#shared/value.js'")
        self.write("tests/page/value.test.mjs", "await import('#app/export.js')")
        users = dependencies.consumers(self.root, {"page/shared/value.js"}, self.files)
        self.assertIn("tests/page/value.test.mjs", users)
        self.assertEqual(self.choice("tests/page/value.test.mjs").page, ["tests/page/value.test.mjs"])

    def test_empty_import_example_in_comment_does_not_widen_the_suite(self):
        self.write("tests/engine/imports.test.mjs", "// import() of a relative path")
        self.assertEqual(self.choice("tests/engine/imports.test.mjs").engine, ["tests/engine/imports.test.mjs"])

    def test_computed_import_and_unavailable_group_cannot_narrow(self):
        self.write("engine/src/emulator/new.js", "await import(target)")
        self.assertEqual(self.choice("engine/src/emulator/new.js").areas, ["full"])
        self.files.remove("tests/engine/device/native-capture-session.test.mjs")
        self.assertEqual(self.choice("engine/native/capture/macos/recorder.json").areas, ["full"])

    def test_reverse_import_widens_engine_and_python_tests(self):
        self.write("engine/src/emulator/play.js")
        self.write("tests/engine/other.test.mjs", "import '../../engine/src/emulator/play.js'")
        self.assertIn("tests/engine/other.test.mjs", self.choice("engine/src/emulator/play.js").engine)
        self.write("tests/test_one.py", "import tests.test_two")
        self.write("tests/test_two.py", "from . import test_one")
        choice = self.choice("tests/test_one.py")
        self.assertIn("tests.test_one", choice.modules)
        self.assertIn("tests.test_two", choice.modules)

    def test_both_sides_of_rename_and_all_working_tree_layers(self):
        git(self.root, "init")
        self.write("README.md")
        commit_all(self.root, "base")
        git(self.root, "mv", "README.md", "AGENTS.md")
        git(self.root, "commit", "-m", "move")
        self.write("staged")
        git(self.root, "add", "staged")
        self.write("tests/repo/test_layout.py", "# unstaged")
        self.write("new\nname")
        self.assertEqual(
            impact.changes(self.root, "HEAD^"),
            {"README.md", "AGENTS.md", "staged", "tests/repo/test_layout.py", "new\nname"},
        )
        self.assertEqual(impact.changes(self.root, "HEAD^", False), {"README.md", "AGENTS.md"})
        self.assertEqual(impact.plan("HEAD^", root=self.root).areas, ["full"])
        self.assertEqual(impact.plan("missing", root=self.root).areas, ["full"])
        commit_all(self.root, "other")
        self.write("tests/test_added.py")
        self.assertIn("tests.test_added", impact.plan("HEAD", root=self.root).modules)

    def test_empty_and_stale_selections_cannot_pass_or_overwrite_times(self):
        for selected in ([], ["tests.gone"]):
            with patch.object(unit_shards, "save") as save:
                _, failure = unit_shards.run_suite(self.root, None, "/tmp", selected=selected)
                self.assertIn("FIX:", failure)
                save.assert_not_called()
            args = SimpleNamespace(selection=SimpleNamespace(engine=selected))
            with self.assertRaisesRegex(AssertionError, "FIX:"):
                common.test_files(args, "engine", "*")

    def test_affected_uses_the_plan_and_reports_selected_failure(self):
        plan = self.choice("tests/test_added.py")
        output = io.StringIO()

        def fail(args):
            self.assertIn("tests.test_added", args.selection.modules)
            raise AssertionError("selected failure")

        with patch.object(impact, "plan", return_value=plan), redirect_stdout(output):
            self.assertEqual(cli.main(["plan", "--json"]), 0)
            self.assertEqual(json.loads(output.getvalue())["modules"], plan.modules)
            checks = dict.fromkeys(plan.checks, lambda _: "ok")
            with (
                patch.dict(cli.CHECKS, {**checks, "unit": fail}),
                patch.object(cli.step_summary, "write"),
                patch.object(cli, "lint_tools_missing", return_value=[]),
            ):
                self.assertEqual(cli.main(["affected"]), 1)
            self.assertIn("selected failure", output.getvalue())

    def test_generated_registry_is_unified_across_impact_and_review_tier(self):
        self.assertEqual(set(tier.GENERATED), set(impact.GENERATED) | set(repo_paths.CONTRACT_GENERATED))
        self.assertEqual(set(repo_paths.GENERATED_FILES), set(tier.GENERATED))

    def test_cache_shipped_files_memoizes_within_scope_and_resets_outside(self):
        calls = 0

        def fake_list():
            nonlocal calls
            calls += 1
            return [f"file_{calls}.py"]

        with patch.object(common, "_list_shipped_files", side_effect=fake_list):
            with common.cache_shipped_files():
                first = common.shipped_files()
                second = common.shipped_files()
            third = common.shipped_files()
        self.assertEqual(first, ["file_1.py"])
        self.assertEqual(second, ["file_1.py"])
        self.assertEqual(third, ["file_2.py"])
        self.assertEqual(calls, 2)
