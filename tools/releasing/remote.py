"""One leased release journal shared by every clone. No local tag, checkout or branch reset."""

from __future__ import annotations

import fcntl
import json
import os
import subprocess
from contextlib import contextmanager
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REMOTE = "origin"
CONTROL = "refs/heads/release-control"
MAIN = "refs/heads/main"
DEV = "refs/heads/dev"
WAITING = 2


class Stop(Exception):
    def __init__(self, message: str, code: int = 1):
        super().__init__(message)
        self.code = code


def run(*command: str, env: dict | None = None, data: str | None = None, strip: bool = True) -> str:
    done = subprocess.run(command, cwd=ROOT, capture_output=True, text=True, env=env, input=data)
    if done.returncode:
        raise Stop(f"{' '.join(command)} failed: {(done.stderr or done.stdout).strip()}")
    return done.stdout.strip() if strip else done.stdout


@contextmanager
def locked():
    directory = Path(run("git", "rev-parse", "--path-format=absolute", "--git-common-dir"))
    with (directory / "hermretro-release.lock").open("a") as stream:
        try:
            fcntl.flock(stream, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            raise Stop("another release command is running in this checkout")
        yield


def refs() -> dict[str, str]:
    found = {}
    for line in run(
        "git", "ls-remote", REMOTE, "HEAD", CONTROL, MAIN, DEV, "refs/tags/v*", "refs/heads/release-candidates/*"
    ).splitlines():
        sha, name = line.split("\t")
        found[name.removesuffix("^{}")] = sha
    if found["HEAD"] != found[MAIN]:
        raise Stop("the default branch does not resolve to main")
    return found


def journal(tip: str | None, *, observe=False) -> dict:
    if not tip:
        return {}
    if observe:
        message = run("gh", "api", f"repos/{{owner}}/{{repo}}/git/commits/{tip}", "--jq", ".message")
    else:
        run("git", "fetch", "-q", "--no-tags", REMOTE, CONTROL)
        message = run("git", "show", "-s", "--format=%B", tip)
    return json.loads(message)


def transition(tip: str | None, state: dict, *changes: tuple[str, str, str]) -> str:
    """Publish a journal entry and all its ref changes together. Empty expected value means absent."""
    tree = run("git", "mktree", data="")
    parent = ["-p", tip] if tip else []
    commit = run("git", "commit-tree", tree, *parent, data=json.dumps(state, sort_keys=True))
    updates = [(CONTROL, tip or "", commit), *changes]
    leases = [f"--force-with-lease={name}:{old}" for name, old, _ in updates]
    specs = [f"{new}:{name}" for name, _, new in updates]
    run("git", "push", "--atomic", *leases, REMOTE, *specs, env={**os.environ, "HERMES_RELEASE": "1"})
    return commit


def candidate_ref(state: dict) -> str:
    return f"refs/heads/{state['branch']}"


def tag_ref(state: dict) -> str:
    return f"refs/tags/{state['tag']}"


def promote(tip: str, state: dict) -> str:
    sha, before = state["sha"], state["main"]
    if before == sha or run("git", "merge-base", before, sha) != before:
        raise Stop("main must fast-forward from the frozen main commit")
    changes = [(tag_ref(state), "", sha)]
    if not state["rc"]:
        changes.append((MAIN, before, sha))
    return transition(tip, {**state, "phase": "promoted"}, *changes)
