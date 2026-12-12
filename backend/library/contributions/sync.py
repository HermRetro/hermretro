"""Three-way update of installed source. Reuse the normal swap, carry and rollback mechanics."""

import time

from ...catalog import (
    game_card,
    install_github,
    install_previous,
    install_source,
    install_updates,
    layout,
    play,
    release,
)
from ...hermes import host
from .. import game_workers
from ..install import install_steps as steps, install_swap, install_update
from ..jobs import JobError
from . import baseline, changes, github, records


def conflict(paths):
    raise JobError("CONFLICT", "Keep both versions and resolve overlapping files first: " + ", ".join(paths[:12]))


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
        conflict(conflicts)
    return delta


def original(root, record, work, login):
    raw = work / "original"
    if record.get("baseArchive"):
        return baseline.original(root, record, raw, login), record.get("otherFiles")
    # Recreate the normalized installation from its pinned version, never from the player's edits.
    source = install_source.from_record(record["source"])
    baseline.checkout(record, raw, record["commit"], login)
    folder = work / "normalized"
    report = steps.payload(raw, folder, "game+source")
    steps.finish(folder, source, record["commit"], report, "game+source")
    changes.require(layout.game_identity(folder) == layout.game_identity(root), "The original game identity changed.")
    return baseline.current(folder), release.installed(folder)["otherFiles"]


def prepare(root, data, options, work):
    changes.require(not data.get("pending"), "Recover the interrupted submission before updating.")
    item = records.lookup(data, options.get("number"))
    changes.require(item["state"] == "merged", "Choose a merged pull request.")
    source_record = release.installed(root)
    account = github.account_for(item)
    changes.require(github.api(account, item["repo"])["id"] == item["repoId"], "The repository moved.")
    source = install_source.from_record(source_record["source"]).with_ref(item["base"], item["subdir"] or None)
    head = github.reference(account, item["repo"], item["base"])
    observed = time.time()
    changes.require(head and head != source_record["commit"], "This version is already installed or unavailable.")
    raw = work / "remote"
    with install_github.account(account.login):
        install_github.download(source, head, raw)
    staged = work / "updated"
    report = steps.payload(raw, staged, "game+source")
    install_update.require_same_kind(
        install_update.installed_kind(source_record), steps.payload_kind(staged, report["card"])
    )
    seen = install_update.observation(source, head, report["card"], observed)
    steps.finish(staged, source, head, report, "game+source")
    changes.require(
        layout.game_identity(staged) == layout.game_identity(root),
        "The incoming release has a different game identity.",
    )
    before, expected_other = original(root, source_record, work, account.login)
    with game_card.folder_lock(root):
        require_playability(root, staged)
        live = baseline.current(root)
        state = release.installed_digest(root, mode="game+source")
        other = release.installed_digest(root, mode="game+source", exclude=set(live))
        changes.require(
            other == expected_other or state == source_record["fingerprint"],
            "Edits outside the source selection need a manual review. Choose Keep both.",
        )
    incoming = baseline.current(staged)
    changes.require(install_previous.restorable(root), "Restore the missing ROM first to keep a rollback copy.")
    # A reviewed GitHub revision or isolated fix can replace the exact submitted local snapshot.
    # Paths introduced only on GitHub have no such snapshot and use the normal three-way comparison.
    hashes, local_hashes = baseline.blobs(incoming), baseline.blobs(live)
    for name, sent in item["sent"].items():
        if (
            item["installation"] == source_record["commit"]
            and not changes.shared_path(data, item, name)
            and hashes.get(name) == sent
            and name in item["local"]
            and local_hashes.get(name) != sent
        ):
            if local_hashes.get(name) != item["local"][name]:
                conflict([name])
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
    }, seen


def require_playability(root, staged):
    if not release.installed(staged).get("rom") and play.verified(root):
        raise JobError("REVIEW_REQUIRED", "This version has no ROM. Review the download from Games first.")


def apply(root, data, plan, work, seen):
    registry = host.registry()
    with install_swap.reserve(root, game_workers.BrokerWorkers(close_idle=True)), game_card.folder_lock(root):
        changes.require(
            release.installed_digest(root, mode="game+source") == plan["localDigest"]
            and release.installed(root)["commit"] == plan["installation"],
            "Local changes need another review.",
        )
        require_playability(root, work / "updated")
        slot = install_previous.slot_record(root, (registry.game_for_root(str(root)) or {}).get("lastBuild"))
        install_swap.replace(root, work / "updated", registry, slot=slot)
        install_updates.observe(root, seen)
    for item in data["pulls"]:
        if item["state"] == "open":
            item["installation"] = plan["commit"]
    records.event(data, "synced", records.lookup(data, plan["number"]), "Updated the game. Kept your local changes.")
    records.save(root, data)
