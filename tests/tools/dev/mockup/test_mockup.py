import base64
import contextlib
import io
import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

TOP = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import mockup

PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
)


class MockupTest(unittest.TestCase):
    def setUp(self):
        self.folder = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.folder, ignore_errors=True)

    def test_the_gallery_holds_every_picture_and_cannot_be_closed_early(self):
        shot = self.folder / "shot.png"
        shot.write_bytes(PNG)
        entry = {"file": str(shot), "mockup": "a-x", "label": "A", "title": "</script><b>", "state": "builds",
                 "width": 1440, "theme": "dark"}  # fmt: skip
        with contextlib.redirect_stdout(io.StringIO()):
            page = mockup.gallery(self.folder, [entry]).read_text(encoding="utf-8")
        self.assertIn("data:image/png;base64," + base64.b64encode(PNG).decode(), page)
        self.assertNotIn("</script><b>", page)
        data = page.split("const SHOTS = ", 1)[1].split("\n", 1)[0]
        self.assertEqual(json.loads(data.replace("<\\/", "</"))[0]["title"], "</script><b>")
