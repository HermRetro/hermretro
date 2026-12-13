"""The CLI install, upgrade and Desktop install have separate homes and can share a read-only Hermes runtime."""

from __future__ import annotations

import argparse
import os
import re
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


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--clean-only", action="store_true", help="CI runs the upgrades in separate jobs")
    mode.add_argument("--baseline", help="also test the upgrade from this revision")
    args = parser.parse_args(argv)
    if args.baseline == "":
        parser.error("FIX: provide the upgrade baseline revision")

    runtime = os.environ["HERMES_RUNTIME_PY"]
    cli = [sys.executable, "tools/ci/clean_install_check.py", "--hermes-python", runtime]
    desktop = [runtime, "-I", "tools/ci/desktop_install_check.py"]
    jobs = {"Clean install": cli, "Desktop Install from Git": desktop}
    if args.baseline:
        jobs[f"Update from {args.baseline}"] = [*cli, "--update-from", args.baseline]
        # A finished patch can amend the fork's merge. Freeze the revision reported by
        # the patch step, before running any compatibility checks in that checkout.
        finished = os.environ.get("FINISHED_SHA")
        if finished and (
            os.environ.get("GITHUB_EVENT_NAME") != "pull_request" or not re.fullmatch("[a-f0-9]{40}", finished)
        ):
            parser.error("FIX: only supply a finished commit from the pull request patch step")
        desktop.extend(["--expected-sha", finished or os.environ["GITHUB_SHA"]])
    with ThreadPoolExecutor(max_workers=len(jobs)) as pool:
        results = list(pool.map(check, jobs, jobs.values()))
    if not all(results):
        print("FIX: inspect the failed install group above and repeat that command in its own clean home")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
