"""CI checks the plugin pins against the independently published package."""

import tempfile
import unittest
from pathlib import Path

from tools.engine.test_package import check_contract


class TestPackage(unittest.TestCase):
    def test_both_host_contracts_must_match_the_worker(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            pins, contract = root / "pins", root / "contract"
            pins.mkdir()
            contract.mkdir()
            for name in ("manifest.json", "tools.json"):
                for folder in (pins, contract):
                    (folder / name).write_bytes(b"reviewed")
            check_contract(root, pins)
            for name in ("manifest.json", "tools.json"):
                with self.subTest(name=name):
                    (pins / name).write_bytes(b"changed")
                    with self.assertRaisesRegex(ValueError, name):
                        check_contract(root, pins)
                    (pins / name).write_bytes(b"reviewed")
