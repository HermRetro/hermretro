"""Prepare the exact source delta in private staging. Never publish a working folder."""

import difflib
from pathlib import Path

from ..install import install_archive
from ..publish import publish_github
from ..catalog import game_card, release
from ..install.gateway import baseline
from ..library.gateway import JobError
from ..publish.gateway import publish_git, publish_scan, reviews
from . import github, records


def require(ok, message):
    if not ok:
        raise JobError("REVIEW_CHANGED", message)


def other_submissions(data, commit, number=None):
    return [
        p for p in data["pulls"] if p["number"] != number and p["state"] != "closed" and p["installation"] == commit
    ]


def reserved(data, record):
    """Remember which local edits went out, including changes merged since the last download."""
    return {
        name: sha for item in reversed(other_submissions(data, record["commit"])) for name, sha in item["local"].items()
    }


def shared_path(data, item, name):
    """A local snapshot of a split file cannot stand in for one PR's version, even after the other closes."""
    return name in item.get("split", ()) or any(
        name in other["sent"] for other in other_submissions(data, item["installation"], item["number"])
    )


def choose(data, record, base, live, options, item):
    changed = baseline.difference(base, live)
    prior = reserved(data, record)
    selected = options.get("files")
    if selected is None:
        require(options.get("kind") == "patch", "Choose the files for this pull request.")
        selected = [n for n in changed if n not in prior]
    require(
        isinstance(selected, list) and all(isinstance(p, str) and p in changed for p in selected),
        "Choose changed project files only.",
    )
    paths = sorted(set(selected))
    for path in paths:
        if item and (
            path in item.get("external", [])
            or shared_path(data, item, path)
            or item["local"].get(path) != item["sent"].get(path)
        ):
            raise JobError("OVERLAP", path + " contains separate changes. Use isolated text edits for this update.")
        if path in prior and not (item and path in item["sent"]):
            raise JobError("OVERLAP", path + " belongs to an earlier contribution. Update it or separate the edit.")
    return paths


def replacements(before, edits):
    require(isinstance(edits, list) and 0 < len(edits) <= 200, "Choose individual text replacements.")
    result = {}
    for edit in edits:
        name = edit["path"]
        old, new = edit.get("before"), edit.get("after")
        require(
            name in before and isinstance(old, str) and old and isinstance(new, str),
            "Name an existing source file and exact text.",
        )
        raw = result.get(name, before[name])
        require(raw.count(old.encode()) == 1, "The selected text must occur once in " + name + ".")
        result[name] = raw.replace(old.encode(), new.encode())
    return result


def separate(data, record, delta, live, edits):
    """Reverse the requested hunks on the live file. They must leave precisely the earlier local copy."""
    prior = reserved(data, record)
    for name, value in delta.items():
        require(name in live, "Choose an existing local edit.")
        if name not in prior:
            require(value == live[name], "Choose existing local changes only.")
            continue
        undo = [
            {"path": name, "before": e["after"], "after": e["before"]} for e in reversed(edits) if e["path"] == name
        ]
        restored = replacements(live, undo)[name]
        require(publish_git.blob_id(restored) == prior[name], "Separate the new edit from the earlier contribution.")


def stats(before, delta):
    detail = []
    for name, after in sorted(delta.items()):
        old = before.get(name)
        entry = {"path": name, "change": "added" if old is None else "removed" if after is None else "modified"}
        if max(len(old or b""), len(after or b"")) < 100000:
            a, b = publish_scan.decode(old or b""), publish_scan.decode(after or b"")
            if a is not None and b is not None:
                diff = list(difflib.unified_diff(a.splitlines(), b.splitlines(), n=2, lineterm=""))[2:]
                entry.update(
                    added=sum(line.startswith("+") for line in diff), removed=sum(line.startswith("-") for line in diff)
                )
        detail.append(entry)
    return detail


def metadata(options, *, built=False):
    title = options.get("title")
    require(
        isinstance(title, str) and title.strip() and title.isprintable() and len(title) <= 120,
        "Give the change a short title.",
    )
    parts = []
    for field, label in (("summary", "What changed"), ("why", "Why"), ("testing", "Testing")):
        value = options.get(field) or (title if field == "summary" else "Not tested" if field == "testing" else "")
        require(isinstance(value, str) and len(value) <= 3000, "Keep each section under 3,000 characters.")
        if field == "testing" and built:
            prior = value.strip()
            value = "Local ROM build passed." + (
                ("\n\n" + prior) if prior.lower().rstrip(".") not in ("", "not tested") else ""
            )
        if value.strip():
            parts.append("## " + label + "\n\n" + value.strip())
    body = "\n\n".join(parts)
    for line in (title + "\n" + body).splitlines():
        require(not publish_scan.line_findings("description", 1, line), "Remove private details from the PR text.")
    return title.strip(), body


def materialize(folder, delta):
    folder.mkdir(exist_ok=True)
    for name, raw in delta.items():
        path = folder.joinpath(*install_archive.parts(name))
        if raw is None:
            path.unlink(missing_ok=True)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(raw)


def patch_destination(commit, title):
    folder = Path.home() / "Downloads"
    stem = "game-" + reviews.digest([commit, title])[:12]
    for index in range(1, 1001):
        name = stem if index == 1 else f"{stem}-{index}"
        candidate = folder / (name + ".patch")
        if not candidate.exists() and not candidate.is_symlink():
            return {"path": str(candidate)}
    raise JobError("PATCH", "Choose a different patch title.")


def prepare(root, data, options, work):
    record = release.installed(root)
    require(record, "Open the original download to propose changes.")
    number = options.get("number")
    item = records.lookup(data, number) if number else None
    require(not item or item["state"] == "open", "Choose an open PR.")
    mode = options.get("kind", "pr")
    require(mode in ("pr", "patch"), "Choose a pull request or a patch.")
    title, body = metadata(options)
    require(mode == "patch" or not data.get("pending"), "Recover the previous submission before sending another.")
    login = item["login"] if item else options.get("account")
    account = None
    destination = {}
    if mode == "pr":
        require(
            record["source"]["url"].startswith("https://github.com/"), "Choose a GitHub download or export a patch."
        )
        account = publish_github.identity(login)
        destination = github.destination(account, record, options, item)
        login = account.login
    elif item:
        raise JobError("PATCH", "Export a patch against the original download.")
    base = baseline.original(root, record, work / "original", login)
    with game_card.folder_lock(root):
        live = baseline.current(root)
    before = base
    if item:
        folder = work / "submitted"
        baseline.checkout(
            {"source": {**record["source"], "url": "https://github.com/" + item["fork"]}}, folder, item["head"], login
        )
        before = baseline.current(folder)
    edits = options.get("edits")
    if edits:
        delta = replacements(before, edits)
        if not item:
            separate(data, record, delta, live, edits)
    else:
        selected = choose(data, record, before, live, options, item)
        if item:
            require(options.get("files"), "Use isolated text edits or explicitly select files for the update.")
            require(
                all(p in item["sent"] or base.get(p) == before.get(p) for p in selected),
                "The upstream version changed. Use isolated edits.",
            )
        delta = {name: live.get(name) for name in selected}
    delta = {name: v for name, v in delta.items() if v != before.get(name)}
    if not delta:
        raise JobError("NO_CHANGES", "No independent edits to send. Select changed files or update an open PR.")
    staged = work / "selected"
    materialize(staged, delta)
    scan = publish_scan.scan(staged, [name for name, value in delta.items() if value is not None])
    if scan["blocking"]:
        raise JobError("BLOCKED", scan["blocking"][0]["message"])
    hashes = baseline.blobs(before)
    if account:
        github.check_tree(account, destination, {p: hashes.get(p) for p in delta})
    else:
        destination = patch_destination(record["commit"], title)
    local = {p: publish_git.blob_id(live[p]) if p in live else None for p in delta}
    if item and edits:
        # An isolated revision never consumes later work on this computer.
        for name in delta:
            local[name] = item["local"].get(name, publish_git.blob_id(base[name]) if name in base else None)
    # Journal overlap before submission. A sibling can close during recovery or stay behind on sync.
    split = {
        name
        for other in other_submissions(data, record["commit"], number)
        for name in delta.keys() & other["sent"].keys()
    }
    plan = {
        "split": sorted(split),
        "title": title,
        "body": body,
        "kind": mode,
        "installation": record["commit"],
        "installedAt": record.get("installedAt"),
        "destination": destination,
        "files": stats(before, delta),
        "warnings": scan["warnings"],
        "sent": {p: publish_git.blob_id(v) if v is not None else None for p, v in delta.items()},
        "local": local,
    }
    return plan, before, delta, account


def patch(work, before, delta, plan, subdir):
    folder = work / "patch"
    folder.mkdir()
    prefix = (subdir + "/") if subdir else ""

    def git(*args, stdin=None):
        return publish_git.run_git(list(args), cwd=folder, stdin=stdin)

    git("init", "-q")

    def put(values):
        for path, content in values.items():
            if content is not None:
                sha = git("hash-object", "-w", "--stdin", stdin=content).strip()
                git("update-index", "--add", "--cacheinfo", "100644", sha, prefix + path)
            else:
                git("update-index", "--force-remove", "--", prefix + path)
        return git("write-tree").strip()

    old = put({k: before[k] for k in delta if k in before})
    new = put(delta)
    raw = git("diff", "--binary", "--full-index", "--no-ext-diff", old, new, "--").encode()
    require(raw and b"\xef\xbf\xbd" not in raw, "This patch cannot be exported losslessly.")
    target = Path(plan["destination"]["path"])
    target.parent.mkdir(parents=True, exist_ok=True)
    with target.open("xb") as stream:
        stream.write(raw)
    return str(target)
