"""Draft in the bound chat. Only the studio's user-facing review can deliver the draft."""

import time

from .. import catalog
from ..install import install_build, install_locks, install_source
from ..catalog import game_card, release
from ..hermes import host
from ..library.gateway import game_workers
from ..install.gateway import baseline, projects
from ..library.gateway import JobError
from ..publish.gateway import publish_copy, reviews
from . import adoption, changes, github, monitor, records, sync


def scope(root, session):
    return ("contribute", str(root), session)


def session_of(root):
    entry = host.registry().game_for_root(str(root)) or {}
    return (entry.get("session") or {}).get("storedId")


def prepare(root, data, options, work):
    if options.get("kind") == "sync":
        return sync.prepare(root, data, options, work)[0], None, None, None
    return changes.prepare(root, data, options, work)


def retirement(data):
    pending = data.get("pending")
    changes.require(pending, "Nothing to retire.")
    return {
        "kind": "retire",
        "title": pending["title"],
        "head": pending["head"],
        "number": pending.get("number"),
        "destination": {k: pending[k] for k in ("login", "repo", "base", "fork", "forkId", "private", "branch")},
    }


def recovery(data):
    pending = data.get("pending")
    changes.require(pending, "Nothing to recover.")
    account = github.account_for(pending)
    tip = github.reference(account, pending["repo"], pending["base"])
    changes.require(tip, "The target branch is unavailable.")
    dest = {k: pending[k] for k in ("login", "repo", "base", "fork", "forkId", "private", "branch")}
    return {**pending, "kind": "recover", "destination": {**dest, "tip": tip}}, account


def issue(root, data, session, options, plan):
    summary = {k: v for k, v in plan.items() if k not in {"local", "sent", "split", "localDigest", "tree"}}
    key = reviews.issue(scope(root, session), options, summary, plan)
    data["draft"] = {
        "session": session,
        "key": key,
        "expires": time.time() + reviews.LIFETIME,
        "summary": summary,
        "tested": plan.get("tested", False),
    }
    data.pop("setup", None)
    records.save(root, data)
    return summary


def propose(root, options, session):
    with (
        records.locked(root) as data,
        install_locks.root_lock(catalog.game_id(root), shared=True),
        publish_copy.staging(root) as work,
    ):
        changes.require(session and session_of(root) == session, "Open this game's Build conversation.")
        if options.get("kind") == "build":
            plan = {"kind": "build", "title": "Build ROM", "approval": projects.review(root)}
        elif options.get("kind") == "adopt":
            plan = adoption.prepare(root, data, options)
        elif options.get("kind") == "retire":
            plan = retirement(data)
        elif options.get("kind") == "recover":
            plan, _ = recovery(data)
        else:
            plan, *_ = prepare(root, data, options, work)
        summary = issue(root, data, session, options, plan)
        return {
            "ok": True,
            "proposal": summary,
            "nextStep": "The Build chat shows the review. Wait for the user. Never submit via shell.",
        }


def request_key(root, data, key, consume):
    draft = data.get("draft") or {}
    session = session_of(root)
    changes.require(
        session and draft.get("session") == session and key == draft.get("key"), "Review this request again."
    )
    return reviews.get(key, scope(root, session), consume=consume)


def test_candidate(root, plan, delta, work, account):
    dest = plan["destination"]
    folder = work / "candidate"
    record = release.installed(root)
    if dest.get("number"):
        folder = work / "submitted"
    else:
        baseline.checkout(record, folder, dest["parent"], account.login)
    changes.materialize(folder, delta)
    # Only a ROM produced by this build counts as evidence.
    for rom in catalog.layout.GAME_ROMS:
        (folder / rom).unlink(missing_ok=True)
    digest = catalog.freshness.source_digest(folder)
    changes.require(digest, "Could not verify the isolated project.")
    # Broker accepts only a candidate in its own install staging area.
    if folder.name != "candidate":
        folder = folder.rename(work / "candidate")
    approval = {"project": install_build.review(root), "candidate": str(folder), "digest": digest}
    try:
        result = game_workers.BrokerWorkers().test_build(root, approval)
    except game_workers.WorkersBusy as error:
        raise JobError(error.code, error.message) from error
    if not result["built"]:
        raise JobError("BUILD_FAILED", result.get("error") or "The isolated build failed.")
    return result


def confirm(root, key, *, test=False):
    with records.locked(root) as data, publish_copy.staging(root) as work:
        review = request_key(root, data, key, not test)
        options = review.options
        kind = options.get("kind", "pr")
        if not test:
            data.pop("draft")
            records.save(root, data)
        if kind == "build":
            changes.require(not test, "Choose Build.")
            approval = projects.review(root)
            review.verify({"kind": "build", "title": "Build ROM", "approval": approval})
            result = projects.build(root, approval, game_workers.BrokerWorkers())
            data["build"] = {"at": time.time(), "digest": approval["digest"], "built": True}
            records.event(data, "build", {"number": None, "title": "Build ROM"}, "Build passed")
            records.save(root, data)
            return result
        if kind == "sync":
            changes.require(not test, "Choose Update.")
            plan, seen = sync.prepare(root, data, options, work)
            review.verify(plan)
            changes.require(session_of(root) == review.scope[-1], "The conversation changed. Review again.")
            sync.apply(root, data, plan, work, seen)
            return {"ok": True, "updated": True}
        with install_locks.root_lock(catalog.game_id(root), shared=True):
            if kind == "adopt":
                changes.require(not test, "Review the GitHub revision.")
                plan = adoption.prepare(root, data, options)
                review.verify(plan)
                changes.require(session_of(root) == review.scope[-1], "The conversation changed. Review again.")
                return adoption.apply(root, data, plan)
            if kind == "retire":
                changes.require(not test, "Choose Stop recovery.")
                review.verify(retirement(data))
                github.retire(root, data, "Stopped local recovery. GitHub status unknown.")
                return {"ok": True, "retired": True}
            if kind == "recover":
                changes.require(not test, "Choose Resume submission.")
                plan, account = recovery(data)
                review.verify(plan)
                changes.require(session_of(root) == review.scope[-1], "The conversation changed. Review again.")
                existing = github.find_submission(account, data["pending"])
                if existing:
                    number = github.settle(root, data, existing)
                    return {"ok": True, "number": number} if number else {"ok": True, "retired": True}
                data["pending"]["tip"] = plan["destination"]["tip"]
                records.save(root, data)
            else:
                plan, before, delta, account = prepare(root, data, options, work)
                if review.summary.get("tested"):
                    plan.update(tested=True, body=changes.metadata(options, built=True)[1])
                review.verify(plan)
                changes.require(session_of(root) == review.scope[-1], "The conversation changed. Review again.")
                if kind == "patch":
                    changes.require(not test, "Choose Export patch.")
                    path = changes.patch(work, before, delta, plan, release.installed(root)["source"].get("subdir"))
                    data["patch"] = {"path": path, "at": time.time()}
                    records.event(data, "patch", {"number": None, "title": plan["title"]}, path)
                    records.save(root, data)
                    return {"ok": True, "path": path}
                if test:
                    result = test_candidate(root, plan, delta, work, account)
                    changes.require(session_of(root) == review.scope[-1], "The conversation changed. Review again.")
                    plan.update(tested=True, body=changes.metadata(options, built=True)[1])
                    issue(root, data, review.scope[-1], options, plan)
                    return result
                github.prepare_branch(root, data, account, plan, delta)
                monitor.schedule()
            number = github.finish(root, data, account)
    monitor.schedule()
    return {"ok": True, "pending": True} if number is None else {"ok": True, "number": number}


def local(root, data, login=None):
    record = release.installed(root)
    if not record:
        return None
    if not record.get("baseArchive") and not record["source"]["url"].startswith(install_source.GITHUB):
        raise JobError("NO_BASE", "Original version unavailable. Reimport the original source to compare changes.")
    with publish_copy.staging(root) as work:
        original = baseline.original(root, record, work / "original", login)
        with game_card.folder_lock(root):
            live = baseline.current(root)
        known = changes.reserved(data, record)
        hashes = baseline.blobs(live)
        return [p for p in baseline.difference(original, live) if p not in known or known[p] != hashes.get(p)]


def view(root, *, include_files=False, login=None):
    data = records.read(root)
    if not data["paused"] and (data.get("pending") or any(p["state"] == "open" for p in data["pulls"])):
        monitor.schedule()
    public = records.summary(data)
    draft = data.get("draft")
    if draft and draft["expires"] > time.time() and session_of(root) == draft["session"]:
        public["draft"] = draft
    for key in ("patch", "build"):
        if key in data:
            public[key] = data[key]
    if include_files:
        try:
            public["files"] = local(root, data, login)
        except (install_source.SourceError, JobError, OSError) as error:
            public["files"] = None
            public["comparisonCode"] = getattr(error, "code", None)
            public["comparisonError"] = getattr(error, "message", None) or "Original source unavailable."
    return {"ok": True, **public}


def inspect_file(root, options):
    data = records.read(root)
    item = records.lookup(data, options.get("number"))
    account = github.account_for(item)
    record = release.installed(root)
    with publish_copy.staging(root) as work:
        folder = work / "read"
        source = {**record["source"], "url": "https://github.com/" + item["fork"]}
        baseline.checkout({"source": source}, folder, item["head"], account.login)
        name = options.get("path")
        changes.require(name in baseline.names(folder), "Choose a project file.")
        text = baseline.content(folder, name).decode("utf-8")
        start = max(0, int(options.get("offset", 0)))
        return {"ok": True, "head": item["head"], "content": text[start : start + 12000], "length": len(text)}


def change(root, action, *, event=None, key=None):
    with records.locked(root) as data:
        if action == "dismiss":
            changes.require(not key or (data.get("draft") or {}).get("key") == key, "Review the latest draft.")
            data.pop("draft", None)
        elif action in ("pause", "resume"):
            data["paused"] = action == "pause"
            if not data["paused"]:
                for item in data["pulls"]:
                    item["next"] = 0
        elif action == "ack":
            changes.require(any(e["id"] == event for e in data["events"]), "Refresh contributions.")
            data["ack"] = event
        elif action == "setup":
            data["setup"] = True
        elif action == "connected":
            data.pop("setup", None)
            for item in data["pulls"]:
                if item.get("error"):
                    item["next"] = 0
        else:
            raise JobError("BAD_ACTION", "Unknown contribution action.")
        records.save(root, data)
    monitor.schedule()
    return view(root)
