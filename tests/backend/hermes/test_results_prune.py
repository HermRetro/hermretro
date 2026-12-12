import os
import tempfile
import unittest
from pathlib import Path

from backend.features import FEATURES
from backend.hermes import declare, results


class FramesPruneAndDeclare(unittest.TestCase):
    def test_prune_frames_evicts_oldest_files_to_meet_byte_and_file_caps(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            files = []
            for idx in range(5):
                bucket = root / f"{idx:02x}"
                bucket.mkdir()
                path = bucket / f"frame-{idx}.png"
                path.write_bytes(b"x" * 100)
                ts = 1_700_000_000 + idx * 10
                os.utime(path, (ts, ts))
                files.append(path)

            removed = results.prune_frames(root, max_bytes=250, max_files=10)
            self.assertEqual(removed, 3)
            self.assertEqual([p.exists() for p in files], [False, False, False, True, True])

            removed_count = results.prune_frames(root, max_bytes=10_000, max_files=1)
            self.assertEqual(removed_count, 1)
            self.assertEqual([p.exists() for p in files], [False, False, False, False, True])

    def test_collect_without_agent_skips_tools_hooks_skills_and_sections(self):
        declared = declare.collect("backend", FEATURES, include_agent=False)
        self.assertTrue(declared.rpcs)
        self.assertEqual(declared.tools, [])
        self.assertEqual(declared.hooks, [])
        self.assertEqual(declared.skills, [])
        self.assertEqual(declared.sections, [])

    def test_chain_dispatches_only_accepted_kwargs_and_returns_first_non_none(self):
        seen = []

        def first(alpha=None):
            seen.append(("first", alpha))
            return None

        def second(beta=None, **extra):
            seen.append(("second", beta, sorted(extra)))
            return {"ok": True}

        def third(alpha=None):
            seen.append(("third", alpha))
            return {"ignored": True}

        chained = declare.chain([first, second, third])
        self.assertEqual(chained(alpha=1, beta=2, gamma=3), {"ok": True})
        self.assertEqual(seen, [("first", 1), ("second", 2, ["alpha", "gamma"]), ("third", 1)])
