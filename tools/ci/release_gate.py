"""Read-only qualification gate shared by Actions and the owner release command."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from datetime import datetime

CANDIDATE = re.compile(
    r"release-candidates/(?P<tag>v[0-9]+\.[0-9]+\.[0-9]+(?:-rc\.[0-9]+)?)/(?P<baseline>[a-f0-9]{40})/"
    r"(?P<hermes>[a-f0-9]{40})/(?P<apple>fresh|[1-9][0-9]*)/[a-f0-9]{16}"
)
APPLE = "Unit and engine tests (macos-latest, Python 3.14)"
INTEL = ("author", "compiler", "repeat+play")
LINUX = ("author", "compiler", "repeat", "play")
REPOSITORY = "ThePickle31/hermretro"


def required_release(apple: str, rehearsal=False) -> set[str]:
    names = {
        "Candidate revisions",
        "Audit / Dependency advisories",
        "Installed studio",
        "Apple / Broker acceptance (macos-latest)",
        "Intel unit 1/2",
        "Intel unit 2/2",
        *(f"Intel / Broker acceptance (macos-15-intel, {part})" for part in INTEL),
        *(f"Compatibility / Newest Hermes ({os_name})" for os_name in ("ubuntu-latest", "macos-latest")),
    }
    if apple == "fresh":
        names.add("Apple unit and engine")
    if rehearsal:
        names.add("Sequential comparison / Broker acceptance (macos-15-intel)")
    return names


def required_linux(baseline: str) -> set[str]:
    return {
        "What the change needs",
        "Unit and engine tests (Python 3.11)",
        "Unit and engine tests (Python 3.14)",
        "Bundle, lint and page",
        "Install scan",
        "Hermes validation",
        "Clean install",
        f"Update from {baseline}",
        *(f"Integration / Broker acceptance (ubuntu-latest, {part})" for part in LINUX),
        "All checks pass",
    }


def require(jobs: list[dict], names: set[str], sha: str, attempt: int) -> dict:
    """GitHub's latest jobs include successful earlier attempts after a failed-jobs-only retry."""
    records = {}
    for job in jobs:
        name = job["name"]
        if name not in names:
            continue
        if (
            name in records
            or job["head_sha"] != sha
            or job["conclusion"] != "success"
            or not 1 <= job["run_attempt"] <= attempt
        ):
            raise ValueError(f"{name}: duplicate, wrong revision, wrong attempt or unsuccessful")
        records[name] = [job["id"], job["run_attempt"]]
    missing = names - records.keys()
    if missing:
        raise ValueError(f"missing required jobs: {sorted(missing)}")
    return records


def api(path: str):
    out = subprocess.check_output(["gh", "api", f"repos/{REPOSITORY}/actions/{path}"], text=True)
    return json.loads(out)


def jobs(run_id: int) -> list[dict]:
    report = api(f"runs/{run_id}/jobs?filter=latest&per_page=100")
    if len(report["jobs"]) != report["total_count"]:
        raise ValueError("incomplete job listing")
    return report["jobs"]


def evidence(run: dict, sha: str, workflow: str, event: str, branch: str, names: set[str]) -> dict:
    expected = (sha, f".github/workflows/{workflow}.yml", event, branch, REPOSITORY, "completed", "success")
    observed = (
        run["head_sha"],
        run["path"],
        run["event"],
        run["head_branch"],
        run["head_repository"]["full_name"],
        run["status"],
        run["conclusion"],
    )
    if observed != expected:
        raise ValueError(f"unexpected {workflow} run {run['id']}: {observed}")
    passed = require(jobs(run["id"]), names, sha, run["run_attempt"])
    return {"id": run["id"], "attempt": run["run_attempt"], "jobs": passed}


def latest(workflow: str, sha: str, branch: str, event: str) -> dict | None:
    runs = api(f"workflows/{workflow}.yml/runs?head_sha={sha}&event={event}&branch={branch}&per_page=1")
    return next(iter(runs["workflow_runs"]), None)


def linux_run(sha: str, branch: str) -> dict | None:
    return latest("ci", sha, branch, "workflow_dispatch") or latest("ci", sha, "dev", "push")


def previous_checks(sha: str, branch: str, baseline: str, apple: str) -> dict:
    ci = linux_run(sha, branch)
    if not ci:
        raise ValueError("no Linux run")
    event, ref = ("push", "dev") if ci["event"] == "push" else ("workflow_dispatch", branch)
    checks = {"linux": evidence(ci, sha, "ci", event, ref, required_linux(baseline))}
    if apple != "fresh":
        checks["apple"] = evidence(api(f"runs/{int(apple)}"), sha, "macos", "push", "dev", {APPLE})
    return checks


def seconds(start, end):
    return round((datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds())


def timings(items: list[dict]) -> None:
    print("| Job | Queued (s) | Setup (s) | Runtime incl. setup (s) |\n| --- | ---: | ---: | ---: |")
    for item in items:
        start = item["started_at"]
        if not start or not item["completed_at"] or item["conclusion"] == "skipped":
            continue
        work = next(
            (
                step["started_at"]
                for step in item["steps"]
                if step["started_at"]
                and step["name"].startswith(
                    ("python tools/check.py", "CLI, Desktop", "Setup, build", "hermes plugins validate")
                )
            ),
            None,
        )
        setup = seconds(start, work) if work else "—"
        print(
            f"| {item['name']} | {seconds(item['created_at'], start)} | {setup} | {seconds(start, item['completed_at'])} |"
        )


def revisions(branch: str, rehearsal: bool):
    def git(*args):
        return subprocess.check_output(["git", *args], text=True).strip()

    if rehearsal:
        hermes = git(
            "ls-remote", "--exit-code", "https://github.com/NousResearch/hermes-agent.git", "refs/heads/main"
        ).split()[0]
        baseline, apple = git("rev-parse", "origin/main"), "fresh"
    else:
        claim = CANDIDATE.fullmatch(branch)
        if not claim:
            raise ValueError("invalid candidate branch")
        baseline, hermes, apple = claim.group("baseline", "hermes", "apple")
        from published_baseline import choose

        pages = subprocess.check_output(
            ["gh", "api", "--paginate", "--slurp", f"repos/{REPOSITORY}/releases?per_page=100"], text=True
        )
        if choose(json.loads(pages)) != baseline:
            raise ValueError("upgrade must start at the preceding published stable release")
    print(f"baseline={baseline}\nhermes={hermes}\napple={apple}")


def ready(sha: str, branch: str, rehearsal: bool):
    apple = os.environ["APPLE"]
    skipped = set()
    if not rehearsal:
        skipped.add("sequential")
    if apple != "fresh":
        skipped.add("apple-unit")
    for key, info in json.loads(os.environ["RESULTS"]).items():
        if info["result"] != ("skipped" if key in skipped else "success"):
            raise ValueError(f"{key}: {info['result']}")
    items = jobs(int(os.environ["GITHUB_RUN_ID"]))
    timings(items)
    # Pull requests check out the synthetic merge, but the Jobs API records the contributor's head.
    job_sha = os.environ["JOB_SHA"] if rehearsal else sha
    require(items, required_release(apple, rehearsal), job_sha, int(os.environ["GITHUB_RUN_ATTEMPT"]))
    if not rehearsal:
        claim = CANDIDATE.fullmatch(branch)
        if not claim or claim["apple"] != apple:
            raise ValueError("revision mismatch")
        for source, record in previous_checks(sha, branch, claim["baseline"], apple).items():
            print(f"- {source} run {record['id']} attempt {record['attempt']}")


if __name__ == "__main__":
    try:
        ref, pr = os.environ["GITHUB_REF_NAME"], os.environ["GITHUB_EVENT_NAME"] == "pull_request"
        if sys.argv[1:] == ["revisions"]:
            revisions(ref, pr)
        elif sys.argv[1:] == ["ready"]:
            ready(os.environ["GITHUB_SHA"], ref, pr)
        else:
            raise ValueError("expected revisions or ready")
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError) as exc:
        sys.exit(f"{exc}\nFIX: check the pinned revisions and complete every required job before promotion")
