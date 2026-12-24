"""Where an upload goes: the repository as GitHub has it now, held against this game's record of its last upload.

A recorded game follows its repository by id, so an account or a repository renamed on GitHub stays the same one.
Commits made on GitHub are built on when they descend from the recorded one: the review lists what they changed.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path

from ...game import layout
from . import publish_git


@dataclass(frozen=True)
class Destination:
    """``info`` is ``{state, fullName, url, id, branch, old, available, visibility}``, ``problems`` what stops the
    upload, ``lost`` whether GitHub just showed that this game can never go there again, and ``changed`` every path
    changed on GitHub since the last upload and whether it still exists there."""

    info: dict
    problems: list[dict]
    lost: bool = False
    changed: dict[str, bool] = field(default_factory=dict)


def read(account, repo: str, tag: str, record: dict | None, visibility: str, work: Path) -> Destination:
    """Only a reviewed repository of the signed-in account itself, under the very name asked for (``OTHER_ACCOUNT``,
    ``REPO_PRIVATE``, ``REPO_RENAMED``): a repository of an organization or of another account is not published to."""
    found, read_refs = publish_git.read_remote(account, repo, expected_id=(record or {}).get("repoId"))
    gone = lost(account, record, found) if record else None
    if gone:
        return Destination({"state": "missing", "available": False, "visibility": None}, [gone], lost=True)
    state, problems = found["state"], []
    own = _uploaded(account, record) if record else _names(account, repo)
    if not own and not (record and state == "found"):
        problems.append(_finding("OTHER_ACCOUNT", "", f"{repo} is not a repository of {account.login}."))
    if state == "missing":
        if record and own:
            text = f"GitHub does not show {repo} to {account.login}. Sign in again if it is private."
            problems.append(_finding("REPO_UNKNOWN", "", text))
        available = not record and not problems
        return Destination(
            {"state": state, "available": available, "visibility": None if record else visibility}, problems
        )
    if state == "unknown":
        details = {key: found[key] for key in ("status", "retryAfter") if key in found}
        unknown = _finding("REPO_UNKNOWN", "", f"GitHub did not say whether {repo} exists.", **details)
        return Destination({"state": state, **details}, [*problems, unknown])
    refs, branch = read_refs(), found["defaultBranch"]
    info = {"state": "occupied" if refs else "empty", "fullName": found["fullName"], "url": found["url"],
            "id": found["id"], "branch": branch, "old": refs.get(f"refs/heads/{branch}") if record else None,
            "available": not refs}  # fmt: skip
    owned = _owns(account, found)
    if not problems and not owned:
        problems.append(_finding("OTHER_ACCOUNT", "", f"{found['fullName']} is not a repository of {account.login}."))
    if found["fullName"].lower() != repo.lower() and not (record and found["id"] == record.get("repoId")):
        problems.append(_finding("REPO_RENAMED", "", f"GitHub knows {repo} as {found['fullName']}.",
                                 fullName=found["fullName"]))  # fmt: skip
    actual = "public" if found["public"] else "private" if found.get("private") else None
    info["visibility"] = actual
    if actual != visibility and not (record and visibility == "current" and actual):
        if actual == "private":
            problems.append(_finding("REPO_PRIVATE", "", f"{repo} is private. Choose Private or another repository."))
        else:
            problems.append(_finding("VISIBILITY", "", "Check the repository visibility before uploading."))
    if not found["canPush"]:
        problems.append(_finding("NO_ACCESS", "", f"The account {account.login} cannot push to {repo}."))
    moved, changed = None, {}
    if branch is None:
        problems.append(_finding("REPO_UNKNOWN", "", f"GitHub did not name {repo}'s default branch."))
    elif record and found["id"] != record.get("repoId"):
        problems.append(_finding("OTHER_REPO", "", f"{repo} is not the repository this game was published to."))
    elif record:
        moved, changed = since(account, record, found, refs, work)
        problems.extend([moved] if moved else [])
    elif refs:
        problems.append(_finding("REPO_NOT_EMPTY", "", f"{repo} already holds commits or tags."))
    if f"refs/tags/{tag}" in refs and not problems:
        problems.append(_finding("TAG_EXISTS", "", f"{repo} already has the tag {tag}."))
    return Destination(info, problems, bool(owned and moved and moved["code"] == "REMOTE_MOVED"), changed)


def lost(account, receipt: dict, found: dict) -> dict | None:
    """Why the repository ``receipt`` names is no longer this account's, or None. Only the account that uploaded can
    tell, signed in so that it sees its private repositories: any other gets the answer of a deleted one."""
    repo = str(receipt.get("repo"))
    if found["state"] == "unknown" or not _uploaded(account, receipt):
        return None
    if found["state"] == "missing":
        if not found["certain"]:
            return None
        return _finding("REPO_GONE", "", f"GitHub no longer shows {repo} to {account.login}.")
    if found["id"] != receipt.get("repoId"):
        return _finding("REPO_GONE", "", f"{repo} is now another repository.")
    if not _owns(account, found):
        return _finding("OTHER_ACCOUNT", "", f"{repo} now belongs to {found['owner']}.")
    return None


def since(account, record: dict, found: dict, refs: dict, work: Path) -> tuple[dict | None, dict[str, bool]]:
    """What stops an upload on top of the default branch (``BRANCH_CHANGED``, ``REMOTE_MOVED``), else what changed
    there since the recorded commit. A recorded branch that is gone was renamed."""
    repo, branch, recorded = found["fullName"], found["defaultBranch"], record.get("branch")
    head = refs.get(f"refs/heads/{branch}")
    if branch != recorded and f"refs/heads/{recorded}" in refs:
        text = f"{repo}'s default branch is now {branch}. Set it back to {recorded} on GitHub."
        return _finding("BRANCH_CHANGED", "", text), {}
    if head and head == record.get("commit"):
        return None, {}
    url = publish_git.remote_url(repo)
    changed = publish_git.changed_since(work, url, account, record.get("commit"), head) if head else None
    if changed is None:
        return _finding("REMOTE_MOVED", "", f"{repo} no longer holds the last uploaded version."), {}
    return None, changed


def _uploaded(account, receipt: dict) -> bool:
    """An account keeps its id through a rename. Receipts from before ``accountId`` only name its login."""
    number = receipt.get("accountId")
    return account.id == number if number else _names(account, str(receipt.get("repo")))


def _names(account, repo: str) -> bool:
    return repo.split("/")[0].lower() == account.login.lower()


def _owns(account, found: dict) -> bool:
    return (
        found["owner"].lower() == account.login.lower()
        and _names(account, found["fullName"])
        and found["ownerType"] == "User"
    )


_finding = layout.finding
