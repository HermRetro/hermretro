"""Durable per-PR scheduling. The network is never inside the game or ledger lock."""

import logging
import threading
import time

from ..publish import publish_github
from ..library.gateway import JobError
from . import github, records

PERIOD = 300
MAX_BACKOFF = 3600
_guard = threading.Lock()
_running = False
_log = logging.getLogger(__name__)


def _feedback(account, item, pull):
    number = item["number"]
    notes = []
    for route, kind, count in [
        (f"issues/{number}/comments", "comment", pull.get("comments")),
        (f"pulls/{number}/comments", "inline", pull.get("review_comments")),
        (f"pulls/{number}/reviews", "review", None),
    ]:
        if count == 0:
            continue
        page = 1
        while True:
            rows = github.api(account, item["repo"], f"/{route}?per_page=100&page={page}")
            github.require(isinstance(rows, list))
            for row in rows:
                if row.get("state") == "PENDING":
                    continue
                who = (row.get("user") or {}).get("login", "GitHub")
                body = str(row.get("body") or "")
                text = records.feedback_body(who, body)
                if not text and not row.get("state"):
                    continue
                note = {
                    "id": f"{kind}-{row['id']}",
                    "author": who,
                    "text": text,
                    "state": row.get("state"),
                    "path": row.get("path"),
                    "at": row.get("submitted_at") or row.get("created_at") or "",
                    "revision": row.get("commit_id"),
                }
                # Older ledgers hashed the first 1,000 characters before stripping hidden bot metadata.
                if who.endswith("[bot]") and text != (legacy := " ".join(body.split())[:1000]):
                    note["legacyText"] = legacy
                notes.append(note)
            if len(rows) < 100:
                break
            page += 1
            if page > 20:
                raise JobError("TOO_MANY", "This discussion is too long to sync. Open the PR on GitHub.")
    return sorted(notes, key=lambda n: n["at"])


def _checks(account, item, head):
    # A fork or an organization may restrict checks independently of PR access.
    try:
        base = "/commits/" + head
        runs = github.api(account, item["repo"], base + "/check-runs?per_page=100")
        status = github.api(account, item["repo"], base + "/status")
        checks = [run for run in runs["check_runs"]]
        failed = [
            run["name"]
            for run in checks
            if run.get("conclusion") in ("failure", "timed_out", "cancelled", "action_required", "startup_failure")
        ]
        if status.get("state") in ("error", "failure"):
            failed.append("Commit status")
        if failed:
            return "failed", failed[:10]
        if (
            any(not run.get("conclusion") for run in checks)
            or status.get("total_count")
            and status["state"] == "pending"
        ):
            return "pending", []
        if len(checks) < runs.get("total_count", 0):
            return "unknown", []
        return ("passed" if checks or status.get("total_count") else None), []
    except publish_github.GitHubError as error:
        if error.status not in (403, 404) or error.retry_after is not None:
            raise
        return "unknown", []


def inspect(item):
    account = github.account_for(item)
    pr = github.api(account, item["repo"], "/pulls/" + str(item["number"]))
    github.match(pr, item)
    state = "merged" if pr.get("merged") else pr["state"]
    github.require(state in ("open", "closed", "merged"))
    head = pr["head"]["sha"]
    result = {
        "state": state,
        "remoteHead": head,
        "title": pr["title"],
        "commits": pr["commits"],
        "mergedAt": pr.get("merged_at"),
        "mergeCommit": pr.get("merge_commit_sha"),
        "conflict": pr.get("mergeable") is False,
        "closedAt": pr.get("closed_at"),
    }
    if state != "open":
        return pr, result
    notes = _feedback(account, item, pr)
    latest = {}
    for note in notes:
        if note["state"] in ("APPROVED", "CHANGES_REQUESTED", "DISMISSED"):
            latest[note["author"]] = note
    states = {n["state"] for n in latest.values() if n["revision"] == head}
    result["review"] = "changes" if "CHANGES_REQUESTED" in states else "approved" if "APPROVED" in states else None
    result["feedback"] = notes[-30:]
    result["checks"], result["failed"] = _checks(account, item, head)
    return pr, result


def apply(data, item, result, now):
    old = dict(item)
    item.update(result, checked=now, failures=0, next=now + PERIOD, error=None)
    if result["state"] != "open":
        if old["state"] != item["state"]:
            records.event(data, item["state"], item, item["title"])
        return
    if old["state"] == "closed":
        records.event(data, "reopened", item, "Reopened")
    seen = set(item.get("seen", []))
    repairs = {}
    for note in item["feedback"]:
        legacy = note.pop("legacyText", None)
        key = records.reviews.digest(note)
        if key not in seen and note["author"] != item["login"] and note["text"]:
            prefix = "@" + note["author"] + " · "
            if legacy and records.reviews.digest({**note, "text": legacy}) in seen:
                repairs.setdefault(prefix + legacy, []).append(prefix + note["text"])
            else:
                records.event(data, "comment", item, prefix + note["text"])
        seen.add(key)
    if repairs:
        records.restore_notices(data, item["number"], repairs)
    item["seen"] = [records.reviews.digest(n) for n in item["feedback"]]
    for name, value, text in (
        ("checks", "failed", "Checks failed: " + ", ".join(item["failed"])),
        ("conflict", True, "Resolve changes on the target branch."),
        ("review", "approved", "Approved"),
        ("review", "changes", "Changes requested"),
    ):
        if old.get(name) != value and item.get(name) == value:
            records.event(data, str(value) if name != "conflict" else "conflict", item, text)
    if item["remoteHead"] != item["head"] and item["remoteHead"] != old.get("remoteHead"):
        records.event(data, "changed", item, "Someone updated this PR on GitHub. Review the new revision.")


def reconcile(root, initial, force):
    pending = initial.get("pending")
    if not pending or not force and initial.get("recheck", 0) > time.time():
        return
    with records.locked(root) as data:
        if data.get("pending") != pending or not force and data.get("recheck", 0) > time.time():
            return
        data["recheck"] = time.time() + PERIOD
        records.save(root, data)
    account = github.account_for(pending)
    pr = github.find_submission(account, pending)
    if pr:
        with records.locked(root, wait=True) as data:
            if data.get("pending") == pending and data["key"] == initial["key"]:
                github.settle(root, data, pr)


def refresh(root, *, force=False):
    initial = records.read(root)
    if initial["paused"] and not force:
        return
    if initial.get("pending"):
        try:
            reconcile(root, initial, force)
        except Exception:
            _log.debug("Could not confirm a pending contribution", exc_info=True)
        initial = records.read(root)
    watched = ("open", "closed") if force else ("open",)
    for old in initial["pulls"]:
        now = time.time()
        if old["state"] not in watched or (old.get("next", 0) > now and not force):
            continue
        with records.locked(root) as current:
            if current.get("paused") and not force:
                return
            item = records.lookup(current, old["number"])
            if item["state"] not in watched or item.get("lease", 0) > now or (item.get("next", 0) > now and not force):
                continue
            item["lease"] = now + 180
            records.save(root, current)
        problem = None
        try:
            pr, result = inspect(item)
        except Exception as error:
            problem = error
        with records.locked(root, wait=True) as data:
            if data["key"] != initial["key"]:
                return
            live = records.lookup(data, item["number"])
            if live.get("lease") != item["lease"]:
                continue
            live.pop("lease")
            if live["head"] == item["head"] and (force or not data["paused"]):
                if problem is None:
                    # GitHub can catch up between the recovery read and this poll. Confirm our exact
                    # commit before comparing the remote head with the last submitted revision.
                    pending = data.get("pending")
                    if (
                        pending
                        and pending.get("number") == live["number"]
                        and pending["parent"] == live["head"]
                        and pending["head"] == result["remoteHead"]
                        and pending["user"] == live["user"]
                    ):
                        github.record_submission(data, pr)
                    apply(data, live, result, now)
                    data["checked"] = now
                else:
                    if getattr(problem, "code", None) in ("GH_SIGNED_OUT", "GH_MISSING"):
                        data["setup"] = True
                    failures = live.get("failures", 0) + 1
                    delay = max(
                        getattr(problem, "retry_after", 0) or 0, min(MAX_BACKOFF, 30 * 2 ** min(7, failures - 1))
                    )
                    fallback = (
                        "GitHub sync interrupted. Retrying automatically."
                        if live["state"] == "open"
                        else "Could not refresh this closed PR."
                    )
                    message = getattr(problem, "message", None) or fallback
                    if live.get("error") != message:
                        records.event(data, "offline", live, message)
                    live.update(error=message, failures=failures, next=now + delay)
            records.save(root, data)
    if force:
        schedule()


def _run():
    global _running
    try:
        for root in records.roots():
            try:
                refresh(root)
            except Exception:
                _log.debug("Could not check game contributions", exc_info=True)
    finally:
        with _guard:
            _running = False
        schedule()


def schedule():
    """Resume at the persisted due times, only for games with open or interrupted requests."""
    global _running
    with _guard:
        if _running or not next(records.roots(), None):
            return
        timer = threading.Timer(30, _run)
        timer.daemon = True
        _running = True
        timer.start()
