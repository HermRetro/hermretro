from unittest import mock
import os
import sys
import subprocess
import time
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

    def test_independent_turns_share_a_sweep_and_protect_reused_images(self):
        def save(*data):
            return results.save_images({"content": [{"type": "image", "data": d} for d in data]}, root)

        with tempfile.TemporaryDirectory() as tmp, mock.patch.object(results, "FRAMES_MAX_FILES", 2):
            root = Path(tmp)
            first, second = save("YQ==", "Yg==")
            os.utime(first["path"], (1, 1))
            future = time.time() + 3600
            os.utime(second["path"], (future, future))
            os.utime(root / ".prune", (1, 1))
            records = save("YQ==", "Yw==")
            self.assertEqual([Path(r["path"]).read_bytes() for r in records], [b"a", b"c"])
            self.assertFalse(Path(second["path"]).exists())
            self.assertGreater(Path(first["path"]).stat().st_mtime, 1)
            subprocess.run(
                [
                    sys.executable,
                    "-B",
                    "-c",
                    "from pathlib import Path; import sys; from backend.hermes import results; "
                    "results.FRAMES_MAX_FILES = 1; "
                    "results.save_images({'content':[{'type':'image','data':'ZA=='}]}, Path(sys.argv[1]))",
                    tmp,
                ],
                cwd=Path(__file__).resolve().parents[3],
                check=True,
                timeout=30,
            )
            self.assertEqual(len(list(root.glob("*/*.png"))), 3)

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

        with mock.patch.object(declare.inspect, "signature", wraps=declare.inspect.signature) as signature:
            chained = declare.chain([first, second, third])
            self.assertEqual(signature.call_count, 3)
            for _ in range(2):
                seen.clear()
                self.assertEqual(chained(alpha=1, beta=2, gamma=3), {"ok": True})
            self.assertEqual(signature.call_count, 3)
        self.assertEqual(seen, [("first", 1), ("second", 2, ["alpha", "gamma"]), ("third", 1)])
