import shutil
import tempfile
import unittest
from pathlib import Path

from tests.repo.test_boundaries import imports, module_name

ROOT = Path(__file__).resolve().parents[2]
AREAS = ["root", "publish", "install", "workflow", "contributions", "device_rpcs"]
GATHERERS = {"backend.library.hooks", "backend.library.tools"}


def area(module: str) -> str:
    part = module.split(".")[2] if module.count(".") >= 2 else "root"
    return part if part in AREAS else "root"


def targets(source: str, imported) -> list[str]:
    if source == "backend.library":
        return [f"{source}.{name}" for name, _alias in imported or []]
    return [source]


def upward(root: Path) -> list[str]:
    found = []
    for path in sorted((root / "backend" / "library").rglob("*.py")):
        name = module_name(root, path)
        if name in GATHERERS:
            continue
        for line, source, imported, _asname in imports(root, path):
            if not source.startswith("backend.library"):
                continue
            for target in targets(source, imported):
                if AREAS.index(area(target)) > AREAS.index(area(name)):
                    found.append(f"{path.relative_to(root)}:{line}: {area(name)} imports {target}, above it")
    return found


class LibraryAreas(unittest.TestCase):
    def test_each_area_imports_only_downward(self):
        found = upward(ROOT)
        self.assertEqual(found, [], "\n".join(found) + "\nFIX: move the code down, hand it in, or announce an event")

    def test_the_check_bites(self):
        with tempfile.TemporaryDirectory() as tmp:
            copy = Path(tmp)
            shutil.copytree(ROOT / "backend" / "library", copy / "backend" / "library")
            (copy / "backend" / "library" / "planted.py").write_text("from .install import installs\n")
            (copy / "backend" / "library" / "publish" / "planted.py").write_text("from .. import device_rpcs\n")
            self.assertEqual(
                upward(copy),
                [
                    "backend/library/planted.py:1: root imports backend.library.install, above it",
                    "backend/library/publish/planted.py:1: publish imports backend.library.device_rpcs, above it",
                ],
            )
