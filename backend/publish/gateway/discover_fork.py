"""One asynchronous fork request per creator and catalogue across games and retries."""

import threading
import time

from .. import publish_github
from .discover_listing import require

_LOCK = threading.Lock()
_PENDING = {}
# A lost POST response can also mean GitHub never accepted the request.
_RECONCILE_SECONDS = 120


def name(account):
    return account.login + "/discover"


def _request(account, upstream, key):
    with _LOCK:
        now = time.monotonic()
        if _PENDING.get(key, 0) > now:
            return False
        _PENDING[key] = now + _RECONCILE_SECONDS
    try:
        publish_github.request(account, f"repos/{upstream}/forks", method="POST", body={"default_branch_only": True})
    except publish_github.GitHubError as error:
        # A definite refusal can be retried after fixing access. An ambiguous
        # transport failure needs the same read-back as an accepted request.
        if error.status in (401, 403, 404, 429) or error.code in ("GH_MISSING", "GH_INACTIVE", "GH_SIGNED_OUT"):
            with _LOCK:
                _PENDING.pop(key, None)
        raise
    return True


def ensure(account, upstream):
    target = name(account)
    key = account.id, upstream
    fork, _ = publish_github.request(account, "repos/" + target, missing=True)
    if fork is None and _request(account, upstream, key):
        fork, _ = publish_github.request(account, "repos/" + target, missing=True)
    if fork is None:
        raise publish_github.GitHubError("FORK_PENDING", "GitHub is preparing your fork. Retry the submission.")
    with _LOCK:
        _PENDING.pop(key, None)
    require(
        fork["full_name"].lower() == target.lower()
        and fork["owner"]["id"] == account.id
        and fork["private"] is False
        and fork.get("fork") is True
        and fork["permissions"]["push"] is True
        and (fork.get("source") or fork.get("parent") or {}).get("full_name") == upstream,
        f"{target} is not your public fork of {upstream}.",
    )
    return fork
