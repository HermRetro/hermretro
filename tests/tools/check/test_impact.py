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

from check.impact import dependencies
from check import cli, common, impact, paths as repo_paths, unit_shards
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
        self.assertNotIn("engine", page.checks)
        self.assertNotIn("macos", page.jobs)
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

    def test_release_contract_and_sdk_changes_require_integration_without_worker_sources(self):
        for name in ("backend/system/gb-contract/tools.json", "sdk/templates/arcade/player.json"):
            choice = self.choice(name)
            self.assertEqual(choice.parts, list(impact.PARTS))
            self.assertIn("engine", choice.checks)
            self.assertIn("macos", choice.jobs)

    def test_executable_guides_select_their_acceptance_parts(self):
        self.assertEqual(self.choice("skills/engine-authoring/SKILL.md").parts, ["compiler"])
        for page in ("event-cookbook", "shooting", "custom-scene-types"):
            self.assertEqual(self.choice(f"tests/engine/fixtures/authoring/{page}.md").parts, ["author"])
        self.assertEqual(self.choice("tests/engine/fixtures/authoring/gb-studio-sound.md").parts, ["author"])
        self.assertEqual(self.choice("skills/rom-debugging/references/plan-replay.md").parts, ["play"])
        focused = impact.select(self.root, set(), self.files, "emulator")
        self.assertEqual(focused.parts, ["author", "compiler", "repeat", "play"])

    def test_file_consumers_outside_the_import_graph(self):
        self.write("tests/backend/__init__.py")
        for name, module in (
            ("page/shared/art/providers/index.js", "setup.test_page_art"),
            ("art/providers/openai.png", "setup.test_page_art"),
            (".agents/skills/hermretro-dev-page/references/build-page.md", "assets.test_asset_versions"),
            ("skills/game-planning/templates/TEST-PLAN.md", "benchmark.test_driver_complete"),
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
        choice = self.choice("page/shared/player/keys.js", "player/frame-shim.js", "desktop/plugin.js")
        self.assertIn("player", choice.areas)
        self.assertIn("bundle", choice.checks)

    def test_acceptance_edit_keeps_the_complete_matrix_without_unrelated_capture_tests(self):
        alone = self.choice("tests/acceptance/checkpoints.py")
        self.assertIn("acceptance", alone.checks)
        self.assertEqual(alone.parts, list(impact.PARTS))

    def test_runtime_subscribers_and_skin_assets(self):
        for name in ("backend/setup/maintenance.py", "backend/broker/server.py", "backend/library/gateway/rpcs.py"):
            choice = self.choice(name)
            self.assertEqual(choice.parts, list(impact.PARTS))
            self.assertIsNone(choice.modules)
            self.assertIsNone(choice.page)
            self.assertIn("update", choice.jobs)
        skins = self.choice("player/skins/cloud/skin.webp")
        self.assertNotIn("macos", skins.jobs)
        self.assertNotIn("engine", self.choice("page/backgrounds/index.js").checks)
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
        self.write("tests/page/example.test.mjs", "// import() of a relative path")
        self.assertEqual(self.choice("tests/page/example.test.mjs").page, ["tests/page/example.test.mjs"])

    def test_computed_import_cannot_narrow(self):
        self.write("page/pages/build/new.js", "await import(target)")
        self.assertEqual(self.choice("page/pages/build/new.js").areas, ["full"])

    def test_reverse_import_widens_python_tests(self):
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
            args = SimpleNamespace(selection=SimpleNamespace(page=selected))
            with self.assertRaisesRegex(AssertionError, "FIX:"):
                common.test_files(args, "page", "*")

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
