"""Qualify the frozen branch, independently of newer dev pushes."""

from __future__ import annotations

import subprocess

from ci import release_gate as gate

from .remote import ROOT, WAITING, Stop, run


def apple_source(sha: str) -> str:
    apple = gate.latest("macos", sha, "dev", "push")
    if apple and apple["conclusion"] == "success":
        if gate.partial_push(apple, sha, "macos"):
            return "fresh"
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
        if job["conclusion"] in ("skipped", "success"):
            continue
        steps = [step["name"] for step in job.get("steps", []) if step["conclusion"] == "failure"]
        summaries = {
            "Release ready": "Report failed dependencies",
            "All checks pass": "Every check passed or was not needed",
        }
        if job["conclusion"] == "failure" and job["name"] in summaries and steps == [summaries[job["name"]]]:
            continue
        if job["conclusion"] != "failure" or steps != ["Set up job"]:
            return False
        failed.append(job["name"])
    return bool(failed)


def failed_gate(item: dict, state: dict) -> int | None:
    """Only a failed final summary with all candidate work verified may wait for replacement CI."""
    if item["conclusion"] != "failure":
        return None
    jobs = gate.jobs(item["id"])
    failed = [job for job in jobs if job["conclusion"] not in ("success", "skipped")]
    if len(failed) != 1 or failed[0]["name"] != "Release ready" or failed[0]["conclusion"] != "failure":
        return None
    gate.require(jobs, gate.required_release(state["apple"]), state["sha"], item["run_attempt"])
    return failed[0]["id"]


def pending(state: dict, *, dispatch: bool, retry=False, retried=None) -> list[int]:
    sha, branch = state["sha"], state["branch"]
    release = gate.latest("release", sha, branch, "push")
    ci = gate.linux_run(sha, branch)
    # After a rejected promotion, dev CI upgrades from exposed main, not the last published release.
    replacement = state.get("main", state["baseline"]) != state["baseline"]
    # start enters verified immediately after freezing. Dispatch before waiting for the
    # candidate run to be listed, and reuse its frozen dispatch on every subsequent prepare.
    if dispatch and ci and ci["event"] == "push" and ci["conclusion"] == "success" and not replacement:
        replacement = gate.partial_push(ci, sha, "ci")
    if dispatch and (not ci or (ci["event"] == "push" and (ci["conclusion"] == "cancelled" or replacement))):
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
                if retried is not None:
                    if item["id"] in retried:
                        raise Stop("waiting for the requested retry to be listed", WAITING)
                    retried.add(item["id"])
                run("gh", "run", "rerun", str(item["id"]), "--failed")
                waiting.append(item["id"])
                continue
            if name == "qualification" and (job := failed_gate(item, state)):
                if waiting:
                    return waiting
                gate.previous_checks(sha, branch, state["baseline"], state["apple"])
                raise Stop(
                    f"Linux CI and candidate jobs passed. Inspect Release ready. If it lacked Linux evidence, "
                    f"rerun only that gate with gh run rerun {item['id']} --job {job}, then prepare again"
                )
            raise Stop(
                f"{name} failed. Inspect run {item['id']}. Retry only failed infrastructure jobs with gh run rerun {item['id']} --failed"
            )
    return waiting


def verified(state: dict, wait: bool, retry=False) -> dict:
    retried = set()
    watched = set()
    # Both workflows already run in parallel. Reconcile after each completion, Linux first.
    while active := pending(state, dispatch=True, retry=retry, retried=retried):
        key = (active[0], active[0] in retried)
        if not wait or key in watched:
            raise Stop("checks still running, resume with prepare --wait", WAITING)
        watched.add(key)
        wait_for(active[0])
    return qualify(state)
