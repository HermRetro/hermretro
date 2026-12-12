"""Patch and RC numbering and the version-only pull request into dev."""

from __future__ import annotations

import json
import re
import tempfile
from pathlib import Path

from .remote import REMOTE, WAITING, Stop, run

BASE = "dev"
VERSION_LINE = re.compile(r"^version:[ \t]*[\"']?([^\"'\s#]+)[\"']?.*$", re.MULTILINE)
STABLE_TAG = re.compile(r"^v(\d+)\.(\d+)\.(\d+)$")
RC_TAG = re.compile(r"^v(\d+\.\d+\.\d+)-rc\.(\d+)$")


def manifest_version(text: str) -> str:
    match = VERSION_LINE.search(text)
    if not match:
        raise Stop("plugin.yaml has no version: line")
    return match.group(1)


def with_version(text: str, version: str) -> str:
    match = VERSION_LINE.search(text)
    if not match:
        raise Stop("plugin.yaml has no version: line")
    return text[: match.start(1)] + version + text[match.end(1) :]


def parse(version: str) -> tuple[int, int, int]:
    match = STABLE_TAG.match(f"v{version}")
    if not match:
        raise Stop(f"{version!r} is not X.Y.Z")
    return tuple(int(part) for part in match.groups())


def next_patch(version: str) -> str:
    major, minor, patch = parse(version)
    return f"{major}.{minor}.{patch + 1}"


def last_stable(tags: list[str]) -> str | None:
    stable = [tuple(int(part) for part in match.groups()) for tag in tags if (match := STABLE_TAG.match(tag))]
    return ".".join(map(str, max(stable))) if stable else None


def last_rc(tags: list[str], version: str) -> str | None:
    numbers = [int(match.group(2)) for tag in tags if (match := RC_TAG.match(tag)) and match.group(1) == version]
    return f"v{version}-rc.{max(numbers)}" if numbers else None


def next_rc(tags: list[str], version: str) -> str:
    latest = last_rc(tags, version)
    return f"v{version}-rc.{int(latest.rsplit('.', 1)[1]) + 1 if latest else 1}"


def version_pull_request(version: str) -> None:
    branch = f"chore/release-{version}"
    prs = json.loads(run("gh", "pr", "list", "--head", branch, "--base", BASE, "--state", "all", "--json", "state,url"))
    if live := [pr for pr in prs if pr["state"] == "OPEN"]:
        raise Stop(f"the version pull request is {live[0]['url']}: merge it when CI is green, then run again", WAITING)
    if closed := [pr for pr in prs if pr["state"] == "CLOSED"]:
        raise Stop(
            f"{closed[0]['url']} was closed without merging: reopen it, or delete the branch {branch} on "
            f"{REMOTE}, then run again"
        )
    if run("git", "ls-remote", "--heads", REMOTE, branch):
        # An earlier run pushed the branch, then stopped before the pull request: open it if it is only the version.
        run("git", "fetch", "-q", REMOTE, branch)
        changed = run("git", "diff", "--name-only", f"{REMOTE}/{BASE}...{REMOTE}/{branch}").split()
        said = manifest_version(run("git", "show", f"{REMOTE}/{branch}:plugin.yaml"))
        parent = run("git", "merge-base", f"{REMOTE}/{BASE}", f"{REMOTE}/{branch}")
        expected = with_version(run("git", "show", f"{parent}:plugin.yaml"), version)
        if (
            changed != ["plugin.yaml"]
            or said != version
            or run("git", "show", f"{REMOTE}/{branch}:plugin.yaml") != expected
        ):
            raise Stop(
                f"{REMOTE}/{branch} changes {changed} to version {said}, not only the version line to {version}: "
                "delete that branch, then run again"
            )
    else:
        with tempfile.TemporaryDirectory(prefix="hermretro-release-") as folder:
            tree = Path(folder) / "tree"
            run("git", "worktree", "add", "-q", "--detach", str(tree), f"{REMOTE}/{BASE}")
            try:
                manifest = tree / "plugin.yaml"
                manifest.write_text(with_version(manifest.read_text(encoding="utf-8"), version), encoding="utf-8")
                run("git", "-C", str(tree), "commit", "-q", "-am", f"chore(release): version {version}")
                run("git", "-C", str(tree), "push", "-q", REMOTE, f"HEAD:refs/heads/{branch}")
            finally:
                run("git", "worktree", "remove", str(tree))
    title, body = (
        f"chore(release): version {version}",
        f"## Summary\n\nSet the plugin version to {version}.\n\n## Why\n\nPrepare the next release.\n\n## Testing\n\nCI checks the version change. Full qualification follows the merge.",
    )
    url = run("gh", "pr", "create", "--base", BASE, "--head", branch, "--title", title, "--body", body)
    raise Stop(f"opened {url}: merge it when CI is green, then run again", WAITING)
