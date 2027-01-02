import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from tests.support import commit_all, git

ROOT = Path(__file__).resolve().parents[3]
SCRIPT = ROOT / "tools" / "ci" / "changes.py"
sys.path.insert(0, str(SCRIPT.parent))

import changes

START = {
    "plugin.yaml": "name: hermretro\nversion: 0.0.1\nrequires_hermes: 0.23.1\n",
    "docs/guide.md": "# Guide\n",
    "page/pages/games/view.js": "export const A = 1\n",
}


class Changes(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.repo = Path(temp.name)
        git(self.repo, "init", "--quiet")
        self.base = self.commit(START)

    def commit(self, files: dict) -> str:
        for name, text in files.items():
            (self.repo / name).parent.mkdir(parents=True, exist_ok=True)
            (self.repo / name).write_text(text)
        return commit_all(self.repo, "change")

    def select(self, files: dict, *args: str) -> str:
        self.commit(files)
        command = [sys.executable, "-I", str(SCRIPT), *args, self.base, "HEAD"]
        done = subprocess.run(command, cwd=self.repo, capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stderr)
        return done.stdout.strip()

    def engine(self, files: dict) -> str:
        return self.select(files)

    def hermes(self, files: dict) -> str:
        return self.select(files, "--hermes")

    def test_integration_checks_keep_the_full_install_and_engine_jobs(self):
        change = {"tests/integration/hermes/update_inside.py": "changed"}
        self.assertEqual(self.hermes(change), "hermes=full")
        self.assertEqual(self.engine({"tests/integration/hermes/update_inside.py": "changed again"}), "engine=true")

    def test_docs_and_tests_keep_the_scan_and_page_changes_keep_clean_installs(self):
        self.assertEqual(self.hermes({"page/app/README.md": "notes", "tests/repo/test_example.py": ""}), "hermes=scan")
        self.assertEqual(
            self.hermes(
                {"page/pages/games/view.js": "new", "desktop/plugin.js": "built", "tests/page/view.test.mjs": ""}
            ),
            "hermes=install",
        )
        self.assertEqual(self.hermes({"backend/library/core.py": ""}), "hermes=full")

    def test_harness_inputs_keep_clean_installs_without_authorizing_generated_outputs(self):
        for name in ("harness", "art-fixture", "sdk-stub"):
            self.base = git(self.repo, "rev-parse", "HEAD")
            self.assertEqual(self.hermes({f"tests/page/{name}.mjs": "changed"}), "hermes=install")
        self.assertEqual(self.hermes({"art/page.css": "stamp"}), "hermes=full")

    def test_generated_css_follows_only_eligible_page_sources(self):
        self.assertEqual(self.hermes({"art/page.css": "stamp"}), "hermes=full")
        self.assertEqual(
            self.hermes({"art/page.css": "next", "page/pages/games/view.js": "new", "desktop/plugin.js": "bundle"}),
            "hermes=install",
        )
        self.assertEqual(self.hermes({"backend/extra.py": "new"}), "hermes=full")

    def test_uncertain_inputs_and_shipped_contracts_keep_all_hermes_jobs(self):
        for name in (
            "desktop/plugin.js",
            "skills/game-development/SKILL.md",
            "plugin.yaml",
            "page/core/rpc-names.js",
            "page/core/tool-words.js",
            "page/frame/player.js",
            ".github/workflows/ci.yml",
            "unknown.md",
            "tests/multiple\nlines.py",
        ):
            with self.subTest(name=name):
                self.base = git(self.repo, "rev-parse", "HEAD")
                self.assertEqual(self.hermes({name: "changed"}), "hermes=full")

    def test_moves_and_links_in_otherwise_eligible_paths_keep_all_hermes_jobs(self):
        git(self.repo, "mv", "page/pages/games/view.js", "page/pages/games/other.js")
        self.assertEqual(self.hermes({}), "hermes=full")
        self.base = git(self.repo, "rev-parse", "HEAD")
        (self.repo / "README.md").symlink_to("docs/guide.md")
        self.assertEqual(self.hermes({}), "hermes=full")

    def bumped(self, text: str = "") -> dict:
        return {"plugin.yaml": START["plugin.yaml"].replace("0.0.1", "0.0.2") + text}

    def test_the_version_line_alone_skips_the_engine_run(self):
        self.assertEqual(self.engine(self.bumped()), "engine=false")

    def test_the_version_line_and_anything_more_needs_it(self):
        cases = {
            "another plugin.yaml line": self.bumped("license: MIT\n"),
            "another file": {**self.bumped(), "docs/guide.md": "# Guide, longer\n"},
            "plugin.yaml without the version": {"plugin.yaml": START["plugin.yaml"] + "license: MIT\n"},
        }
        for name, files in cases.items():
            with self.subTest(name):
                self.setUp()
                self.assertEqual(self.engine(files), "engine=true")

    def test_paths_outside_the_engine_s_reach_skip_it(self):
        self.assertEqual(self.engine({"docs/guide.md": "# Guide, longer\n"}), "engine=false")
        self.setUp()
        self.assertEqual(self.engine({"page/pages/games/view.js": "export const A = 2\n"}), "engine=false")

    def test_a_pull_request_needs_it_for_what_the_engine_run_covers(self):
        for name in (
            "sdk/templates/arcade/worker.mjs",
            "tools/engine/test_package.py",
            "backend/library/core.py",
            "player/web/index.html",
            "profile/SOUL.md",
            "tests/acceptance/studio.py",
            "tools/check.py",
            "tools/ci/prepare_toolchain.py",
            ".github/workflows/integration.yml",
            ".github/actions/hermes/action.yml",
        ):
            with self.subTest(name):
                self.setUp()
                self.assertEqual(self.engine({name: "changed\n"}), "engine=true")

    def test_a_moved_file_counts_under_its_old_path_too(self):
        self.base = self.commit({"backend/library/core.py": "VALUE = 1\n"})
        (self.repo / "docs/moved").mkdir(parents=True)
        git(self.repo, "mv", "backend/library/core.py", "docs/moved/core.py")
        self.assertEqual(self.engine({}), "engine=true")

    def test_comparison_follows_linux_partition_and_coverage(self):
        for name, expected in (
            ("tests/acceptance/broker_acceptance.py", True),
            ("tests/acceptance/fixture.py", True),
            ("tools/ci/acceptance_ids.json", True),
            ("tools/ci/coverage_ids.py", True),
            ("tools/check/acceptance.py", True),
            ("tools/check/cli.py", True),
            ("tools/ci/changes.py", True),
            (".github/workflows/integration.yml", True),
            (".github/workflows/ci.yml", True),
            (".github/workflows/release.yml", False),
            ("tools/ci/release_gate.py", False),
            ("tests/acceptance/progress.py", False),
            (".github/actions/toolchain/action.yml", False),
            ("tools/ci/performance.py", False),
            ("tests/acceptance/watches.py", False),
        ):
            with self.subTest(name=name):
                self.assertEqual(changes.needs_comparison(["README.md", name]), expected)
                self.assertTrue(changes.ENGINE.match(name))

    def test_comparison_uses_both_sides_of_moves_and_requires_a_real_base(self):
        path = "tests/acceptance/fixture.py"
        self.commit({path: "value = 1\n"})
        git(self.repo, "mv", path, "tests/acceptance/helper.py")
        self.commit({})
        for base, expected in (("HEAD^1", "compare=true"), ("0" * 40, "")):
            command = [sys.executable, "-I", str(SCRIPT), "--compare", base, "HEAD"]
            done = subprocess.run(command, cwd=self.repo, capture_output=True, text=True)
            self.assertEqual(done.returncode == 0, bool(expected), done.stderr)
            self.assertEqual(done.stdout.strip(), expected)

    def test_only_one_version_line_out_and_one_in_counts(self):
        bump = "--- a/plugin.yaml\n+++ b/plugin.yaml\n@@ -2 +2 @@\n-version: 0.0.1\n+version: 0.0.2\n"
        self.assertTrue(changes.only_version_line(bump))
        self.assertFalse(changes.only_version_line(bump + "@@ -5,0 +6 @@\n+license: MIT\n"))
        self.assertFalse(changes.only_version_line(bump.replace("+version: 0.0.2", "+license: MIT")))
        self.assertFalse(changes.only_version_line(""))

    def test_a_missing_revision_fails_instead_of_deciding(self):
        command = [sys.executable, "-I", str(SCRIPT), self.base, "0" * 40]
        done = subprocess.run(command, cwd=self.repo, capture_output=True, text=True)
        self.assertNotEqual(done.returncode, 0)
        self.assertEqual(done.stdout, "", "nothing for $GITHUB_OUTPUT")
        self.assertIn("FIX:", done.stderr)
