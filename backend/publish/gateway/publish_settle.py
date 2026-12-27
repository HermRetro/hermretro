"""GitHub is reached only through ``publish_github`` and ``publish_git``.

Only the refs decide. Its version tag or its branch at its commit (which only that push could have put there)
finishes it: the release's writes in the game and its record, though the branch may have moved since. Both refs as
they were before the push drop it: nothing went out. Refs that changed without holding its commit are someone else's
push (``REMOTE_MOVED``) and drop it too. Everything else keeps it for a later check that can read the refs: GitHub not
answering or showing another account no such repository (``PUBLISH_UNCONFIRMED``), and its owner finding it gone or
replaced (``REPO_GONE``), which a sign-in without access to private repositories also looks like.
"""

from __future__ import annotations

from pathlib import Path

from ...install import install_git
from .. import publish_github
from ...game import game_card, release
from . import discover_listing, publish_copy, publish_destination, publish_git


class SettleError(Exception):
    """What settling found instead of an outcome: ``code``, a sentence and ``details`` (``repo``, ``version``,
    ``problems``)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details


def settle(root: Path, account, failed: publish_git.PublishGitError | None = None) -> dict | None:
    """The pending push settled (module docstring): ``{result: finished|dropped, repo, version, tag, commit, url}``, or
    None when there is none. With the push's own error ``failed`` and both refs as they were, that error: GitHub
    refused it. Raises ``SettleError`` (``PUBLISH_UNCONFIRMED`` keeps the record)."""
    pending = release.pending(root)
    if not pending:
        return None
    repo, commit = str(pending.get("repo")), pending.get("commit")
    if not publish_github.valid_repo(repo):  # no lookup could ever settle a record that names no repository
        release.clear_pending(root)
        raise SettleError("REPO_GONE", "The record of the last push names no repository.")
    try:
        found, read_refs = publish_git.read_remote(account, repo, expected_id=pending.get("repoId"))
    except publish_github.GitHubError as error:
        raise _unconfirmed(pending, error.message) from error
    if found["state"] == "unknown":
        raise _unconfirmed(pending, "GitHub did not answer.")
    lost = publish_destination.lost(account, pending, found)
    if lost and lost["code"] == "REPO_GONE":
        raise SettleError(lost["code"], lost["message"])
    if found["state"] == "missing" or found["id"] != pending.get("repoId"):
        why = (
            f"GitHub does not show {repo} to {account.login}: it was made private, deleted, or is another account's. "
            "Once it is public again, or signed in as the account that pushed, check again."
        )
        raise _unconfirmed(pending, why)
    if not lost:  # a transferred repository keeps the name its uploader knows, so it can be unlinked
        repo = pending["repo"] = found["fullName"]
    try:
        refs = read_refs()
    except publish_git.PublishGitError as error:
        raise _unconfirmed(pending, error.message) from error
    branch, tag = refs.get(f"refs/heads/{pending.get('branch')}"), refs.get(f"refs/tags/{pending.get('tag')}")
    if install_git.is_commit(commit) and commit in (branch, tag):
        finish(root, pending)
        return _settled("finished", pending)
    release.clear_pending(root)
    if branch == pending.get("old") and tag is None:
        if failed is None:
            return _settled("dropped", pending)
        if failed.code != "REMOTE_MOVED":
            raise SettleError(failed.code, failed.message, **failed.details)
    raise SettleError("REMOTE_MOVED", f"{repo} changed while the game was being published.")


def finish(root: Path, pending: dict) -> None:
    """The release's writes in the game and its record, once GitHub has the push."""
    with game_card.folder_lock(root):
        previous = release.published(root) or {}
        if previous.get("commit") == pending["commit"]:
            release.clear_pending(root)
            return
        source, written = pending.get("source", True), pending["release"]
        if "original" in pending and release.payload_digest(root, source=source) != pending["original"]:
            # Never replay a snapshot over edits made while uploading or while offline.
            publish_copy.write_release(root, {**written, "fields": {}}, tidy_art=False)
        else:
            publish_copy.write_release(root, written, tidy_art=source)
        where = {key: pending[key] for key in ("repoId", "accountId", "branch", "tag") if key in pending}
        files, listed = pending.get("files", {}), discover_listing.newest(previous)
        if listed and discover_listing.LISTING not in files:
            where["listed"] = listed
        release.record_publish(
            root,
            repo=pending["repo"],
            commit=pending["commit"],
            version=pending["version"],
            source=pending.get("source", True),
            payload=pending["payload"],
            baseline=pending.get("baseline", pending["payload"]),
            files=files,
            **where,
        )
        release.clear_pending(root)


def _settled(result: str, pending: dict) -> dict:
    repo = pending["repo"]
    return {"result": result, "repo": repo, "version": pending.get("version"), "tag": pending.get("tag"),
            "commit": pending.get("commit"), "url": f"https://{publish_github.HOST}/{repo}"}  # fmt: skip


def _unconfirmed(pending: dict, why: str) -> SettleError:
    text = f"Whether {pending.get('repo')} took version {pending.get('version')} is not known yet: {why}"
    return SettleError("PUBLISH_UNCONFIRMED", text, repo=pending.get("repo"), version=pending.get("version"))
