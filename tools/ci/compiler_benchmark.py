"""Compare two concurrent cold compiles to the same two done serially, outside qualification."""

import os
import shutil
import sys
import tempfile
import time
from contextlib import ExitStack
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from backend.broker import client as broker_client
from tests.acceptance import broker_acceptance, projects
from tests.acceptance.fixture import OWNER_A, OWNER_B, BrokerRun, structured, toolchain_home
from tests.acceptance.progress import compiled
from tests.acceptance.repeatable import current_rom


def benchmark(suite, connections):
    a, b, _ = broker_acceptance.check_election(suite, connections)
    projects.create_and_edit(suite, a, b)
    serial = []
    for root, client, owner in [(suite.project_a, a, OWNER_A), (suite.project_b, b, OWNER_B)]:
        copy = suite.work / ("serial-" + root.name)
        shutil.copytree(root, copy, ignore=shutil.ignore_patterns("build", "artifacts"))
        serial.append((copy, client, dict(owner, conversation_id="bench-" + root.name)))
    start = time.monotonic()
    _, _, hash_a, hash_b, _ = projects.build_roms(suite, a, b)
    parallel = time.monotonic() - start
    if not all(check["passed"] for check in suite.checks):
        raise ValueError("overlapping builds did not pass startup checks")
    seconds = 0
    for (root, client, owner), expected in zip(serial, (hash_a, hash_b), strict=True):
        client.call(owner, "project_select", {"projectPath": str(root / "project.gbsproj")})
        if structured(client.call(owner, "session_status")).get("projectRoot") != str(root):
            raise ValueError("serial copy was not opened")
        start = time.monotonic()
        built = structured(client.call(owner, "rom_build", {"timeoutMs": 600_000}))
        seconds += time.monotonic() - start
        _, actual = current_rom(built, root, "outputPath")
        if actual != expected or not (compiled(built) or {}).get("engine"):
            raise ValueError("cold compiler comparison produced a different ROM or reused object files")
    return f"Two identical workloads on {os.cpu_count()} CPUs, ROM hashes verified. Concurrent {parallel:.1f}s, serial {seconds:.1f}s."


def main():
    with toolchain_home(), tempfile.TemporaryDirectory(dir="/tmp") as folder:
        suite = BrokerRun(Path(folder), "benchmark")
        try:
            with ExitStack() as connections, patch.object(broker_client, "spawn_broker", suite.spawn_broker):
                result = benchmark(suite, connections)
            print(result)
            if "GITHUB_STEP_SUMMARY" in os.environ:
                with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
                    print(result, file=out)
        finally:
            suite.stop_brokers()


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        sys.exit(f"{error}\nFIX: check compiler setup, selected project copies and ROM identities")
