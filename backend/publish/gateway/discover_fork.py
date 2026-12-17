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


class _Fork:
    """A single account can submit different games on separate job threads."""

    def __init__(self):
        self.lock = threading.Lock()
        self.pending_until = 0

    def find(self, account, upstream, target):
        with self.lock:
            fork, _ = publish_github.request(account, "repos/" + target, missing=True)
            if fork is None and time.monotonic() >= self.pending_until:
                try:
                    publish_github.request(
                        account, f"repos/{upstream}/forks", method="POST", body={"default_branch_only": True}
                    )
                except publish_github.GitHubError as error:
                    if error.write_possible:
                        self.pending_until = time.monotonic() + _RECONCILE_SECONDS
                    raise
                self.pending_until = time.monotonic() + _RECONCILE_SECONDS
                fork, _ = publish_github.request(account, "repos/" + target, missing=True)
            if fork is None:
                raise publish_github.GitHubError("FORK_PENDING", "GitHub is preparing your fork. Retry the submission.")
            self.pending_until = 0
            return fork


def ensure(account, upstream):
    target = name(account)
    with _LOCK:
        state = _PENDING.setdefault((account.id, upstream), _Fork())
    fork = state.find(account, upstream, target)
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
