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
            (
                "hermes_cli/plugin_sdk/admission.py",
                'def sdk_issues(root): return ["private API"] if (root / "bad-sdk.py").exists() else []',
            ),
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
            ("hermes_cli/plugin_validate_core_override.py", "def core_override_findings(root): return []"),
            (
                "hermes_cli/plugin_validate_private_imports.py",
                "def private_import_findings(root): return []\ndef private_attribute_findings(root): return []",
            ),
            ("pm/environments.py", ENVIRONMENTS),
            # Starting Hermes can repair or update the install: the scan never does.
            ("hermes_bootstrap.py", "raise SystemExit('the scan started Hermes')\n"),
            ("recorded", ""),
        ):
            (self.source / name).parent.mkdir(parents=True, exist_ok=True)
            (self.source / name).write_text(text, encoding="utf-8")

    @unittest.skipUnless(sys.platform == "linux", "The catalog scan runs on Linux")
    def test_strict_admission_scans_installer_and_studio(self):
        (self.source / "recorded").write_text(str(self.environment()), encoding="utf-8")
        for root in (self.target, self.target / "skills"):
            with self.subTest(package=root.name):
                root.mkdir(exist_ok=True)
                marker = root / "bad-sdk.py"
                marker.touch()
                done = scan.run_scan(self.source, self.target)
                self.assertNotEqual(done.returncode, 0)
                self.assertIn(f"Marketplace Python SDK check failed in {root.name}: private API", done.stderr)
                marker.unlink()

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

    @unittest.skipUnless(sys.platform == "linux", "Marketplace checks run on Linux")
    def test_the_separate_integration_scan_reports_the_original_path(self):
        (self.source / "recorded").write_text(str(self.environment()), encoding="utf-8")
        (self.target / "tests/integration/hermes").mkdir(parents=True)
        (self.source / "hermes_cli/plugin_validate_private_imports.py").write_text(
            "def private_import_findings(root): return ['hermes/fixture.py:7 private.module'] if root.name == 'integration' else []\n"
            "def private_attribute_findings(root): return []\n"
        )
        done = scan.run_scan(self.source, self.target)
        self.assertEqual(done.returncode, 0, done.stderr)
        with self.assertRaisesRegex(AssertionError, "tests/integration/hermes/fixture.py:7 private.module"):
            scan.check_surfaces(json.loads(done.stdout)["surfaces"])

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

    @unittest.skipUnless(sys.platform == "linux", "Linux install scan")
    def test_isolated_scan_collects_all_three_reports(self):
        (self.source / "recorded").write_text(str(self.environment()))
        (self.source / "hermes_cli/plugin_validate_core_override.py").write_text(
            'def core_override_findings(root): return [root.name + " override"]'
        )
        (self.source / "hermes_cli/plugin_validate_private_imports.py").write_text(
            'def private_import_findings(root): return [root.name + " import"]\n'
            'def private_attribute_findings(root): return [root.name + " attribute"]\n'
            'def is_public_import(module, name): return False'
        )
        done = scan.run_scan(self.source, self.target)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(
            json.loads(done.stdout)["surfaces"],
            {"overrides": ["plugin override"], "imports": ["plugin import"], "attributes": ["plugin attribute"]},
        )

    @unittest.skipUnless(sys.platform == "linux", "Linux install scan")
    def test_public_promotions_are_advisory_and_deduplicated(self):
        (self.source / "recorded").write_text(str(self.environment()))
        classifier = self.source / "hermes_cli/plugin_validate_private_imports.py"
        classifier.write_text(
            classifier.read_text()
            + (
                "\ndef is_public_import(module, name):\n"
                "    return module == 'hermes_cli.gateway_client' and name in ('', 'connect_gateway')\n"
            )
        )
        done = scan.run_scan(self.source, self.target)
        self.assertEqual(done.returncode, 0, done.stderr)
        report = json.loads(done.stdout)["surfaces"]
        self.assertEqual(report["public"], ["hermes_cli.gateway_client", "hermes_cli.gateway_client.connect_gateway"])
        self.assertIn("now public", scan.check_surfaces(report))
        report["imports"].append("backend/hermes/api.py:10 hermes_cli.gateway_client.unreviewed")
        with self.assertRaisesRegex(AssertionError, "unreviewed private"):
            scan.check_surfaces(report)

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


class Rule9(unittest.TestCase):
    def check(self, *, overrides=(), imports=(), attributes=()):
        return scan.check_surfaces({"overrides": overrides, "imports": imports, "attributes": attributes})

    def test_public_alternatives_in_other_modules_or_with_new_names_are_only_candidates(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root / "hermes_cli/data/plugin_api.json"
            path.parent.mkdir(parents=True)
            exports = [
                "hermes_cli.config_effective:load_root_config",
                "hermes_cli.gateway_client:connect_gateway",
                "hermes_cli.plugins:catalog_metadata",
                "sdk:get_plugin_manager",
                "sdk:validate_plugin_dir",
                "sdk:unrelated",
            ]
            path.write_text(json.dumps({"groups": [{"entries": exports}]}))
            notice = scan.public_candidates(root, ["hermes_cli.gateway_client.connect_gateway"])
            self.assertEqual(notice, ". Review possible public replacements: " + ", ".join(exports[2:-1]))
            path.write_text("invalid")
            self.assertIn("unavailable", scan.public_candidates(root, []))

    def test_core_rebinding_always_fails(self):
        with self.assertRaisesRegex(AssertionError, "core override: .*backend/hermes/api.py:10"):
            self.check(overrides=["method (backend/hermes/api.py:10)"])

    def test_line_moves_and_newly_public_names_are_allowed(self):
        summary = self.check(
            imports=[
                "tests/integration/hermes/sdk_check.py:500 hermes_cli.plugins.get_plugin_manager",
                "tests/integration/hermes/discovery_check.py:21 hermes_yaml",
            ],
            attributes=["tests/integration/hermes/discovery_check.py:99 manager._discover_and_load_inner"],
        )
        self.assertIn("0 runtime, 0 tooling, 3 integration", summary)

    def test_new_moved_or_repeated_dependencies_need_review(self):
        known = "tests/integration/hermes/sdk_check.py:119 hermes_cli.plugins.get_plugin_manager"
        for site in (
            "backend/hermes/api.py:120 hermes_cli.profiles.new_name",
            "backend/hermes/api.py:120 hermes_cli.config_backend.write_config_key",
            "backend/hermes/api.py:120 hermes_cli.gateway_client.GatewayClientError",
            "backend/hermes/api.py:120 hermes_yaml",
            "tests/integration/hermes/discovery_check.py:120 hermes_cli.default_plugins.wait_out_other_pass",
            "backend/hermes/api.py:120 hermes_cli.default_plugins.wait_out_other_pass",
            "tests/integration/hermes/sdk_check.py:120 hermes_cli.plugins.get_plugin_manager",
            "unexpected format",
        ):
            with self.subTest(site=site), self.assertRaises(AssertionError) as caught:
                self.check(imports=[known, site])
            self.assertIn(site, str(caught.exception))
        with self.assertRaisesRegex(AssertionError, "manager._discover"):
            self.check(attributes=["backend/hermes/api.py:47 manager._discover_and_load_inner"])
