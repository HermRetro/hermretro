"""Start a run again when the only thing wrong is a Mac GitHub never provided (.github/workflows/retry.yml)."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from ci import release_gate

MISSING = "The job was not acquired by Runner"
SUMMARIES = {"All checks pass", release_gate.MAC_SUMMARY, release_gate.MAC_PARTIAL, "Release ready"}


def gh(*args):
    return subprocess.check_output(["gh", "api", *args], text=True, timeout=30)


def messages(job):
    return [a["message"] for a in json.loads(gh(f"repos/{release_gate.REPOSITORY}/check-runs/{job}/annotations"))]


def missing(jobs):
    """The jobs no Mac came for, or none when any job failed or was cancelled for another reason."""
    found = []
    for job in jobs:
        if job["conclusion"] in ("success", "skipped") or job["name"].split(" / ")[-1] in SUMMARIES:
            continue
        mac = any(label.startswith("macos") for label in job["labels"])
        if not mac or job["runner_name"] or not any(said.startswith(MISSING) for said in messages(job["id"])):
            return []
        found.append(job["name"])
    return found


def replaced(run):
    """A second attempt outlives a newer push (its concurrency group is its own), and only that push needs a Mac.

    The night and the cache warming have no newer run to leave it to, so they finish on their own commit.
    """
    item = release_gate.api(f"runs/{run}")
    if item["event"] not in ("pull_request", "push"):
        return False
    branch = f"heads/{item['head_branch']}"
    refs = json.loads(gh(f"repos/{item['head_repository']['full_name']}/git/matching-refs/{quote(branch)}"))
    return [ref["object"]["sha"] for ref in refs if ref["ref"] == f"refs/{branch}"] != [item["head_sha"]]


def main(run):
    found = missing(release_gate.jobs(run))
    if found and replaced(run):
        print("Left alone: its branch has moved on")
    elif found:
        gh("--method", "POST", f"repos/{release_gate.REPOSITORY}/actions/runs/{run}/rerun-failed-jobs")
        print("Started again, no Mac came for: " + ", ".join(found))
    else:
        print("Left alone: a job failed or was cancelled for another reason")


if __name__ == "__main__":
    try:
        main(int(sys.argv[1]))
    except (KeyError, ValueError, subprocess.SubprocessError) as error:
        sys.exit(f"{error}\nFIX: gh run rerun {sys.argv[1]} --failed")
