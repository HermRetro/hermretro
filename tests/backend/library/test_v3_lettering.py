"""Exercise the optional lettering helpers through V3's bound tools and script sandbox."""

import json
import re
import sys
from pathlib import Path
from unittest.mock import patch

from backend.library import source_files
from backend.library.gateway import project_script
from backend.system import paths

from .plugin_fixture import ComponentCase

KIT = "kit:lettering"
GUIDE = paths.PLUGIN_ROOT / "skills/engine-authoring/references/bare.md"


class Lettering(ComponentCase):
    def test_discover_preview_and_add_without_runtime_or_plugin_state(self):
        for query in ("bare C bitmap fonts and 2bpp tiles", "GBDK fonts", "kit:lettering"):
            result = self.call("search", query=query, limit=1)
            self.assertEqual(list(result["matches"]), [KIT])
            self.assertEqual(result["reference"], "references/bare.md")
        self.assertEqual(self.call("search", query="2bpp")["inspect"], ["api:encode_tiles"])
        files = ["art/gbart.py", "art/gbatlas.py", "art/gbexport.py", "art/gbfont.py", "art/gbtiles.py"]
        self.assertEqual(self.call("inspect", name=KIT)["files"], files)
        self.assertEqual(self.call("validate", names=[KIT])["files"], files)
        self.call("add", names=[KIT, "new:local.wind"], ok=False)
        self.assertFalse((self.one / "art").exists())
        self.assertEqual(self.call("add", names=[KIT])["changed"], files)
        self.assertEqual(self.call("add", names=[KIT])["changed"], [])
        self.assertFalse((self.two / "art").exists())
        self.assertFalse((self.one / "assets/plugins").exists())
        self.assertEqual((self.one / "src/main.c").read_text(), "void main(void) {}\n")

    def test_conflicts_and_links_keep_both_games_intact(self):
        art = self.one / "art"
        art.mkdir()
        font = art / "gbfont.py"
        font.write_text("mine")
        for action in ("validate", "add"):
            self.call(action, names=[KIT], ok=False)
        self.assertEqual(list(art.iterdir()), [font])
        self.assertEqual(font.read_text(), "mine")
        (self.two / "art").symlink_to(art, target_is_directory=True)
        self.call("add", "two", names=[KIT], ok=False)
        self.assertEqual(list(art.iterdir()), [font])

    def test_concurrent_work_survives_a_partial_install(self):
        write = source_files.write
        conflict = self.one / "art/gbfont.py"

        def race(path, data, original=None):
            if path == conflict:
                path.write_bytes(b"another writer")
            write(path, data, original)

        with patch.object(source_files, "write", race):
            self.call("add", names=[KIT], ok=False)
        self.assertEqual(list(conflict.parent.iterdir()), [conflict])
        self.assertEqual(conflict.read_bytes(), b"another writer")

    def test_example_exports_four_tiles_and_rejects_an_overfull_bank(self):
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.call("add", names=[KIT])
        example = GUIDE.read_text().split("```python\n", 1)[1].split("```", 1)[0]
        script = self.one / "art/labels.py"

        def run(source):
            script.write_text(source)
            return json.loads(project_script.handle({"script": "art/labels.py"}, session_id="one"))

        result = run(example)
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result.get("ok"), result)
        header = self.one / "src/label.h"
        content = header.read_text()
        data = bytes(int(b, 16) for b in re.findall(r"0x([0-9a-f]{2})", content))
        self.assertEqual(len(data), 4 * 16 + 6)
        self.assertEqual(data[:4], bytes([56, 56, 68, 68]))
        self.assertEqual(data[-6:], bytes([32, 33, 34, 32, 33, 35]))
        self.assertIn("exceed 255", run(example.replace("first=32", "first=254"))["error"])
        self.assertEqual(header.read_text(), content)
