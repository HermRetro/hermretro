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
from tests.acceptance.fixture import RUN_SECONDS, toolchain_home
from tests.support import isolated_home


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
            (sys, "path", list(sys.path)),
        ):
            patch = mock.patch.object(target, name, value)
            patch.start()
            self.addCleanup(patch.stop)

    def suite_call(self, parts, *, ci=False):
        result = SimpleNamespace(returncode=0, stdout="PASS E1 one broker\n", stderr="")
        env = {"GITHUB_ACTIONS": "true"} if ci else {}
        with (
            mock.patch.object(acceptance, "acceptance_env", return_value=(env, self.home.base / "toolchain")),
            mock.patch.object(acceptance, "run", return_value=result) as local,
            mock.patch.object(acceptance.subprocess, "run", return_value=result) as actions,
        ):
            self.assertEqual(acceptance.check_acceptance(SimpleNamespace(part=parts)), "1 passed")
        return (actions if ci else local).call_args

    def suite_command(self, parts):
        return self.suite_call(parts).args[0]

    def test_only_runs_including_the_compiler_get_the_longer_deadline(self):
        for ci in (False, True):
            for parts in ([], ["compiler"], ["play", "compiler"], ["author"], ["repeat"], ["play"]):
                with self.subTest(ci=ci, parts=parts):
                    timeout = self.suite_call(parts, ci=ci).kwargs["timeout"]
                    if not parts or "compiler" in parts:
                        self.assertEqual(timeout, (85 if ci else 40) * 60)
                        self.assertLess(timeout, RUN_SECONDS)
                    else:
                        self.assertEqual(timeout, 30 * 60)

    def test_a_named_part_reaches_the_suite(self):
        self.assertEqual(
            self.suite_command(["play"]), [sys.executable, "tests/acceptance/broker_acceptance.py", "play"]
        )

    def test_with_no_part_named_the_suite_runs_whole(self):
        self.assertEqual(self.suite_command([])[1:], ["tests/acceptance/broker_acceptance.py"])

    def test_only_suites_with_engine_art_need_a_python_with_pillow(self):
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
                mock.patch.object(
                    acceptance, "run", side_effect=[prerequisite, prerequisite, FileNotFoundError("missing")]
                ),
                self.assertRaisesRegex(
                    AssertionError, rf"pyboy-venv/bin/python: missing\nFIX: {advice}.*prepare_toolchain"
                ),
            ):
                acceptance.check_acceptance(SimpleNamespace(part=["compiler"]))
