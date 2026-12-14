"""Tests mirror the code: tests/backend/<feature>/ holds the tests of backend/<feature>/, and tests/engine/<part>/ those
of the engine's part.

- Every feature folder (backend/<feature>/ with an __init__.py) has tests/backend/<feature>/ with an __init__.py,
  and every folder there is a feature.
- Every file the unit run could discover (test*.py) under tests/backend/ sits in a feature's folder, in packages all
  the way down.
- Each test file in tests/backend/<feature>/ refers to its own feature: it imports backend.<feature> (or a module of
  it), names it in a string (a patch target, code a child process runs), or does either through a helper module of
  its own folder (tests.backend.<feature>.<helper>). A test of several features sits with the one whose behaviour it
  asserts.
- Every test under tests/engine/ (*.test.mjs, test*.py) sits one folder deep, in a domain of engine/src/ or a folder
  ENGINE_FOLDERS names with why, or at the top when it tests the engine as a whole: a module at the top of engine/src/,
  or a rule ENGINE_TOP names. A folder holding Python tests is a package.
"""

import ast
import re
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ENGINE_FOLDERS = {
    "scripts": "engine/scripts/: setup, the doctor and the emulator worker",
    "contract": "engine/contract/: the tool contracts",
    "c-real": "the C games the real toolchain builds and plays, one suite (tests/acceptance/c_games.py)",
}
ENGINE_TOP = {
    "imports.test.mjs": "no import cycles in engine/src/",
    "shared.test.mjs": "every module's use of engine/src/shared/",
}


def mentions(path: Path) -> tuple[set[str], set[str]]:
    """(the backend features the file refers to, the tests.backend modules it imports)."""
    features, helpers = set(), set()
    for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            features |= set(re.findall(r"\bbackend\.(\w+)", node.value))
            continue
        if isinstance(node, ast.Import):
            names = [alias.name for alias in node.names]
        elif isinstance(node, ast.ImportFrom) and not node.level and node.module:
            names = [node.module, *(f"{node.module}.{alias.name}" for alias in node.names)]
        else:
            continue
        for parts in (name.split(".") for name in names):
            if parts[0] == "backend" and len(parts) > 1:
                features.add(parts[1])
            elif parts[:2] == ["tests", "backend"]:
                helpers.add(Path(*parts).with_suffix(".py"))
    return features, helpers


def refers(root: Path, folder: Path, path: Path, feature: str, seen: set[Path]) -> bool:
    features, helpers = mentions(path)
    if feature in features:
        return True
    for helper in sorted(root / name for name in helpers):
        if helper.parent == folder and helper not in seen and helper.is_file():
            seen.add(helper)
            if refers(root, folder, helper, feature, seen):
                return True
    return False


def check(root: Path) -> list[str]:
    features = sorted(p.name for p in (root / "backend").iterdir() if (p / "__init__.py").is_file())
    tests = root / "tests" / "backend"
    folders = sorted(p.name for p in tests.iterdir() if p.is_dir() and p.name != "__pycache__")
    problems = (
        [] if (tests / "__init__.py").is_file() else ["tests/backend/ has no __init__.py, so the unit run skips it"]
    )
    problems += [f"backend/{name}/ has no tests/backend/{name}/" for name in features if name not in folders]
    problems += [
        f"tests/backend/{name}/ is not a feature: there is no backend/{name}/"
        for name in folders
        if name not in features
    ]
    problems += [
        f"tests/backend/{name}/ has no __init__.py, so the unit run skips its tests"
        for name in folders
        if not (tests / name / "__init__.py").is_file()
    ]
    for path in sorted(tests.rglob("test*.py")):
        shown = path.relative_to(root)
        name, *inside = path.relative_to(tests).parts
        if not inside:
            problems.append(f"{shown} sits outside a feature's folder")
        elif any(not (folder / "__init__.py").is_file() for folder in path.parents if tests / name in folder.parents):
            problems.append(f"{shown} is in a folder without __init__.py, so the unit run skips it")
        elif not refers(root, tests / name, path, name, set()):
            problems.append(f"{shown} does not refer to backend.{name}")
    return problems


def engine_check(root: Path) -> list[str]:
    tests = root / "tests" / "engine"
    domains = {p.name for p in (root / "engine" / "src").iterdir() if p.is_dir()}
    problems = (
        [] if (tests / "__init__.py").is_file() else ["tests/engine/ has no __init__.py, so the unit run skips it"]
    )
    for path in sorted([*tests.rglob("*.test.mjs"), *tests.rglob("test*.py")]):
        shown = path.relative_to(root)
        *folders, name = path.relative_to(tests).parts
        if not folders:
            whole = name in ENGINE_TOP or (root / "engine" / "src" / name.replace(".test.mjs", ".js")).is_file()
            if not whole:
                problems.append(f"{shown} sits at the top of tests/engine/, which holds tests of the engine as a whole")
        elif len(folders) > 1:
            problems.append(f"{shown} sits more than one folder deep in tests/engine/")
        elif folders[0] not in domains and folders[0] not in ENGINE_FOLDERS:
            problems.append(f"{shown} is in tests/engine/{folders[0]}/, which is no part of the engine")
        elif name.endswith(".py") and not (path.parent / "__init__.py").is_file():
            problems.append(f"{shown} is in a folder without __init__.py, so the unit run skips it")
    return problems


ENGINE_FIX = (
    "FIX: git mv each test, with a helper or expected-copy folder only its tests use, to tests/engine/<the part of the "
    "engine whose behaviour it asserts>/ (a folder of engine/src/, or one ENGINE_FOLDERS in tests/repo/"
    "test_tests_mirror.py names with why), point its relative paths one folder deeper, give a folder of Python tests an "
    "empty __init__.py, and update tools/check/impact.py where it names the old path"
)


FIX = (
    "FIX: move each test file to tests/backend/<the feature whose behaviour it asserts>/ (git mv; its module name "
    "changes, so update tools/check/impact.py if it names it), and give a feature "
    "without tests its folder with an empty __init__.py"
)


class TestsMirror(unittest.TestCase):
    def test_each_feature_has_its_tests_folder_and_each_test_imports_its_feature(self):
        problems = check(ROOT)
        self.assertEqual(problems, [], "\n  ".join(["", *problems, FIX]))

    def test_the_check_bites(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for feature in ("game", "runs", "library"):
                (root / "backend" / feature).mkdir(parents=True)
                (root / "backend" / feature / "__init__.py").write_text("")
            files = {
                "tests/__init__.py": "",
                "tests/backend/game/__init__.py": "",
                "tests/backend/catalog/__init__.py": "",
                "tests/backend/test_loose.py": "from backend.game import project\n",
                "tests/backend/game/testcoverage.py": "from backend.runs import batches\n",
                "tests/backend/game/deeper/test_unmarked.py": "from backend.game import project\n",
                "tests/backend/game/test_own.py": "from backend.game import project\n",
                "tests/backend/game/test_through_helper.py": "from tests.backend.game.fixture import Case\n",
                "tests/backend/game/fixture.py": "from backend import game\n",
                "tests/backend/game/test_patch_target.py": "mock.patch('backend.game.project.read')\n",
                "tests/backend/game/test_elsewhere.py": "from backend.runs import batches\nfrom tests.backend.runs import x\n",
                "tests/backend/runs/test_helper_elsewhere.py": "from tests.backend.game.fixture import Case\n",
                "tests/backend/catalog/test_gone.py": "from backend.game import project\n",
            }
            for name, text in files.items():
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text(text)
            self.assertEqual(
                check(root),
                [
                    "tests/backend/ has no __init__.py, so the unit run skips it",
                    "backend/library/ has no tests/backend/library/",
                    "tests/backend/catalog/ is not a feature: there is no backend/catalog/",
                    "tests/backend/runs/ has no __init__.py, so the unit run skips its tests",
                    "tests/backend/catalog/test_gone.py does not refer to backend.catalog",
                    "tests/backend/game/deeper/test_unmarked.py is in a folder without __init__.py, so the unit run "
                    "skips it",
                    "tests/backend/game/test_elsewhere.py does not refer to backend.game",
                    "tests/backend/game/testcoverage.py does not refer to backend.game",
                    "tests/backend/runs/test_helper_elsewhere.py does not refer to backend.runs",
                    "tests/backend/test_loose.py sits outside a feature's folder",
                ],
            )

    def test_each_engine_test_sits_in_its_part_of_the_engine(self):
        problems = engine_check(ROOT)
        self.assertEqual(problems, [], "\n  ".join(["", *problems, ENGINE_FIX]))

    def test_the_engine_check_bites(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "engine" / "src" / "build").mkdir(parents=True)
            (root / "engine" / "src" / "entry.js").write_text("")
            for name in (
                "tests/engine/entry.test.mjs",
                "tests/engine/imports.test.mjs",
                "tests/engine/loose.test.mjs",
                "tests/engine/test_loose.py",
                "tests/engine/build/build.test.mjs",
                "tests/engine/build/deeper/nested.test.mjs",
                "tests/engine/worker/test_worker.py",
                "tests/engine/scripts/test_unmarked.py",
                "tests/engine/contract/__init__.py",
                "tests/engine/contract/test_shapes.py",
                "tests/engine/c-real/c-game-real.test.mjs",
                "tests/engine/build/expected/test-like.json",
            ):
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text("")
            self.assertEqual(
                engine_check(root),
                [
                    "tests/engine/ has no __init__.py, so the unit run skips it",
                    "tests/engine/build/deeper/nested.test.mjs sits more than one folder deep in tests/engine/",
                    "tests/engine/loose.test.mjs sits at the top of tests/engine/, which holds tests of the engine as a "
                    "whole",
                    "tests/engine/scripts/test_unmarked.py is in a folder without __init__.py, so the unit run skips it",
                    "tests/engine/test_loose.py sits at the top of tests/engine/, which holds tests of the engine as a "
                    "whole",
                    "tests/engine/worker/test_worker.py is in tests/engine/worker/, which is no part of the engine",
                ],
            )
