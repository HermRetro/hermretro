import errno
import hashlib
import io
import os
import subprocess
import tempfile
import unittest
import zipfile
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

from tests.tools.py.test_py_setup import load_setup


class RuffWheel(unittest.TestCase):
    def setUp(self):
        self.setup = tool = load_setup()
        root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(mock.patch.dict(os.environ, XDG_CACHE_HOME=str(root / "cache")))
        for name in ("CI", "GITHUB_ACTIONS"):
            os.environ.pop(name, None)
        tool.ROOT = root
        tool.REQUIREMENTS = root / "requirements.txt"
        tool.VENV = root / ".dev/py"
        tool.STAMP = tool.VENV / "requirements.sha256"
        tool.RUFF = tool.VENV / "bin/ruff"
        with io.BytesIO() as data:
            with zipfile.ZipFile(data, "w") as archive:
                archive.writestr("ruff-1.2.3.data/scripts/ruff", b"the binary")
                archive.writestr("../other", b"ignored")
            self.data = data.getvalue()
        self.sha = hashlib.sha256(self.data).hexdigest()
        self.pins = f"# test\nruff==1.2.3 \\\n    --hash=sha256:{self.sha}\n".encode()
        tool.REQUIREMENTS.write_bytes(self.pins)
        self.wheel = tool.cache_path(tool.wanted())
        self.wheel.parent.mkdir(parents=True)
        self.enterContext(redirect_stdout(io.StringIO()))

    def test_only_the_exact_ruff_pin_uses_the_cache(self):
        self.assertEqual(self.setup.wheel_pin(self.pins), ("1.2.3", {self.sha}))
        for other in [self.pins + b"another==2\n", b"ruff==1.2.3\n", self.pins.replace(b"ruff", b"other")]:
            self.assertIsNone(self.setup.wheel_pin(other))

    def test_verified_cli_only_and_second_setup_is_a_noop(self):
        self.wheel.write_bytes(self.data)
        version = subprocess.CompletedProcess([], 0, b"ruff 1.2.3\n")
        with mock.patch.object(subprocess, "run", return_value=version) as run:
            self.assertEqual(self.setup.main([]), 0)
            self.assertTrue(all(call.args[0] == [str(self.setup.RUFF), "--version"] for call in run.call_args_list))
            with mock.patch.object(self.setup, "restore", side_effect=AssertionError):
                self.assertEqual(self.setup.main([]), 0)
        self.assertEqual(self.setup.RUFF.read_bytes(), b"the binary")
        self.assertTrue(os.access(self.setup.RUFF, os.X_OK))
        self.assertFalse((self.setup.VENV / "other").exists())
        self.assertEqual(self.setup.STAMP.read_text().strip(), self.setup.wanted())

    def test_misses_do_not_run_an_unverified_executable(self):
        self.wheel.write_bytes(self.data)
        link = self.wheel.with_suffix(".link")
        link.symlink_to(self.wheel)
        with mock.patch.object(subprocess, "run", side_effect=AssertionError):
            self.assertFalse(self.setup.restore(link, "1.2.3", {self.sha}))
            self.assertFalse(self.setup.restore(self.wheel, "1.2.3", {"wrong"}))
            self.assertFalse(self.setup.restore(self.wheel, "1.2.4", {self.sha}))
            with mock.patch.object(self.setup, "MAX_WHEEL", len(self.data) - 1):
                self.assertFalse(self.setup.restore(self.wheel, "1.2.3", {self.sha}))
            self.wheel.write_bytes(b"invalid")
            self.assertFalse(self.setup.restore(self.wheel, "1.2.3", {hashlib.sha256(b"invalid").hexdigest()}))
        self.assertFalse(self.setup.RUFF.exists())

    def test_unusable_binary_rebuilds_a_clean_pip_environment(self):
        self.wheel.write_bytes(self.data)

        def failed_probe(cmd, **kwargs):
            self.assertEqual(self.setup.RUFF.read_bytes(), b"the binary")
            return subprocess.CompletedProcess(cmd, 1, b"")

        with (
            mock.patch.object(subprocess, "run", side_effect=failed_probe) as probe,
            mock.patch.object(self.setup, "install", return_value=1) as install,
            mock.patch.object(self.setup.venv.EnvBuilder, "_setup_pip") as bootstrap,
        ):
            self.assertEqual(self.setup.main([]), 1)
            probe.assert_called_once_with([str(self.setup.RUFF), "--version"], capture_output=True, timeout=30)
            bootstrap.assert_called_once()
            install.assert_called_once_with(self.wheel, self.pins)
        self.assertFalse(self.setup.RUFF.exists())
        self.assertFalse(self.setup.STAMP.exists())

    def test_full_disk_while_staging_the_requirements_explains_how_to_recover(self):
        with (
            mock.patch.object(self.setup.venv, "EnvBuilder"),
            mock.patch.object(tempfile, "TemporaryDirectory", side_effect=OSError(errno.ENOSPC, "no space")),
            redirect_stdout(io.StringIO()) as out,
        ):
            self.assertEqual(self.setup.main([]), 1)
        self.assertIn("free space", out.getvalue().split("FIX:", 1)[1])
        self.assertFalse(self.setup.STAMP.exists())

    def test_force_and_ci_use_pip_without_cache(self):
        for args, env in [(["--force"], {}), ([], {"CI": "true"}), ([], {"GITHUB_ACTIONS": "true"})]:
            with (
                mock.patch.dict(os.environ, env),
                mock.patch.object(self.setup, "restore", side_effect=AssertionError),
                mock.patch.object(self.setup.venv, "EnvBuilder"),
                mock.patch.object(self.setup, "install", return_value=1) as install,
            ):
                self.assertEqual(self.setup.main(args), 1)
                install.assert_called_once_with(None, self.pins)

    def test_pin_change_during_setup_cannot_stamp_the_old_binary_as_current(self):
        def change(*args):
            self.setup.REQUIREMENTS.write_bytes(self.pins + b"# changed\n")
            return True

        with mock.patch.object(self.setup, "restore", side_effect=change):
            self.assertEqual(self.setup.main([]), 1)
        self.assertFalse(self.setup.STAMP.exists())

    def test_pip_verifies_the_download_and_install_and_can_recover_from_a_download_failure(self):
        self.setup.VENV.mkdir(parents=True)

        def pip(cmd):
            self.assertIn("--require-hashes", cmd)
            self.assertIn("--only-binary=:all:", cmd)
            self.assertEqual(Path(cmd[cmd.index("-r") + 1]).read_bytes(), self.pins)
            if "download" in cmd:
                (Path(cmd[cmd.index("--dest") + 1]) / "ruff-test.whl").write_bytes(self.data)
            return subprocess.CompletedProcess(cmd, 0)

        with mock.patch.object(subprocess, "run", side_effect=pip) as run:
            self.assertEqual(self.setup.install(self.wheel, self.pins), 0)
            self.assertIn("--no-index", run.call_args.args[0])
        self.assertEqual(self.wheel.read_bytes(), self.data)
        failed = subprocess.CompletedProcess([], 1)
        with mock.patch.object(subprocess, "run", side_effect=[failed, subprocess.CompletedProcess([], 0)]) as run:
            self.assertEqual(self.setup.install(self.wheel, self.pins), 0)
            self.assertNotIn("--no-index", run.call_args.args[0])
