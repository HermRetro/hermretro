"""The CLI install, upgrade and Desktop install have separate homes and can share a read-only Hermes runtime."""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path


def check(name: str, command: list[str]) -> bool:
    start = time.monotonic()
    print(f"Starting {name}", flush=True)
    done = subprocess.run(command, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    seconds = round(time.monotonic() - start)
    result = "passed" if done.returncode == 0 else "failed"
    print(f"::group::{name} {result} in {seconds}s\n{done.stdout.decode(errors='replace')}\n::endgroup::", flush=True)
    if summary := os.environ.get("GITHUB_STEP_SUMMARY"):
        with Path(summary).open("a") as out:
            print(f"- {name} {result} in {seconds}s", file=out)
    return done.returncode == 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--baseline", required=True)
    args = parser.parse_args()
    runtime = os.environ["HERMES_RUNTIME_PY"]
    cli = [sys.executable, "tools/ci/clean_install_check.py", "--hermes-python", runtime]
    jobs = {
        "Clean install": cli,
        f"Update from {args.baseline}": [*cli, "--update-from", args.baseline],
        "Desktop Install from Git": [
            runtime,
            "-I",
            "tools/ci/desktop_install_check.py",
            "--expected-sha",
            os.environ["GITHUB_SHA"],
        ],
    }
    with ThreadPoolExecutor(max_workers=len(jobs)) as pool:
        results = list(pool.map(check, jobs, jobs.values()))
    if not all(results):
        print("FIX: inspect the failed install group above and repeat that command in its own clean home")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
