"""Read the original repository and write a single reviewed delta to a dedicated branch."""

import base64
import secrets
from urllib.parse import quote, urlencode

from ..game import release
from ..install import install_git, install_source
from ..publish import publish_github
from ..library.gateway import JobError
from . import records


def require(ok, message="GitHub changed. Review the changes again."):
    if not ok:
        raise JobError("REMOTE_CHANGED", message)


def api(account, repo, path="", *, method="GET", body=None, missing=False):
    require(release.valid_repo(repo))
    return publish_github.request(account, "repos/" + repo + path, method=method, body=body, missing=missing)[0]


def account_for(item):
    acct = publish_github.identity(item["login"])
    require(acct.id == item["user"], "Reconnect the original GitHub account.")
    return acct


def reference(account, repo, branch):
    require(isinstance(branch, str) and publish_github.BRANCH.fullmatch(branch), "Choose a branch on GitHub.")
    ref = api(account, repo, "/git/ref/heads/" + quote(branch, safe="/"), missing=True)
    if ref is None:
        return None
    require(ref["ref"] == "refs/heads/" + branch and install_git.is_commit(ref["object"]["sha"]))
    return ref["object"]["sha"]


def check_fork(fork, info):
    require(
        fork["full_name"].lower() == info["fork"].lower()
        and fork["owner"]["id"] == info["user"]
        and fork["private"] == info["private"]
        and (
            fork["id"] == info["repoId"]
            or (fork.get("source") or fork.get("parent") or {}).get("id") == info["network"]
        ),
        "The destination is not your fork of this game.",
    )
    if info.get("forkId"):
        require(fork["id"] == info["forkId"])


def destination(account, record, options, item=None, *, adopt=False):
    source = install_source.from_record(record["source"])
    require(source.url.startswith(install_source.GITHUB), "Choose a GitHub download or export a patch.")
    repo = source.url[len(install_source.GITHUB) :].removesuffix(".git")
    upstream = api(account, repo)
    require(repo.lower() == upstream["full_name"].lower(), "The repository moved. Review its current location.")
    base = item["base"] if item else options.get("branch") or source.ref or upstream["default_branch"]
    tip = reference(account, repo, base)
    require(tip, "This download may be a tag. Choose the author's target branch.")
    own = upstream["owner"]["id"] == account.id
    target = repo if own else account.login + "/" + repo.split("/", 1)[1]
    fork = upstream if own else api(account, target, missing=True)
    info = dict(
        repo=repo,
        repoId=upstream["id"],
        private=upstream["private"],
        login=account.login,
        user=account.id,
        base=base,
        tip=tip,
        fork=target,
        network=(upstream.get("source") or upstream)["id"],
        forkId=fork["id"] if fork else None,
        subdir=source.subdir or "",
        parent=tip,
    )
    if fork:
        check_fork(fork, info)
    else:
        require(upstream.get("allow_forking", True), "This project does not allow forks. Export a patch instead.")
    if item:
        require(all(item[k] == info[k] for k in ("repoId", "forkId", "user", "base", "subdir", "private")))
        pr = api(account, repo, "/pulls/" + str(item["number"]))
        match(pr, item)
        require(pr["state"] == "open", "The PR is closed. Refresh its status.")
        head = pr["head"]["sha"]
        require(install_git.is_commit(head))
        require(
            adopt or head == item["head"], "Preview kind adopt to review the changed GitHub revision before updating."
        )
        info.update(parent=head, number=item["number"], branch=item["branch"])
    return info


def match(pr, item):
    require(
        (not item.get("number") or pr["number"] == item["number"])
        and pr["base"]["repo"]["id"] == item["repoId"]
        and pr["base"]["ref"] == item["base"]
        and pr["head"]["ref"] == item["branch"]
        and (
            (pr["head"].get("repo") or {}).get("id") == item["forkId"]
            or (pr["state"] == "closed" and pr["head"].get("repo") is None)
        )
    )


def read_tree(account, project, head):
    commit = api(account, project, "/git/commits/" + head)
    tree = commit["tree"]["sha"]
    result = api(account, project, "/git/trees/" + tree + "?recursive=1")
    require(not result.get("truncated"), "This repository is too large for automatic comparison.")
    return tree, {entry["path"]: entry for entry in result["tree"]}


def check_tree(account, dest, before):
    """Check exact previous blobs, including new paths that must be absent, even on a moved base."""
    project = dest["fork"] if dest.get("number") else dest["repo"]
    tree, by_path = read_tree(account, project, dest["parent"])
    prefix = dest["subdir"] + "/" if dest["subdir"] else ""
    conflicts = []
    for name, expected in before.items():
        entry = by_path.get(prefix + name, {})
        if entry.get("sha") != expected or entry.get("mode", "100644") != "100644":
            conflicts.append(name)
    if conflicts:
        raise JobError("CONFLICT", "Resolve the upstream edits before sending: " + ", ".join(conflicts[:10]))
    dest["tree"] = tree


def prepare_branch(root, data, account, plan, payload):
    """Create immutable Git objects first. Journal the exact commit before making it visible on a branch."""
    info = dict(plan["destination"])
    target = info["fork"]
    if not info["forkId"]:
        api(account, info["repo"], "/forks", method="POST", body={})
        fork = api(account, target, missing=True)
        require(fork, "GitHub is preparing your fork. Preview again when it is ready.")
        check_fork(fork, info)
        info["forkId"] = fork["id"]
    prefix = info["subdir"] + "/" if info["subdir"] else ""
    entries = []
    for name, value in payload.items():
        sha = None
        if value is not None:
            blob = api(
                account,
                target,
                "/git/blobs",
                method="POST",
                body={"content": base64.b64encode(value).decode(), "encoding": "base64"},
            )
            sha = blob["sha"]
            require(sha == plan["sent"][name])
        entries.append(dict(path=prefix + name, mode="100644", type="blob", sha=sha))
    tree = api(account, target, "/git/trees", method="POST", body={"base_tree": info["tree"], "tree": entries})
    commit = api(
        account,
        target,
        "/git/commits",
        method="POST",
        body={
            "message": plan["title"] + ("\n\n" + plan["body"] if info.get("number") else ""),
            "tree": tree["sha"],
            "parents": [info["parent"]],
        },
    )
    require(install_git.is_commit(commit["sha"]))
    info.setdefault("branch", "hermretro/" + secrets.token_hex(10))
    data["pending"] = {**plan, **info, "head": commit["sha"]}
    del data["pending"]["destination"]
    records.save(root, data)


def finish(root, data, account):
    """Idempotent after a lost response at either the branch write or PR creation."""
    pending = data["pending"]
    repo, target = pending["repo"], pending["fork"]
    upstream = api(account, repo)
    require(upstream["id"] == pending["repoId"] and upstream["private"] == pending["private"])
    check_fork(api(account, target), pending)
    branch, head = pending["branch"], pending["head"]
    current = reference(account, target, branch)
    updating = pending.get("number")
    if current != head:
        require(reference(account, repo, pending["base"]) == pending["tip"], "The branch moved. Review again.")
        if updating:
            pr = api(account, repo, "/pulls/" + str(updating))
            match(pr, pending)
            require(pr["state"] == "open" and current == pending["parent"] == pr["head"]["sha"])
            api(account, target, "/git/refs/heads/" + branch, method="PATCH", body={"sha": head, "force": False})
        else:
            require(current is None)
            api(account, target, "/git/refs", method="POST", body={"ref": "refs/heads/" + branch, "sha": head})
        require(reference(account, target, branch) == head)
    pr = find_submission(account, pending)
    if updating and pr is None:
        # The branch already contains the approved commit, but the PR still reports its parent.
        # Leave the receipt for the read-only monitor instead of failing the job or writing again.
        pending["awaitingConfirmation"] = True
        records.save(root, data)
        return None
    if not pr:
        require(reference(account, repo, pending["base"]) == pending["tip"], "The target changed. Review again.")
        pr = api(
            account,
            repo,
            "/pulls",
            method="POST",
            body={
                "title": pending["title"],
                "body": pending["body"],
                "base": pending["base"],
                "head": pending["login"] + ":" + branch,
                "maintainer_can_modify": False,
            },
        )
    require(pr)
    number = settle(root, data, pr)
    require(number, "The pull request closed before the update.")
    return number


def find_submission(account, pending):
    """Only read. A missing response never authorizes a second submission."""
    repo = pending["repo"]
    if number := pending.get("number"):
        pr = api(account, repo, "/pulls/" + str(number))
        match(pr, pending)
        if pr["state"] == "open" and pr["head"]["sha"] == pending["parent"]:
            return None
        require(pr["head"]["sha"] == pending["head"] or pr["state"] == "closed")
        return pr
    query = urlencode({"head": pending["login"] + ":" + pending["branch"], "state": "all", "base": pending["base"]})
    existing = api(account, repo, "/pulls?" + query)
    require(isinstance(existing, list) and len(existing) <= 1)
    return existing[0] if existing else None


def retire(root, data, message):
    """Archive an interrupted operation locally. Never change a remote ref on retirement."""
    pending = data.pop("pending")
    data.setdefault("retired", []).append(pending)
    data.pop("recheck", None)
    if (data.get("draft") or {}).get("summary", {}).get("kind") in ("recover", "retire"):
        data.pop("draft")
    records.event(data, "retired", {"number": pending.get("number"), "title": pending["title"]}, message)
    records.save(root, data)


def settle(root, data, pr):
    pending = data["pending"]
    if pending.get("number") and pr["state"] == "closed" and pr["head"]["sha"] == pending["parent"] != pending["head"]:
        match(pr, pending)
        item = records.lookup(data, pending["number"])
        item.update(
            state="merged" if pr.get("merged") else "closed",
            mergedAt=pr.get("merged_at"),
            closedAt=pr.get("closed_at"),
            error=None,
        )
        retire(root, data, "PR #" + str(item["number"]) + " closed before the update. Changes remain unsent.")
        return None
    number = record_submission(data, pr)
    records.save(root, data)
    return number


def record_submission(data, pr):
    """Apply the confirmed GitHub revision to the locked ledger. The caller saves it with any status updates."""
    pending = data["pending"]
    match(pr, pending)
    head = pending["head"]
    require(pr["head"]["sha"] == head)
    if updating := pending.get("number"):
        item = records.lookup(data, updating)
        item["sent"].update(pending["sent"])
        item["local"].update(pending["local"])
        files = {f["path"]: f for f in item["files"]}
        for entry in pending["files"]:
            # Avoid presenting incremental line counts as an aggregate diff.
            files[entry["path"]] = (
                entry if entry["path"] not in files else {"path": entry["path"], "change": "modified"}
            )
        item.update(
            head=head,
            remoteHead=head,
            review=None,
            checks=None,
            commits=item["commits"] + 1,
            files=list(files.values()),
            tested=pending.get("tested", False),
        )
    else:
        item = {**pending, "number": pr["number"], "state": "open", "commits": 1, "seen": []}
        data["pulls"].insert(0, item)
    split = set(pending.get("split", ()))
    for owner in data["pulls"]:
        if owner is item or (owner["installation"] == pending["installation"] and owner["state"] != "closed"):
            shared = split.intersection(owner["sent"])
            if shared:
                owner["split"] = sorted(shared.union(owner.get("split", ())))
    item["next"] = 0
    data.pop("pending")
    data.pop("recheck", None)
    if (data.get("draft") or {}).get("summary", {}).get("kind") in ("recover", "retire"):
        data.pop("draft")
    records.event(data, "updated" if updating else "opened", item, pending["title"])
    return item["number"]
