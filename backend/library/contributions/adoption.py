"""Review an externally changed PR head before using it for future edits. The installed game stays put."""

from ...catalog import release
from . import changes, github, records


def prepare(root, data, options):
    changes.require(not data.get("pending"), "Resolve the interrupted submission first.")
    item = records.lookup(data, options.get("number"))
    changes.require(item["state"] == "open", "Choose an open PR.")
    account = github.account_for(item)
    record = release.installed(root)
    dest = github.destination(account, record, options, item, adopt=True)
    old, new = item["head"], dest["parent"]
    changes.require(new != old, "This revision is already in use.")
    changes.require(github.reference(account, dest["fork"], dest["branch"]) == new, "The branch changed. Review again.")
    _, before = github.read_tree(account, dest["fork"], old)
    _, after = github.read_tree(account, dest["fork"], new)
    files = []
    sent = {}
    prefix = dest["subdir"] + "/" if dest["subdir"] else ""
    for name in sorted(before.keys() | after.keys()):
        a, b = before.get(name, {}), after.get(name, {})
        if (a.get("sha"), a.get("mode")) == (b.get("sha"), b.get("mode")):
            continue
        if (not a or a.get("type") == "tree") and (not b or b.get("type") == "tree"):
            continue
        files.append({"path": name, "change": "removed" if not b else "added" if not a else "modified"})
        if name.startswith(prefix):
            sent[name[len(prefix) :]] = b.get("sha")
    return {
        "kind": "adopt",
        "title": item["title"],
        "number": item["number"],
        "destination": dest,
        "previous": old,
        "head": new,
        "files": files,
        "sent": sent,
        "installation": record["commit"],
        "installedAt": record.get("installedAt"),
    }


def apply(root, data, plan):
    item = records.lookup(data, plan["number"])
    # Preserve local hashes. The player has not submitted any of their later local edits.
    # External paths require isolated replacements from now on, including after a sync.
    item["sent"].update(plan["sent"])
    external = set(item.get("external", ())) | set(plan["sent"])
    existing = {f["path"]: f for f in item["files"]}
    for name in plan["sent"]:
        existing[name] = {"path": name, "change": "updated on GitHub"}
    item.update(
        head=plan["head"],
        remoteHead=plan["head"],
        external=sorted(external),
        files=list(existing.values()),
        tested=False,
        checks=None,
        review=None,
        failed=[],
        next=0,
    )
    records.event(
        data, "adopted", item, "Using GitHub revision " + item["head"][:12] + " for PR #" + str(item["number"]) + "."
    )
    records.save(root, data)
    return {"ok": True, "number": item["number"], "head": item["head"]}
