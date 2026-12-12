"""Qualify the frozen branch, independently of newer dev pushes."""

from __future__ import annotations

import subprocess
from concurrent.futures import ThreadPoolExecutor

from ci import release_gate as gate

from .remote import ROOT, WAITING, Stop, run


def apple_source(sha: str) -> str:
    apple = gate.latest("macos", sha, "dev", "push")
    if apple and apple["conclusion"] == "success":
        gate.evidence(apple, sha, "macos", "push", "dev", {gate.APPLE})
        return str(apple["id"])
    return "fresh"


def qualify(state: dict) -> dict:
    sha, branch, apple = state["sha"], state["branch"], state["apple"]
    release = gate.latest("release", sha, branch, "push")
    if not release or release["status"] != "completed":
        raise Stop(f"{branch}: qualification is pending", WAITING)
    checks = gate.previous_checks(sha, branch, state["baseline"], apple)
    checks["qualification"] = gate.evidence(
        release, sha, "release", "push", branch, gate.required_release(apple) | {"Release ready"}
    )
    return checks


def wait_for(run_id: int) -> None:
    # Only non-PR runs. Always re-read the conclusions and job lists afterwards, including after cancellation.
    subprocess.run(["gh", "run", "watch", str(run_id), "--compact"], cwd=ROOT, check=True)


def setup_failure(item: dict) -> bool:
    """Allow one retry only for an explicit runner setup failure, never an assertion or cancellation."""
    if item["conclusion"] != "failure" or item["run_attempt"] != 1:
        return False
    failed = []
    for job in gate.jobs(item["id"]):
        if job["conclusion"] in ("skipped", "success") or job["name"] in ("Release ready", "All checks pass"):
            continue
        steps = [step["name"] for step in job.get("steps", []) if step["conclusion"] == "failure"]
        if job["conclusion"] != "failure" or steps != ["Set up job"]:
            return False
        failed.append(job["name"])
    return bool(failed)


def pending(state: dict, *, dispatch: bool, retry=False) -> list[int]:
    sha, branch = state["sha"], state["branch"]
    release = gate.latest("release", sha, branch, "push")
    ci = gate.linux_run(sha, branch)
    if dispatch and (not ci or (ci["event"] == "push" and ci["conclusion"] == "cancelled")):
        run("gh", "workflow", "run", "ci.yml", "--ref", branch, "-f", f"baseline={state['baseline']}")
        ci = gate.latest("ci", sha, branch, "workflow_dispatch")
    waiting = []
    for name, item in (("Linux CI", ci), ("qualification", release)):
        if not item:
            raise Stop(f"waiting for {name} on {branch} to be listed", WAITING)
        print(f"{name} {item['html_url']} attempt {item['run_attempt']} {item['conclusion'] or item['status']}")
        if item["status"] != "completed":
            waiting.append(item["id"])
        elif item["conclusion"] != "success":
            if dispatch and retry and setup_failure(item):
                run("gh", "run", "rerun", str(item["id"]), "--failed")
                waiting.append(item["id"])
                continue
            raise Stop(
                f"{name} failed. Inspect run {item['id']}. Retry only failed infrastructure jobs with gh run rerun {item['id']} --failed"
            )
    return waiting


def verified(state: dict, wait: bool, retry=False) -> dict:
    active = pending(state, dispatch=True, retry=retry)
    if active and wait:
        # Wait for Linux first so a cancelled push can be replaced while qualification is still running.
        wait_for(active[0])
        active = pending(state, dispatch=True)
        if active:
            with ThreadPoolExecutor(max_workers=2) as workers:
                list(workers.map(wait_for, active))
            active = pending(state, dispatch=False)
    if active:
        raise Stop("checks still running, resume with prepare --wait", WAITING)
    return qualify(state)
