"""Nightly unittest entry point. Record executed repository files once per test module."""

import json
import os
import sys
import unittest
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


def observe(names):
    # Run each module as a top-level suite. unittest then finishes class and
    # module teardown before we switch the active source set to the next suite.
    suites = [(name, unittest.defaultTestLoader.loadTestsFromName(name)) for name in names]
    monitor = sys.monitoring
    tool = monitor.COVERAGE_ID
    hits = defaultdict(set)

    def run(result):
        for name, suite in suites:
            if result.shouldStop:
                break
            files = hits[name]

            def entered(code, offset, files=files):
                files.add(code.co_filename)
                return monitor.DISABLE

            monitor.register_callback(tool, monitor.events.PY_START, entered)
            monitor.restart_events()
            monitor.set_events(tool, monitor.events.PY_START)
            try:
                suite(result)
            finally:
                monitor.set_events(tool, 0)

    monitor.use_tool_id(tool, "test impact")
    try:
        result = unittest.TextTestRunner().run(run)
    finally:
        monitor.free_tool_id(tool)
    return result, hits


if __name__ == "__main__":
    sys.path[0] = str(ROOT)
    folder = Path(os.environ.pop("CI_IMPACT_DIR"))
    result, hits = observe(sys.argv[1:])
    rows = {}
    for name, files in hits.items():
        sources = (file.removeprefix(str(ROOT) + os.sep) for file in files)
        rows[name.replace(".", "/") + ".py"] = sorted(
            p for p in sources if p.startswith(("backend/", "tools/", "tests/"))
        )
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"unit-{os.getpid()}.json").write_text(json.dumps(rows))
    sys.exit(not result.wasSuccessful())
