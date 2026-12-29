import ast
import os
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import acceptance, common, dev_toolchain, impact
from backend.system import paths
from tests.acceptance import c_games
from tests.acceptance.fixture import toolchain_home
from tests.support import isolated_home


class CompilerCoverage(unittest.TestCase):
    def test_each_v3_entry_runs_once_and_studio_has_its_own_result(self):
        with mock.patch.object(c_games, "_run_compiler_cases") as record:
            c_games.check_c_build(object())
        runs = [(call.args[1], call.args[3]) for call in record.call_args_list]
        self.assertEqual([key for key, _ in runs], ["CG1", "CG2", "CG3"])
        original, runtime, studio = [files for _, files in runs]
        self.assertTrue(runtime and studio)
        self.assertTrue(all(Path(path).name.startswith("c-v3-studio-") for path in studio))
        self.assertFalse(any(Path(path).name.startswith("c-v3-studio-") for path in runtime))
        all_v3 = [p.relative_to(ROOT).as_posix() for p in ROOT.glob("tests/engine/c-real/c-v3-*.test.mjs")]
        self.assertCountEqual(runtime + studio, all_v3)
        self.assertTrue(set(original).isdisjoint(all_v3))


class AcceptanceEnvironment(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        for name in ("HERMRETRO_DEPS_ROOT", "GB_STUDIO_SETUP_ROOT"):
            os.environ.pop(name, None)
        self.dev = self.home.base / "dev-deps"
        patch = mock.patch.object(dev_toolchain, "DEPS_ROOT", self.dev)
        patch.start()
        self.addCleanup(patch.stop)

    def test_relative_toolchain_folders_reach_the_suite_absolute(self):
        resolved = self.home.base / "deps"
        environ = {"HERMRETRO_DEPS_ROOT": "deps", "GB_STUDIO_SETUP_ROOT": "setup/toolchain"}
        with mock.patch.dict(os.environ, environ), mock.patch.object(paths, "DEPS_ROOT", resolved):
            env, toolchain = acceptance.acceptance_env(paths)
        self.assertEqual(env["HERMRETRO_DEPS_ROOT"], str(resolved))
        self.assertEqual(env["GB_STUDIO_SETUP_ROOT"], str(Path("setup/toolchain").absolute()))
        self.assertEqual(toolchain, Path("setup/toolchain"))
        self.assertEqual(env["TMPDIR"], common.short_tmp())

    def test_a_temporary_studio_preserves_the_installed_toolchain_without_a_deps_override(self):
        installed = self.home.home / ".cache" / "toolchain"
        self.assertEqual(paths.setup_root(), installed)
        with toolchain_home() as studio:
            self.assertNotEqual(studio.home, self.home.home)
            self.assertEqual(paths.deps_root(), studio.home / ".cache")
            self.assertEqual(paths.setup_root(), installed)
            self.assertEqual(os.environ["GB_STUDIO_SETUP_ROOT"], str(installed))
        self.assertNotIn("GB_STUDIO_SETUP_ROOT", os.environ)

    def test_temporary_studio_honours_a_separate_toolchain(self):
        with mock.patch.dict(os.environ, {"GB_STUDIO_SETUP_ROOT": "elsewhere"}), toolchain_home():
            self.assertEqual(paths.setup_root(), Path("elsewhere").absolute())

    def test_with_none_named_and_no_development_toolchain_the_installed_one_is_used(self):
        env, toolchain = acceptance.acceptance_env(paths)
        self.assertNotIn("HERMRETRO_DEPS_ROOT", env)
        self.assertNotIn("GB_STUDIO_SETUP_ROOT", env)
        self.assertEqual(toolchain, paths.setup_root())

    def test_with_none_named_the_development_toolchain_wins_when_there_is_one(self):
        (self.dev / "toolchain").mkdir(parents=True)
        env, toolchain = acceptance.acceptance_env(paths)
        self.assertEqual(env["HERMRETRO_DEPS_ROOT"], str(self.dev))
        self.assertEqual(toolchain, self.dev / "toolchain")

    def test_a_named_folder_wins_over_the_development_toolchain(self):
        (self.dev / "toolchain").mkdir(parents=True)
        with mock.patch.dict(os.environ, {"GB_STUDIO_SETUP_ROOT": "setup/toolchain"}):
            env, toolchain = acceptance.acceptance_env(paths)
        self.assertNotIn("HERMRETRO_DEPS_ROOT", env)
        self.assertEqual(toolchain, Path("setup/toolchain"))


class AcceptanceParts(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        (self.home.base / "toolchain").mkdir()
        for target, name, value in (
            (acceptance, "ROOT", self.home.base),
            (acceptance, "acceptance_env", lambda paths: ({}, self.home.base / "toolchain")),
            (sys, "path", list(sys.path)),
        ):
            patch = mock.patch.object(target, name, value)
            patch.start()
            self.addCleanup(patch.stop)

    def suite_command(self, parts):
        ran = mock.Mock(return_value=SimpleNamespace(returncode=0, stdout="PASS E1 one broker\n", stderr=""))
        with mock.patch.object(acceptance, "run", ran):
            self.assertEqual(acceptance.check_acceptance(SimpleNamespace(part=parts)), "1 passed")
        return ran.call_args.args[0]

    def test_a_named_part_reaches_the_suite(self):
        self.assertEqual(
            self.suite_command(["play"]), [sys.executable, "tests/acceptance/broker_acceptance.py", "play"]
        )

    def test_with_no_part_named_the_suite_runs_whole(self):
        self.assertEqual(self.suite_command([])[1:], ["tests/acceptance/broker_acceptance.py"])

    def test_only_suites_with_v2_art_need_a_python_with_pillow(self):
        prepared = self.home.base / "toolchain/toolchain/.local/pyboy-venv/bin/python"
        with mock.patch.object(acceptance.importlib.util, "find_spec", return_value=None):
            for parts in ([], ["compiler"], ["compiler", "play"]):
                self.assertEqual(self.suite_command(parts)[0], str(prepared))
            self.assertEqual(self.suite_command(["play"])[0], sys.executable)
        with mock.patch.object(acceptance.importlib.util, "find_spec", return_value=object()):
            self.assertEqual(self.suite_command(["compiler"])[0], sys.executable)

    def test_ci_names_every_part_of_the_suite(self):
        suite = ast.parse((ROOT / "tests/acceptance/broker_acceptance.py").read_text())
        parts = next(
            [key.value for key in node.value.keys]
            for node in suite.body
            if isinstance(node, ast.Assign) and node.targets[0].id == "PARTS"
        )
        self.assertCountEqual(impact.full("all acceptance groups").parts, parts)

    def test_a_missing_emulator_interpreter_reports_how_to_prepare_it(self):
        prerequisite = SimpleNamespace(returncode=0, stdout="", stderr="")
        for env, advice in (
            ({}, "check the interpreter"),
            ({"GB_STUDIO_SETUP_ROOT": "custom"}, "point GB_STUDIO_SETUP_ROOT at a complete toolchain or unset it"),
        ):
            with (
                self.subTest(env=env),
                mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "false"}),
                mock.patch.object(acceptance, "acceptance_env", return_value=(env, self.home.base / "toolchain")),
                mock.patch.object(acceptance.importlib.util, "find_spec", return_value=None),
                mock.patch.object(acceptance, "run", side_effect=[prerequisite, FileNotFoundError("missing")]),
                self.assertRaisesRegex(
                    AssertionError, rf"pyboy-venv/bin/python: missing\nFIX: {advice}.*prepare_toolchain"
                ),
            ):
                acceptance.check_acceptance(SimpleNamespace(part=["compiler"]))
