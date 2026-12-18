import json
import sys
import tempfile
import unittest
import venv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import scan

# A scanner that needs a package only Hermes's environment has, as Hermes 1.0's does.
GUARD = """
import scanner_package
from types import SimpleNamespace
def scan_plugin(target):
    return SimpleNamespace(verdict=scanner_package.VERDICT, findings=[])
"""
CATALOG = """
from pathlib import Path
class EntryRejected(Exception):
    pass
def _check_self_updater(root):
    if (Path(root) / "updater.mjs").exists():
        raise EntryRejected("updater.mjs")
"""
# What the scan reads of Hermes's package manager: the home that owns the checkout when it is not the active one, and
# the environment recorded there for this install, if any.
ENVIRONMENTS = """
import os
from pathlib import Path
def owning_home_root(root):
    return root / "owner" if (root / "owner").is_dir() else None
def committed_venv(root):
    owner = root / "owner"
    recorded = (owner if os.environ.get("HERMES_HOME") == str(owner) else root) / "recorded"
    if recorded.read_text() == "broken":
        raise RuntimeError("cannot read dependency environment")
    return Path(recorded.read_text()) if recorded.read_text() else None
def venv_python(environment):
    return environment / "bin" / "python"
"""


class ScannerPython(unittest.TestCase):
    def setUp(self):
        self.source = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.target = self.source / "plugin"
        self.target.mkdir()
        for name, text in (
            ("tools/plugin_guard.py", GUARD),
            ("scripts/scan_plugin_payloads.py", "def scan(root): return []"),
            ("scripts/ci/catalog_validate_pinned_entries.py", CATALOG),
            (
                "hermes_cli/plugin_validate_desktop.py",
                """
from pathlib import Path
def desktop_review_findings():
    pass
def desktop_surface_hits(root, findings=None):
    return ["private markup"] if findings and (Path(root) / "private.js").exists() else []
""",
            ),
            ("pm/environments.py", ENVIRONMENTS),
            # Starting Hermes can repair or update the install: the scan never does.
            ("hermes_bootstrap.py", "raise SystemExit('the scan started Hermes')\n"),
            ("recorded", ""),
        ):
            (self.source / name).parent.mkdir(parents=True, exist_ok=True)
            (self.source / name).write_text(text, encoding="utf-8")

    def environment(self) -> Path:
        environment = self.source / "environment"
        venv.create(environment)
        packages = next(environment.glob("lib/python*/site-packages"))
        (packages / "scanner_package.py").write_text("VERDICT = 'safe'\n", encoding="utf-8")
        return environment

    def assert_scanned_in(self, environment: Path):
        self.assertEqual(scan.scanner_python(self.source), str(environment / "bin" / "python"))
        done = scan.run_scan(self.source, self.target)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(json.loads(done.stdout)["verdict"], "safe")

    @unittest.skipUnless(sys.platform == "linux", "Hermes catalog CI requires GNU grep and xargs")
    def test_marketplace_rejection_blocks_an_otherwise_safe_plugin(self):
        (self.source / "recorded").write_text(str(self.environment()), encoding="utf-8")
        (self.target / "updater.mjs").touch()
        done = scan.run_scan(self.source, self.target)
        self.assertNotEqual(done.returncode, 0)
        self.assertIn("Marketplace self-updater check failed: updater.mjs", done.stderr)

    @unittest.skipUnless(sys.platform == "linux", "Hermes catalog CI requires GNU grep and xargs")
    def test_desktop_review_warnings_block_a_regression(self):
        (self.source / "recorded").write_text(str(self.environment()), encoding="utf-8")
        (self.target / "private.js").touch()
        done = scan.run_scan(self.source, self.target)
        self.assertNotEqual(done.returncode, 0)
        self.assertIn("Marketplace Desktop SDK check failed: private markup", done.stderr)

    def test_an_installed_hermes_is_scanned_in_its_recorded_environment(self):
        environment = self.environment()
        (self.source / "recorded").write_text(str(environment), encoding="utf-8")
        self.assert_scanned_in(environment)

    def test_a_checkout_another_home_owns_is_scanned_in_the_environment_recorded_there(self):
        environment = self.environment()
        (self.source / "owner").mkdir()
        (self.source / "owner" / "recorded").write_text(str(environment), encoding="utf-8")
        self.assert_scanned_in(environment)

    def test_a_recorded_python_that_cannot_start_says_how_to_fix_it(self):
        (self.source / "recorded").write_text(str(self.source / "gone"), encoding="utf-8")
        with self.assertRaisesRegex(AssertionError, r"gone/bin/python'\nFIX: "):
            scan.run_scan(self.source, self.target)

    def test_a_checkout_with_no_recorded_environment_is_scanned_with_this_python(self):
        self.assertEqual(scan.scanner_python(self.source), sys.executable)
        self.assertIn("No module named 'scanner_package'", scan.run_scan(self.source, self.target).stderr)

    def test_a_checkout_older_than_the_package_manager_is_scanned_with_this_python(self):
        (self.source / "pm" / "environments.py").unlink()
        self.assertEqual(scan.scanner_python(self.source), sys.executable)

    def test_an_environment_that_cannot_be_read_says_how_to_fix_it(self):
        (self.source / "recorded").write_text("broken", encoding="utf-8")
        with self.assertRaisesRegex(AssertionError, r"cannot read dependency environment\nFIX: "):
            scan.scanner_python(self.source)
