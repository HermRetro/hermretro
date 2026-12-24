"""Require all selected jobs and all selected matrix members on this revision."""

from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from ci import release_gate as gate, selection


def expected(workflow, spec, env):
    if workflow == "macos":
        return {"gate": True, "unit": spec["apple"]}

    full = spec["hermes"] == "full"
    return {
        "gate": True,
        "finish": selection.fork(env),
        "unit": True,
        "page": spec["page"],
        "scan": not spec["proven"],
        "install": spec["hermes"] != "scan",
        "validate": full,
        "update": full,
        "integration": bool(spec["parts"]),
        "sequential": spec["compare"],
        "compare": spec["compare"],
        "darwin": bool(spec["mac"]),
        "rehearsal": spec["rehearsal"],
    }


def verify_results(results, wanted):
    if results.keys() != wanted.keys():
        raise ValueError("dependencies differ from the required gate")
    for name, required in wanted.items():
        result = results[name]["result"]
        if result != ("success" if required else "skipped"):
            raise ValueError(f"{name}: {result}, expected {'success' if required else 'skipped'}")


def matrix_jobs(spec, pr, baseline):
    names = {gate.LINUX_PARTIAL if spec["partial"] else "Unit and engine tests (Python 3.14)"}
    if "3.11" in spec["python"]:
        names.add("Unit tests (Python 3.11)")
    names.update(f"Mac tests ({system})" for system in spec["mac"])
    names.update(f"Integration / Broker acceptance (ubuntu-latest, {part})" for part in spec["batches"])
    if spec["compare"]:
        names.add("Sequential comparison / Broker acceptance (ubuntu-latest)")
    if spec["rehearsal"]:
        names.add(gate.REHEARSAL + "Release ready")
    if spec["hermes"] == "full":
        if pr:
            names.update({"Update from the newest release", "Update from the tested dev base"})
        else:
            names.add(f"Update from {baseline}")
    return names


def main(workflow, env):
    results = json.loads(env["RESULTS"])
    outputs = results["gate"]["outputs"]
    spec = json.loads(outputs["plan"])
    selection.bound(env, spec)
    verify_results(results, expected(workflow, spec, env))
    if workflow == "ci":
        run_id = int(env["GITHUB_RUN_ID"])
        items = gate.jobs(run_id)
        if any(job["run_id"] != run_id for job in items):
            raise ValueError("job from another run")
        # GitHub records PR jobs against the branch head, while checkout tests its merge.
        names = matrix_jobs(spec, env["GITHUB_EVENT_NAME"] == "pull_request", outputs.get("baseline"))
        gate.require(items, names, env["JOB_SHA"], int(env["GITHUB_RUN_ATTEMPT"]))
    with open(env["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
        print("| Job | Result |\n| --- | --- |", file=summary)
        for name, info in results.items():
            print(f"| {name} | {info['result']} |", file=summary)


if __name__ == "__main__":
    try:
        main(sys.argv[1], os.environ)
    except (KeyError, ValueError, OSError, subprocess.CalledProcessError) as exc:
        sys.exit(f"{exc}\nFIX: verify the selected jobs, revision and comparison base")
