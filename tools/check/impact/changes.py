"""Collect both sides of moves and include all local edits."""

import subprocess


def git(root, *args):
    return subprocess.check_output(["git", *args], cwd=root, stderr=subprocess.PIPE).decode("utf-8")


def paths(root, *args):
    return set(git(root, *args).split("\0")) - {""}


def changes(root, base, local=True):
    old = git(root, "rev-parse", "--verify", "--end-of-options", base + "^{commit}").strip()
    if local:
        old = git(root, "merge-base", old, "HEAD").strip()
    diff = ("diff", "--no-ext-diff", "--no-renames", "--name-only", "-z")
    names = paths(root, *diff, old, "HEAD", "--")
    if local:
        names |= paths(root, *diff, "--cached", "HEAD", "--")
        names |= paths(root, *diff, "--")
        names |= paths(root, "ls-files", "--others", "--exclude-standard", "-z")
    return names
