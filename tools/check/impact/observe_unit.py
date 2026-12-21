"""Nightly unittest entry point. Record executed repository files once per test module."""

import json
import os
import sys
import unittest
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


class Observed(unittest.TextTestResult):
    def startTest(self, test):
        global current
        name = test.__class__.__module__
        if current != name:
            current = name
            sys.monitoring.restart_events()
        super().startTest(test)


def entered(code, offset):
    if current:
        hits[current].add(code.co_filename)
    return sys.monitoring.DISABLE


if __name__ == "__main__":
    sys.path[0] = str(ROOT)
    folder = Path(os.environ.pop("CI_IMPACT_DIR"))
    hits = defaultdict(set)
    current = None
    monitor = sys.monitoring
    tool = monitor.COVERAGE_ID
    monitor.use_tool_id(tool, "test impact")
    monitor.register_callback(tool, monitor.events.PY_START, entered)
    monitor.set_events(tool, monitor.events.PY_START)
    result = unittest.main(module=None, testRunner=unittest.TextTestRunner(resultclass=Observed), exit=False).result
    monitor.set_events(tool, 0)
    monitor.free_tool_id(tool)
    rows = {}
    for name, files in hits.items():
        sources = (file.removeprefix(str(ROOT) + os.sep) for file in files)
        rows[name.replace(".", "/") + ".py"] = sorted(
            p for p in sources if p.startswith(("backend/", "tools/", "tests/"))
        )
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"unit-{os.getpid()}.json").write_text(json.dumps(rows))
    sys.exit(not result.wasSuccessful())
