"""Discover creator actions. Only a confirmed submission may write to the creator's fork."""

import contextvars
import json
import re
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, UTC
from urllib.parse import urlencode

from ...game import release
from ...install import discover as catalogue, install_git, install_source
from ...library.gateway import JobError
from .. import publish_github
from . import discover_fork, discover_listing, discover_local, publish_game, publish_git
from .discover_listing import require

ACTIONS = ("discoverCheck", "discoverGallery", "discoverStatus", "discoverSubmit", "discoverWithdraw")
UPSTREAM = "HermRetro/discover"
WITHDRAWN = "<!-- withdrawn by creator -->"
CHANGES_REQUESTED = "Changes requested: "


def _api(account, path, *, repo=UPSTREAM, **options):
    return publish_github.request(account, f"repos/{repo}{path}", **options)


def _branch(identifier):
    return "hermretro/discover-" + identifier


def _verify(account, identifier, pr):
    head, base = pr["head"], pr["base"]
    require(
        type(pr["number"]) is int
        and pr["number"] > 0
        and pr["state"] in ("open", "closed")
        and pr["user"]["id"] == account.id
        and base["ref"] == "main"
        and base["repo"]["full_name"] == UPSTREAM
        and head["ref"] == _branch(identifier)
        and install_git.is_commit(head["sha"])
        and (
            pr["state"] == "closed"
            and head.get("repo") is None
            or head["repo"]["owner"]["id"] == account.id
            and head["repo"]["full_name"].lower() == discover_fork.name(account).lower()
        ),
        "This submission does not belong to this game and account.",
    )
    return pr


def _latest(account, identifier):
    query = urlencode(
        {
            "head": account.login + ":" + _branch(identifier),
            "state": "all",
            "base": "main",
            "sort": "created",
            "direction": "desc",
            "per_page": 1,
        }
    )
    pulls = _api(account, "/pulls?" + query)
    require(isinstance(pulls, list) and len(pulls) <= 1)
    return _verify(account, identifier, pulls[0]) if pulls else None


def _reviewed_file(account, identifier, pr):
    files = _api(account, f"/pulls/{pr['number']}/files?per_page=2")
    return _listing_blob(identifier, files)


def _listing_blob(identifier, files):
    require(
        isinstance(files, list)
        and len(files) == 1
        and files[0]["filename"] == f"games/{identifier}.json"
        and files[0]["status"] in ("added", "modified"),
        "This pull request is not a single Discover listing.",
    )
    return files[0]["sha"]


def _answer(pr, status, feedback=""):
    answer = {"ok": True, "status": status}
    if pr:
        number = pr["number"]
        answer.update(number=number, url=f"https://github.com/{UPSTREAM}/pull/{number}")
    if feedback:
        answer["feedback"] = publish_github.scrub(feedback)
    return answer


def _status(account, pr, entry):
    if not pr:
        return _answer(None, "none")
    if pr.get("merged_at"):
        if not entry:
            return _answer(None, "none")
        live = catalogue.lookup(entry["id"]) == entry
        if not live:
            file = _api(account, f"/contents/games/{entry['id']}.json?ref={pr['head']['sha']}", missing=True)
            if not file or file.get("sha") != publish_git.blob_id(_content(entry).encode()):
                return _answer(None, "none")
            # A merge is not evidence of public availability. Allow one publisher
            # run and propagation, then stop polling without guessing why it is absent.
            merged = datetime.fromisoformat(pr["merged_at"])
            if datetime.now(UTC) - merged >= timedelta(minutes=15):
                return _answer(pr, "notLive")
        return _answer(pr, "live" if live else "publishing")
    if pr["state"] == "closed":
        if not entry or _reviewed_file(account, entry["id"], pr) != publish_git.blob_id(_content(entry).encode()):
            return _answer(None, "none")
        if WITHDRAWN in (pr.get("body") or ""):
            return _answer(pr, "withdrawn")
    head = pr["head"]["sha"]
    reviews = _api(account, f"/pulls/{pr['number']}/reviews?per_page=100")
    for review in reversed(reviews):
        if review.get("commit_id") != head:
            continue
        if (
            review.get("author_association") not in ("MEMBER", "OWNER", "COLLABORATOR")
            and (review.get("user") or {}).get("type") != "Bot"
        ):
            continue
        body = review.get("body") or ""
        if pr["state"] == "closed" and body.startswith("Rejected: "):
            return _answer(pr, "rejected", body)
        if review["state"] == "APPROVED":
            break
        requested = review["state"] == "CHANGES_REQUESTED" or (
            review["state"] == "COMMENTED" and body.startswith(CHANGES_REQUESTED)
        )
        if pr["state"] == "open" and requested:
            return _answer(pr, "changesRequested", body.removeprefix(CHANGES_REQUESTED))
    if pr["state"] == "closed":
        return _answer(pr, "rejected")
    # Fork runs can have no pull_requests association. Do not trust a namesake
    # check or the previous attempt at submitting an unchanged branch.
    runs = _api(account, f"/actions/workflows/verify.yml/runs?event=pull_request&head_sha={head}&per_page=1")
    run = next(iter(runs["workflow_runs"]), None)
    if not run or not (
        run["event"] == "pull_request"
        and run["path"] == ".github/workflows/verify.yml"
        and run["repository"]["full_name"] == UPSTREAM
        and run["head_sha"] == head
        and run["head_branch"] == pr["head"]["ref"]
        and run["head_repository"]["id"] == pr["head"]["repo"]["id"]
        and run["created_at"] >= pr["created_at"]
        and (
            run["pull_requests"] == []
            or any(item["number"] == pr["number"] and item["head"]["sha"] == head for item in run["pull_requests"])
        )
    ):
        return _answer(pr, "checking")
    if "action_required" in (run["status"], run.get("conclusion")):
        return _answer(pr, "awaitingApproval")
    if run["status"] != "completed":
        return _answer(pr, "checking")
    if run["conclusion"] == "success":
        return _answer(pr, "inReview")
    if run.get("conclusion") in ("cancelled", "timed_out", "startup_failure", "stale"):
        return _answer(pr, "unavailable")
    feedback = _feedback(account, run)
    state = "unavailable" if feedback.startswith("Verification unavailable.") else "failed"
    return _answer(pr, state, feedback)


def _feedback(account, run):
    # Fetch details only on failure and only from the exact workflow attempt.
    jobs = _api(account, f"/actions/runs/{run['id']}/attempts/{run['run_attempt']}/jobs?per_page=100")
    for job in jobs["jobs"]:
        if job["name"] != "Verify submission" or job["head_sha"] != run["head_sha"]:
            continue
        prefix = f"https://api.github.com/repos/{UPSTREAM}/check-runs/"
        url = job.get("check_run_url") or ""
        if url.startswith(prefix) and url[len(prefix) :].isdigit():
            annotations = _api(account, f"/check-runs/{url[len(prefix) :]}/annotations?per_page=25")
            for item in annotations:
                message = item.get("message") or ""
                exit_code = re.fullmatch(r"Process completed with exit code \d+\.", message)
                if item.get("annotation_level") == "failure" and message and not exit_code:
                    return message
    return "Verify submission failed."


def _content(entry):
    return json.dumps(entry, ensure_ascii=False, indent=2, sort_keys=True) + "\n"


def _reference(account, repo, branch):
    ref = _api(account, "/git/ref/heads/" + branch, repo=repo, missing=True)
    if ref is None:
        return None
    require(ref["ref"] == "refs/heads/" + branch and install_git.is_commit(ref["object"]["sha"]))
    return ref["object"]["sha"]


def _submission_head(account, target, identifier, previous, tip, pr):
    if pr and pr.get("merged_at") and previous == pr["head"]["sha"]:
        return None
    current = _api(account, "/git/commits/" + previous, repo=target)
    prefix = f"Submit games/{identifier}.json from "
    message = current["message"]
    unrelated = "The submission branch has unrelated changes."
    require(message.startswith(prefix) and install_git.is_commit(message[len(prefix) :]), unrelated)
    if pr and previous == pr["head"]["sha"]:
        if pr["state"] == "closed":
            _reviewed_file(account, identifier, pr)
    else:
        # A ref write may have succeeded before the PR was opened. Compare against
        # the original upstream parent, even if main has advanced since that write.
        parents = current["parents"]
        require(len(parents) in (1, 2), unrelated)
        diff = _api(account, f"/compare/{tip}...{previous}?per_page=1", repo=target)
        require(diff["merge_base_commit"]["sha"] == parents[-1]["sha"], unrelated)
        _listing_blob(identifier, diff["files"])
    return current


def _submit(account, entry, pr):
    identifier = entry["id"]
    branch = _branch(identifier)
    updating = pr and pr["state"] == "open"
    if updating:
        blob = _reviewed_file(account, identifier, pr)
        if blob == publish_git.blob_id(_content(entry).encode()):
            status = _status(account, pr, entry)
            if status["status"] not in ("failed", "unavailable"):
                return status
    fork = discover_fork.ensure(account, UPSTREAM)
    target = fork["full_name"]
    previous = _reference(account, target, branch)
    if updating:
        require(
            pr["head"]["repo"]["id"] == fork["id"] and previous == pr["head"]["sha"],
            "The submission branch changed. Refresh its status.",
        )
    tip = _reference(account, UPSTREAM, "main")
    require(tip, "Discover is unavailable. Retry the submission.")
    current = _submission_head(account, target, identifier, previous, tip, pr) if previous else None
    tree = _api(account, "/git/commits/" + tip)["tree"]["sha"]
    require(install_git.is_commit(tip) and install_git.is_commit(tree))
    path = f"games/{identifier}.json"
    item = {"path": path, "mode": "100644", "type": "blob", "content": _content(entry)}
    result = _api(account, "/git/trees", repo=target, method="POST", body={"base_tree": tree, "tree": [item]})
    proposed = result["sha"]
    require(install_git.is_commit(proposed))
    if proposed == tree:
        return _status(account, pr, entry)
    message = f"Submit {path} from {entry['commit']}"
    head = None
    if current and not updating and current["tree"]["sha"] == proposed and current["message"] == message:
        head = previous
    if not head:
        # Preserve history without force-pushing. Use the upstream tree plus just the reviewed listing.
        parents = [previous, tip] if previous and previous != tip else [tip]
        made = _api(
            account,
            "/git/commits",
            repo=target,
            method="POST",
            body={"message": message, "parents": parents, "tree": proposed},
        )
        head = made["sha"]
        require(install_git.is_commit(head) and made["tree"]["sha"] == proposed)
        require(_reference(account, UPSTREAM, "main") == tip, "Discover changed. Retry the submission.")
        if previous:
            _api(account, "/git/refs/heads/" + branch, repo=target, method="PATCH", body={"sha": head, "force": False})
        else:
            _api(account, "/git/refs", repo=target, method="POST", body={"ref": "refs/heads/" + branch, "sha": head})
    require(
        _reference(account, target, branch) == head, "GitHub has not confirmed the branch yet. Retry the submission."
    )
    if not updating:
        require(_reference(account, UPSTREAM, "main") == tip, "Discover changed. Retry the submission.")
        pr = _api(
            account,
            "/pulls",
            method="POST",
            body={
                "title": "Discover: " + entry["title"],
                "body": "I have the rights to share this game and its artwork.",
                "head": account.login + ":" + branch,
                "base": "main",
                "maintainer_can_modify": False,
            },
        )
        _verify(account, identifier, pr)
        require(pr["head"]["sha"] == head and pr["state"] == "open")
    return _answer(pr, "checking")


def _withdraw(account, identifier, pr, number):
    require(type(number) is int and pr and pr["number"] == number, "Refresh this submission before withdrawing.")
    if pr["state"] == "open":
        _reviewed_file(account, identifier, pr)
        body = (pr.get("body") or "") + "\n\n" + WITHDRAWN
        pr = _api(account, f"/pulls/{number}", method="PATCH", body={"state": "closed", "body": body})
        _verify(account, identifier, pr)
    require(
        pr["number"] == number
        and pr["state"] == "closed"
        and not pr.get("merged_at")
        and WITHDRAWN in (pr.get("body") or ""),
        "This submission is already closed.",
    )
    return _answer(pr, "withdrawn")


def _remote(root, params):
    action = params["action"]
    record = release.published(root)
    if not record and action == "discoverStatus":
        return _answer(None, "none")
    require(record and not release.installed(root), "Publish your own game to GitHub first.")
    if action == "discoverSubmit":
        discover_listing.check_rights(params)
        require(
            params.get("commit", record.get("commit")) == record.get("commit"),
            "The published version changed. Refresh it.",
        )
        require(not release.pending(root), "Finish the previous publication first.")
    return _perform(publish_github.identity(params.get("account")), record, params)


def _perform(account, record, params):
    action = params["action"]
    identifier = str(record.get("repoId"))
    listed = action == "discoverSubmit" or discover_listing.LISTING in (record.get("files") or {})
    discover_listing.check_owner(account, record)
    with ThreadPoolExecutor(max_workers=3) as pool:

        def read(step, *args):
            return pool.submit(contextvars.copy_context().run, step, account, *args)

        owner, latest = read(discover_listing.verify_owner, record), read(_latest, identifier)
        listing = read(discover_listing.published, record) if listed and action != "discoverWithdraw" else None
    owner.result()
    if action == "discoverWithdraw":
        return _withdraw(account, identifier, latest.result(), params.get("number"))
    entry = listing.result() if listing else None
    if action == "discoverStatus":
        pr = latest.result()
        # A newer game can be published while the prior revision is still being reviewed.
        # Offer to submit the published revision even after an interrupted update.
        if (
            entry
            and pr
            and pr["state"] == "open"
            and _reviewed_file(account, identifier, pr) != publish_git.blob_id(_content(entry).encode())
        ):
            result = _answer(pr, "none")
        else:
            result = _status(account, pr, entry)
    else:
        require(action == "discoverSubmit")
        try:
            result = _submit(account, entry, latest.result())
        except publish_github.GitHubError as error:
            if (
                error.retry_after is not None
                or error.status in (401, 403, 429)
                or error.code not in ("GITHUB_UNAVAILABLE", "REMOTE_CHANGED")
            ):
                raise
            # A branch or pull might already exist after a lost response. Reconcile with the same release.
            result = _submit(account, entry, _latest(account, identifier))
    if action == "discoverStatus" and params.get("includeLive") is True:
        try:
            live = entry if result["status"] == "live" else catalogue.lookup(identifier)
        except install_source.SourceError:
            live = None
        if live:
            result["live"] = {key: live.get(key) for key in ("title", "description", "genre", "version", "commit")}
    if entry:
        result["listing"] = {key: entry[key] for key in ("title", "description", "genre")}
        result["commit"] = entry["commit"]
    return result


def handle(root, params):
    if params["action"] == "discoverCheck":
        report = discover_local.inspect(root)
        if report["ok"]:
            sampled = [discover_listing.picker_image(shot) for shot in report["screenshots"]]
            return {**report, "screenshots": [*discover_listing.saved_screenshots(root), *sampled]}
        return report
    try:
        if params["action"] == "discoverGallery":
            # Only read immutable objects. Status may hold the game lock during GitHub checks.
            record = release.published(root)
            require(record and not release.installed(root) and params.get("account"))
            require(record.get("commit") == params.get("commit"), "The published version changed. Refresh it.")
            account = publish_github.identity(params["account"])
            discover_listing.verify_owner(account, record)
            result = discover_listing.gallery(account, record)
            require(record == release.published(root), "The published version changed. Refresh it.")
            return result
        with publish_game._game_lock(root):
            return _remote(root, params)
    except (publish_github.GitHubError, install_source.SourceError) as error:
        raise JobError(error.code, error.message) from error
    except (TypeError, KeyError, AttributeError, ValueError) as error:
        raise JobError("DISCOVER", "Check the game repository and submission on GitHub.") from error


def submit_published(account, record):
    """The confirmed job still holds the game lock and the exact account and release it just pushed."""
    try:
        return _perform(account, record, {"action": "discoverSubmit"})
    except (JobError, publish_github.GitHubError, install_source.SourceError) as error:
        return {"ok": False, "code": error.code, "error": error.message}
    except Exception:
        # Publication already succeeded. Never turn a submission failure into another push.
        return {"ok": False, "code": "DISCOVER", "error": "Check the submission on GitHub and retry."}
