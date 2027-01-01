"""Isolated source projects for Studio converter tests."""

import json
import shutil
import zipfile

from .fixture import TEMPLATE, PortableGame

IMPORT = 'from hermretro import StudioProject\n'
SCENE = "project/scenes/start/scene.gbsres"


class StudioFixture(PortableGame):
    def setUp(self):
        super().setUp()
        self.root = self.game / "source"
        shutil.copytree(TEMPLATE.parent / "starter", self.root)
        self.zip = self.game / "assets/source.zip"

    def change(self, relative, **fields):
        path = self.root / relative
        path.parent.mkdir(exist_ok=True, parents=True)
        row = json.loads(path.read_text()) if path.exists() else {}
        row.update(fields)
        path.write_text(json.dumps(row))
        return row

    def pack(self, *, extra=None):
        with zipfile.ZipFile(self.zip, "w", zipfile.ZIP_DEFLATED) as archive:
            for path in sorted(self.root.rglob("*")):
                if path.is_file():
                    archive.write(path, "Voyage/" + path.relative_to(self.root).as_posix())
            for name, data in (extra or {}).items():
                archive.writestr(name, data)
