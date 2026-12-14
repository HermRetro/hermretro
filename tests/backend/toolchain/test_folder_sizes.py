import tempfile
import unittest
from pathlib import Path

from backend import toolchain


class FolderSizesTest(unittest.TestCase):
    def test_download_bytes_counts_only_downloads_and_cache(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel, size in (("downloads/a.zip", 100), ("cache/deep/b.bin", 20), ("bin/tool", 3), ("top.txt", 4)):
                (root / rel).parent.mkdir(parents=True, exist_ok=True)
                (root / rel).write_bytes(b"x" * size)
            self.assertEqual(toolchain.download_bytes(root), 120)
