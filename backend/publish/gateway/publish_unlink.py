"""Free a game from a repository it can no longer be uploaded to. Its next upload is a first one."""

from __future__ import annotations

from pathlib import Path

from ...game import game_card, release
from ...library.gateway import JobError
from .. import publish_github
from . import publish_copy, publish_destination, publish_git, reviews


def target(root: Path) -> dict | None:
    """What an unlink would forget: ``{repo, repoId, revision}``, ``revision`` the digest of both records."""
    record, pending = release.published(root), release.pending(root)
    receipt = pending or record
    if not receipt:
        return None
    return {"repo": receipt.get("repo"), "repoId": receipt.get("repoId"), "revision": reviews.digest([record, pending])}


def unlink(root: Path, params: dict) -> dict:
    """Forget the reviewed records, once GitHub answers again that the repository is lost to their owner."""
    reviewed = {key: params.get(key) for key in ("repo", "repoId", "revision")}
    if not params.get("account") or target(root) != reviewed:
        raise _changed()
    account = publish_github.identity(params["account"])
    if account.id != params.get("accountId") or not _lost(root, account):
        raise _changed()
    with game_card.folder_lock(root):
        if target(root) != reviewed:
            raise _changed()
        release.forget_publish(root)
    return {"ok": True}


def _lost(root: Path, account) -> bool:
    pending = release.pending(root)
    receipt = pending or release.published(root)
    if pending:
        found, _ = publish_git.read_remote(account, receipt["repo"], expected_id=receipt["repoId"])
        unknown, lost = found["state"] == "unknown", bool(publish_destination.lost(account, receipt, found))
    else:
        with publish_copy.staging(root) as work:
            remote = publish_destination.read(account, receipt["repo"], "", receipt, "current", work)
        unknown, lost = any(item["code"] == "REPO_UNKNOWN" for item in remote.problems), remote.lost
    if unknown:
        raise JobError("REPO_UNKNOWN", f"GitHub did not say whether {receipt['repo']} exists.")
    return lost


def _changed() -> JobError:
    return JobError("REVIEW_CHANGED", "The repository, account or upload changed. Check again.")
