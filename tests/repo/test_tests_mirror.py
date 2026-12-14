"""Tests mirror the code: tests/backend/<feature>/ holds the tests of backend/<feature>/.

- Every feature folder (backend/<feature>/ with an __init__.py) has tests/backend/<feature>/ with an __init__.py,
  and every folder there is a feature.
- Every file the unit run could discover (test*.py) under tests/backend/ sits in a feature's folder, in packages all
  the way down.
- Each test file in tests/backend/<feature>/ refers to its own feature: it imports backend.<feature> (or a module of
  it), names it in a string (a patch target, code a child process runs), or does either through a helper module of
  its own folder (tests.backend.<feature>.<helper>). A test of several features sits with the one whose behaviour it
  asserts.
"""

import ast
import re
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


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


FIX = (
    "FIX: move each test file to tests/backend/<the feature whose behaviour it asserts>/ (git mv; its module name "
    "changes, so update tools/check/impact.py and tools/check/unit_weights.json if they name it), and give a feature "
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
