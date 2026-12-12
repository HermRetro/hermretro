import sys
import unittest
from unittest import mock

from backend.system import paths
from backend.toolchain import first_run_store as store
from backend.toolchain import python_runtime
from tests.support import isolated_home


class PythonRuntime(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.python = self.base / "broker-python"
        self.python.write_bytes(b"original")

    def test_only_supported_broker_bases_are_candidates(self):
        runtime = mock.Mock(
            platform="linux",
            abiflags="",
            _base_executable=str(self.python),
            implementation=sys.implementation,
        )
        runtime.version_info = mock.MagicMock(releaselevel="final")
        with mock.patch.object(python_runtime, "sys", runtime):
            for version in ((3, 13), (3, 14)):
                runtime.version_info.__getitem__.return_value = version
                self.assertEqual(python_runtime.broker_python(), str(self.python))
            for key, value in (
                ("platform", "win32"),
                ("abiflags", "t"),
                ("_base_executable", "python3"),
                ("_base_executable", str(self.base / "missing")),
            ):
                with mock.patch.object(runtime, key, value):
                    self.assertIsNone(python_runtime.broker_python())
            runtime.version_info.__getitem__.return_value = (3, 12)
            self.assertIsNone(python_runtime.broker_python())

    def test_replacing_or_losing_the_base_invalidates_play_but_not_build(self):
        root = self.base / "tools"
        link = root / "toolchain/.local/pyboy-venv/bin/python"
        link.parent.mkdir(parents=True)
        link.symlink_to(self.python)
        with mock.patch.object(paths, "setup_root", return_value=root):
            build = store.tool_identity(build_only=True)
            original = store.tool_identity()
            self.python.rename(self.base / "old")
            missing = store.tool_identity()
            self.assertNotEqual(missing, original)
            self.assertEqual(build, store.tool_identity(build_only=True))
            self.python.write_bytes(b"replacement")
            self.assertNotEqual(store.tool_identity(), original)
            self.assertNotEqual(store.tool_identity(), missing)
            self.assertEqual(build, store.tool_identity(build_only=True))
