import io
import os
import subprocess
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

from tests.support import isolated_home

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools" / "ci"))

import desktop_install_check as desktop
import studio_check


class DesktopInstall(unittest.TestCase):
    def setUp(self):
        isolated_home(self)

    def test_profile_creation_keeps_studio_only_modules_out_of_the_installer(self):
        with patch.object(studio_check, "sys") as interpreter:
            interpreter.modules = {"example.backend.setup": object(), "example.backend.setup.first_run": object()}
            self.assertEqual(studio_check.installer_modules(), 2)
            for name in ("library", "publish", "hermes.host"):
                with patch.dict(interpreter.modules, {f"example.backend.{name}": object()}):
                    with self.assertRaisesRegex(SystemExit, "studio-only"):
                        studio_check.installer_modules()

    def test_studio_startup_defers_implementations_in_its_own_namespace(self):
        with patch.object(studio_check, "module") as module, patch.object(studio_check, "sys") as interpreter:
            module.return_value.__name__ = "example.backend.system.paths"
            interpreter.modules = {
                "example.backend.system.paths": object(),
                "example.backend.library.gateway.tools": object(),
                "other.backend.player.server": object(),
            }
            self.assertEqual(studio_check.startup_modules(), 2)
            for name in (
                "player.server",
                "history.rpcs",
                "publish.gateway.export_game",
                "contributions.service",
                "hermes.catalog",
                "library.gateway.project_script",
                "build.gateway.playtest_tools",
                "build.gateway.report_tools",
            ):
                with self.subTest(name=name), patch.dict(interpreter.modules, {f"example.backend.{name}": object()}):
                    with self.assertRaisesRegex(SystemExit, "before first use"):
                        studio_check.startup_modules()

    def test_diagnostic_reopens_the_same_game_again_in_a_fresh_uninstrumented_process(self):
        for trace in (False, True):
            with (
                self.subTest(trace=trace),
                patch.dict(os.environ, {"HERMRETRO_TEST_TRACE": "1"} if trace else {}, clear=True),
                patch.object(studio_check, "TRACE", trace),
                patch.object(studio_check, "measure") as measure,
                patch.object(subprocess, "run") as run,
                patch("builtins.print"),
            ):
                studio_check.exercise_studio(25, "fresh")
                play, *reopens = run.call_args_list
                self.assertEqual(play.args[0][-2:], ["play", "fresh"])
                self.assertEqual(len(reopens), 2 if trace else 1)
                self.assertEqual(measure.call_count, len(reopens))
                for i, launch in enumerate(reopens):
                    env = launch.kwargs["env"]
                    self.assertEqual(launch.args[0][-2:], ["reopen", "fresh"])
                    self.assertTrue(launch.kwargs["check"])
                    self.assertEqual(env["HERMES_HOME"], play.kwargs["env"]["HERMES_HOME"])
                    self.assertIn("HERMRETRO_TEST_OPENED", env)
                    self.assertEqual("HERMRETRO_TEST_TRACE" in env, trace and i == 0)
                    self.assertEqual(measure.call_args_list[i].args[0], "reopen saved game")

    def test_preflight_is_explicit_and_uses_the_disposable_home(self):
        with patch.object(subprocess, "run") as run:
            self.assertEqual(desktop.main(["--studio", "--preflight", "--warm-welcome"]), 0)
        review, studio = run.call_args_list
        self.assertEqual(review.kwargs["env"]["HERMRETRO_TEST_DESKTOP_PREFLIGHT"], "1")
        self.assertEqual(studio.kwargs["env"]["HERMRETRO_TEST_WARM_WELCOME"], "1")
        self.assertEqual(review.kwargs["cwd"], studio.kwargs["cwd"])
        self.assertEqual(review.kwargs["env"]["HOME"], str(studio.kwargs["cwd"]))

    def test_initialized_home_and_tracing_are_explicit(self):
        flags = ["--studio", "--existing-home", "--warm-welcome"]
        if hasattr(sys, "monitoring"):
            flags.append("--trace-activation")
        with patch.object(subprocess, "run") as run:
            self.assertEqual(desktop.main(flags), 0)
        review, studio = run.call_args_list
        self.assertEqual(review.kwargs["env"]["HERMRETRO_TEST_INITIALIZED"], "1")
        self.assertIn("HERMRETRO_TEST_START", review.kwargs["env"])
        self.assertNotIn("HERMRETRO_TEST_DESKTOP_PREFLIGHT", review.kwargs["env"])
        self.assertEqual("HERMRETRO_TEST_TRACE" in studio.kwargs["env"], hasattr(sys, "monitoring"))
        with patch("sys.stderr", new_callable=io.StringIO), patch.object(subprocess, "run") as run:
            for args in (["--existing-home"], ["--studio", "--existing-home", "--preflight"], ["--trace-activation"]):
                with self.assertRaises(SystemExit):
                    desktop.main(args)
            run.assert_not_called()

    def test_public_link_runs_anonymously_outside_the_checkout(self):
        inherited = {
            "GH_TOKEN": "unused",
            "GIT_CONFIG_COUNT": "1",
            "GIT_ASKPASS": "unused",
            "SSH_AUTH_SOCK": "unused",
            "HERMRETRO_HOME": "unused",
            "HERMRETRO_EVERY_PROFILE": "1",
            "HERMRETRO_TEST_DESKTOP_PREFLIGHT": "1",
            "HERMRETRO_TEST_INITIALIZED": "1",
            "HERMRETRO_TEST_TRACE": "1",
        }
        with patch.dict(os.environ, inherited), patch.object(subprocess, "run") as run:
            self.assertEqual(desktop.main(["--github"]), 0)
        args, options = run.call_args
        self.assertEqual(args[0][-1], "https://github.com/HermRetro/hermretro")
        work, env = options["cwd"], options["env"]
        self.assertFalse(work.is_relative_to(ROOT))
        self.assertEqual(env["HOME"], str(work))
        self.assertEqual(env["HERMES_HOME"], str(work / ".hermes"))
        self.assertEqual(env["GIT_CONFIG_GLOBAL"], os.devnull)
        self.assertEqual(env["GIT_CONFIG_NOSYSTEM"], "1")
        self.assertEqual(env["GIT_TERMINAL_PROMPT"], "0")
        self.assertFalse(inherited.keys() & env.keys())
        self.assertEqual(options["stdin"], subprocess.DEVNULL)
        self.assertTrue(options["check"])

    def test_failed_temporary_home_reports_the_operation_and_a_fix(self):
        with (
            patch.object(desktop.tempfile, "TemporaryDirectory", side_effect=OSError("no space in /tmp")),
            patch("sys.stderr", new_callable=io.StringIO) as errors,
        ):
            self.assertEqual(desktop.main([]), 1)
        self.assertIn("no space in /tmp\nFIX:", errors.getvalue())

    def test_candidate_uses_the_worktree_and_propagates_failure(self):
        def fail(command, *, cwd, **kwargs):
            repo = cwd / "hermretro"
            self.assertEqual(command[-1], repo.as_uri())
            self.assertEqual(repo.resolve(), ROOT)
            raise subprocess.CalledProcessError(1, command)

        with (
            patch.object(subprocess, "run", side_effect=fail),
            patch("sys.stderr", new_callable=io.StringIO) as errors,
        ):
            self.assertEqual(desktop.main([]), 1)
        self.assertIn("FIX:", errors.getvalue())

    def test_rc_uses_an_anonymous_tag_clone_and_pins_desktop_review(self):
        sha = "a" * 40
        with patch.object(subprocess, "run") as run:
            self.assertEqual(desktop.main(["--tag", "v87.43.17-rc.1", "--expected-sha", sha]), 0)
        clone, check = run.call_args_list
        self.assertEqual(
            clone.args[0], ["git", "clone", "--depth=1", "--branch", "v87.43.17-rc.1", desktop.PUBLIC, "hermretro"]
        )
        self.assertEqual(clone.kwargs["env"], check.kwargs["env"])
        self.assertEqual(check.args[0][-2:], [(clone.kwargs["cwd"] / "hermretro").as_uri(), sha])

    def test_public_probe_must_match_the_promoted_sha(self):
        sha = "b" * 40
        with patch.object(subprocess, "run") as run:
            self.assertEqual(desktop.main(["--github", "--expected-sha", sha]), 0)
        self.assertEqual(run.call_args.args[0][-2:], [desktop.PUBLIC, sha])

    def test_retry_preserves_revision_and_studio_mode(self):
        args = ["--studio", "--expected-sha", "f" * 40]
        with (
            patch.object(desktop, "check", side_effect=OSError("failed")),
            patch("sys.stderr", new_callable=io.StringIO) as errors,
        ):
            self.assertEqual(desktop.main(args), 1)
        self.assertIn(" ".join(args), errors.getvalue())
