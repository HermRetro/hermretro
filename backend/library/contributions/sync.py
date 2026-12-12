"""Three-way update of installed source. Reuse the normal swap, carry and rollback mechanics."""

from ...catalog import game_card, install_github, install_previous, install_source, layout, release
from ...hermes import host
from .. import game_workers
from ..install import install_steps as steps, install_swap
from ..jobs import JobError
from . import baseline, changes, github, records


def reapply(base, local, incoming):
    delta = {}
    conflicts = []
    for path in baseline.difference(base, local):
        if local.get(path) == incoming.get(path):
            continue
        if incoming.get(path) != base.get(path):
            conflicts.append(path)
        else:
            delta[path] = local.get(path)
    if conflicts:
        raise JobError(
            "CONFLICT", "Keep both versions and resolve overlapping files first: " + ", ".join(conflicts[:12])
        )
    return delta


def prepare(root, data, options, work):
    changes.require(not data.get("pending"), "Recover the interrupted submission before updating.")
    item = records.lookup(data, options.get("number"))
    changes.require(item["state"] == "merged", "Choose a merged pull request.")
    source_record = release.installed(root)
    account = github.account_for(item)
    changes.require(github.api(account, item["repo"])["id"] == item["repoId"], "The repository moved.")
    source = install_source.from_record(source_record["source"]).with_ref(item["base"], item["subdir"] or None)
    head = github.reference(account, item["repo"], item["base"])
    changes.require(head and head != source_record["commit"], "This version is already installed or unavailable.")
    raw = work / "remote"
    with install_github.account(account.login):
        install_github.download(source, head, raw)
    staged = work / "updated"
    report = steps.payload(raw, staged, "game+source")
    steps.finish(staged, source, head, report, "game+source")
    changes.require(
        layout.game_identity(staged) == layout.game_identity(root),
        "The incoming release has a different game identity.",
    )
    before = baseline.original(root, source_record, work / "original", account.login)
    with game_card.folder_lock(root):
        live = baseline.current(root)
        state = release.installed_digest(root, mode="game+source")
        other = release.installed_digest(root, mode="game+source", exclude=set(live))
        changes.require(
            other == source_record.get("otherFiles") or state == source_record["fingerprint"],
            "Edits outside the source selection need a manual review. Choose Keep both.",
        )
    incoming = baseline.current(staged)
    changes.require(install_previous.restorable(root), "Restore the missing ROM first to keep a rollback copy.")
    # An isolated review fix can differ from what the player originally submitted.
    # Accept that fix only if both the merged content and the untouched local copy match.
    hashes, original = baseline.blobs(incoming), baseline.blobs(live)
    for name, sent in item["sent"].items():
        if (
            item["installation"] == source_record["commit"]
            and hashes.get(name) == sent
            and original.get(name) == item["local"].get(name)
        ):
            if name in live:
                before[name] = live[name]
            else:
                before.pop(name, None)
    delta = reapply(before, live, incoming)
    changes.materialize(staged, delta)
    return {
        "kind": "sync",
        "number": item["number"],
        "title": "Update from " + item["base"],
        "commit": head,
        "destination": {k: item[k] for k in ("repo", "base", "login", "private", "repoId")},
        "installation": source_record["commit"],
        "localDigest": state,
        "preserved": sorted(delta),
        "files": changes.stats(
            live, {p: incoming.get(p) for p in baseline.difference(live, incoming) if p not in delta}
        ),
    }


def apply(root, data, plan, work):
    registry = host.registry()
    with install_swap.reserve(root, game_workers.BrokerWorkers(close_idle=True)), game_card.folder_lock(root):
        changes.require(
            release.installed_digest(root, mode="game+source") == plan["localDigest"]
            and release.installed(root)["commit"] == plan["installation"],
            "Local changes need another review.",
        )
        slot = install_previous.slot_record(root, (registry.game_for_root(str(root)) or {}).get("lastBuild"))
        install_swap.replace(root, work / "updated", registry, slot=slot)
    for item in data["pulls"]:
        if item["state"] == "open":
            item["installation"] = plan["commit"]
    records.event(data, "synced", records.lookup(data, plan["number"]), "Updated the game. Kept your local changes.")
    records.save(root, data)
