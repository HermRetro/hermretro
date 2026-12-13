"""Read-only qualification gate shared by Actions and the owner release command."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys

CANDIDATE = re.compile(
    r"release-candidates/(?P<tag>v[0-9]+\.[0-9]+\.[0-9]+(?:-rc\.[0-9]+)?)/(?P<baseline>[a-f0-9]{40})/"
    r"(?P<hermes>[a-f0-9]{40})/(?P<apple>fresh|[1-9][0-9]*)/[a-f0-9]{16}"
)
APPLE = "Unit and engine tests (macos-latest, Python 3.14)"
MAC_SUMMARY = "Mac checks pass"
MAC_PARTIAL = "Selected Mac checks pass"
LINUX_PARTIAL = "Selected tests (Python 3.14)"
REHEARSAL = "Rehearsal / "
INTEL = ("repeat", "author", "compiler+play")
LINUX = ("author", "compiler", "repeat", "play")
REPOSITORY = "ThePickle31/hermretro"


def required_release(apple: str, compare=False) -> set[str]:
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
    if compare:
        names.add("Sequential comparison / Broker acceptance (macos-15-intel)")
    return names


def required_linux(baseline: str) -> set[str]:
    return {
        "What the change needs",
        "Unit tests (Python 3.11)",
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


def verified_jobs(run: dict, sha: str, workflow: str, event: str, branch: str) -> list[dict]:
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
    items = jobs(run["id"])
    if any(item.get("run_id", run["id"]) != run["id"] for item in items):
        raise ValueError("job from another run")
    return items


def partial_push(run: dict, sha: str, workflow: str) -> bool:
    """Only accept an explicit, successful partial run as a reason to request fresh evidence."""
    items = verified_jobs(run, sha, workflow, "push", "dev")
    if workflow == "ci":
        marker, summary, full = LINUX_PARTIAL, "All checks pass", "Unit and engine tests (Python 3.14)"
    else:
        marker, summary, full = MAC_PARTIAL, "What the Mac change needs", APPLE
    names = {j["name"] for j in items}
    if marker not in names:
        return False
    if full in names or (workflow == "macos" and MAC_SUMMARY in names):
        raise ValueError("ambiguous partial and full test results")
    require(items, {marker, summary}, sha, run["run_attempt"])
    return True


def evidence(run: dict, sha: str, workflow: str, event: str, branch: str, names: set[str]) -> dict:
    items = verified_jobs(run, sha, workflow, event, branch)
    if any(j["name"] in {MAC_PARTIAL, LINUX_PARTIAL} for j in items):
        raise ValueError("partial coverage cannot qualify a release")
    passed = require(items, names, sha, run["run_attempt"])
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
    results = json.loads(os.environ["RESULTS"])
    compare = results["revisions"]["outputs"].get("compare") if rehearsal else "false"
    if compare not in ("true", "false"):
        raise ValueError("missing or invalid sequential comparison decision")
    skipped = set()
    if compare == "false":
        skipped.add("sequential")
    if apple != "fresh":
        skipped.add("apple-unit")
    for key, info in results.items():
        if info["result"] != ("skipped" if key in skipped else "success"):
            raise ValueError(f"{key}: {info['result']}")
    items = jobs(int(os.environ["GITHUB_RUN_ID"]))
    # Pull requests check out the synthetic merge, but the Jobs API records the contributor's head.
    job_sha = os.environ["JOB_SHA"] if rehearsal else sha
    names = required_release(apple, compare == "true")
    if rehearsal:
        names = {REHEARSAL + name for name in names}
    require(items, names, job_sha, int(os.environ["GITHUB_RUN_ATTEMPT"]))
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
