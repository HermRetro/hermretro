"""Report the shared plan before using it to schedule jobs. Only fixed fields enter Actions summaries."""

from __future__ import annotations

import json
import os
import subprocess
import sys
from http.client import HTTPException
from pathlib import Path
from urllib.request import urlopen

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from check import impact
from ci import release_gate

REPO = release_gate.REPOSITORY
WORKFLOWS = {"ci": "All checks pass", "macos": release_gate.APPLE}


def public(path):
    with urlopen(f"https://api.github.com/repos/{REPO}/actions/{path}", timeout=6) as response:
        return json.load(response)


def prior(workflow, current, ancestors, api=public):
    """Newest successful push on this exact first-parent chain, never a PR, dispatch or retry of HEAD."""
    path = f"{workflow}.yml"
    runs = api(f"workflows/{path}/runs?branch=dev&event=push&status=success&per_page=30")
    by_sha = {}
    for run in runs["workflow_runs"]:
        sha = run["head_sha"]
        if sha not in ancestors or str(run["id"]) == current:
            continue
        if (
            run["path"] != ".github/workflows/" + path
            or run["repository"]["full_name"] != REPO
            or run["head_repository"]["full_name"] != REPO
            or run["event"] != "push"
            or run["head_branch"] != "dev"
            or run["status"] != "completed"
            or run["conclusion"] != "success"
            or sha in by_sha
        ):
            return None
        by_sha[sha] = run
    for sha in ancestors:
        if sha not in by_sha:
            continue
        run = by_sha[sha]
        number = int(run["id"])
        jobs = api(f"runs/{number}/jobs?per_page=100")
        if len(jobs["jobs"]) != jobs["total_count"] or any(j["run_id"] != number for j in jobs["jobs"]):
            return None
        release_gate.require(jobs["jobs"], {WORKFLOWS[workflow]}, sha, run["run_attempt"])
        return sha
    return None


def choose(workflow, env):
    if env["GITHUB_EVENT_NAME"] == "pull_request":
        if env.get("HEAD_REPO") != env["GITHUB_REPOSITORY"]:
            return impact.full("fork with generated patch")
        return impact.plan("HEAD^1", local=False)
    if (
        env["GITHUB_EVENT_NAME"] != "push"
        or env["GITHUB_REPOSITORY"] != REPO
        or env["GITHUB_REF"] != "refs/heads/dev"
        or env.get("PUSH_FORCED") != "false"
    ):
        return impact.full("manual, forced or unverified run")
    try:
        head, *ancestors = impact.git(impact.ROOT, "rev-list", "--first-parent", "-32", "HEAD").splitlines()
        if head == env["GITHUB_SHA"] and ancestors:
            base = prior(workflow, env["GITHUB_RUN_ID"], ancestors)
            if base:
                return impact.plan(base, local=False)
    except (OSError, HTTPException, subprocess.CalledProcessError, TypeError, ValueError, KeyError):
        pass
    return impact.full("no verified successful push in history")


def main(workflow):
    choice = choose(workflow, os.environ)
    report = choice.report()
    print(report)
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
        summary.write(
            "### Affected checks (shadow only)\n\n" + "\n".join("    " + line for line in report.splitlines()) + "\n"
        )


if __name__ == "__main__":
    main(sys.argv[1])
