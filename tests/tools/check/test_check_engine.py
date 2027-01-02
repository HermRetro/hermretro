"""Plugin CI validates the contract and the absence of a bundled worker."""

import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import engine


class ReviewedContract(unittest.TestCase):
    def test_installed_contract(self):
        self.assertIn("HermRetro Engine", engine.check_engine(None))

    def test_rejects_unsafe_inventory_and_repeated_entries(self):
        entry = {"path": "server.js", "type": "file", "sha256": "a" * 64}
        for changes in ({"type": "link"}, {"path": "/absolute"}, {"path": "../outside"}, {"sha256": "aa"}, {}):
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                engine.inventory([entry, {**entry, **changes}])

    def test_rejects_worker_payload_and_inventory_drift(self):
        with tempfile.TemporaryDirectory() as temp, patch.object(engine, "ROOT", Path(temp)):
            contracts = Path(temp) / "backend/system/gb-contract"
            contracts.mkdir(parents=True)
            (contracts / "tools.json").write_text(json.dumps({"tools": [{"name": "inspect"}]}))
            (contracts / "manifest.json").write_text(json.dumps({"entries": [], "aggregate_sha256": "tampered"}))
            with self.assertRaisesRegex(AssertionError, "inventory"):
                engine.check_engine(None)
            (Path(temp) / "engine").mkdir()
            with self.assertRaisesRegex(AssertionError, "own repositories"):
                engine.check_engine(None)
