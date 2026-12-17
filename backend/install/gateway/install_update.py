"""An update reads the game under the path lock, releases it before running git, and takes it again before changing the
game it was read against. A game keeps its kind: an update or a Go back to a version of the other kind is refused
before anything moves (``KIND_DIFFERS``).
"""

from __future__ import annotations

import os
import shutil
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path

from ... import game
from ...system import safe_io
from .. import discover, install_build, install_locks, install_previous, install_source, install_updates
from ...game import game_card, layout, project, release
from ...library.gateway import game_workers, registered_root
from . import install_saves, install_swap
from .install_steps import CHOICES, InstallError, guard
from . import install_steps as steps

__all__ = ["installed_kind", "observation", "require_same_kind"]

KINDS = {"gbstudio": "a GB Studio game", "gbdk": "a game written in C"}


@dataclass(frozen=True)
class GoBackTarget:
    """The registered path and game identity an admitted Go back job is bound to."""

    library_id: str
    root: Path
    identity: str | None


def go_back_target(registry, library_id: str) -> GoBackTarget:
    """Read the registered game under its shared library path lock."""
    entry = registry.get(library_id)
    root = registered_root(entry)
    if project.game_id(root) != library_id:
        raise _changed()
    identity = layout.game_identity(root, bounded=True)
    recorded = (entry or {}).get("identity")
    if isinstance(recorded, str) and recorded != identity:
        raise _changed()
    return GoBackTarget(library_id, root, identity)


def baseline(root: Path, registry, record: dict) -> dict:
    """Writes nothing."""
    return {
        **_selection(root, registry, record),
        "edited": release.local_edits(root) is True,
        "digest": release.installed_digest(root, mode=record["mode"]),
    }


def _selection(root: Path, registry, record: dict) -> dict:
    """The registered game and installed version, without reading its payload."""
    entry = registry.game_for_root(str(root)) or {}
    return {
        "root": str(root),
        "libraryId": entry.get("id"),
        "identity": layout.game_identity(root),
        "canonical": record["source"].get("canonical"),
        "ref": record["source"].get("ref"),
        "mode": record["mode"],
        "commit": record.get("commit"),
    }


@steps.holding_off_reset
def update(
    root: Path,
    *,
    workers,
    choice: str | None = None,
    commit: str | None = None,
    source=None,
    expect: dict | None = None,
    repair: bool = False,
    advertised: dict | None = None,
    reviewed_mode: bool = False,
    mode: str | None = None,
    registry=None,
    allow_build: bool = False,
    allow_local: bool = False,
    step=steps.quiet,
    fetched: steps.Fetched | None = None,
) -> dict:
    """Consent to build (``allow_build``) is for the commit installed, so an update asks for it again. The run after a
    choice uses the commit and files the question kept. Discover rechecks approval before accepting that choice.
    GitHub, Discover and local imports require a fresh preview once the files are no longer kept."""
    root = Path(root)
    steps.check_params(choice=choice, commit=commit, mode=mode)
    registry = steps.registry_of(registry)
    with steps.entered(install_locks.root_lock(project.game_id(root), shared=True)):
        record = steps.record_of(root)
        steps.check_source(record["source"], source)
        base = baseline(root, registry, record)
        kept = steps.done(root, base["mode"], base["commit"], changed=False) if choice == "keep_mine" else None
        selected = steps.update_mode(base["mode"], mode, reviewed=bool(reviewed_mode and commit and source is not None))
        switching = selected != base["mode"]
        removing = switching and selected == "game"
        shelf = source is None and not repair
        if expect is not None:
            _bound(expect, base, choice)
            if expect.get("mode", base["mode"]) != selected:
                raise _changed()
            source, commit = expect.get("source"), expect.get("commit")
            steps.check_commit(commit)
        source = steps.resolved(source if source is not None else record["source"], allow_local)
    source = steps.settle_ref(source)
    if source.canonical != base["canonical"]:
        raise _changed()
    if fetched is not None and (fetched.source, fetched.commit) != (source, commit):
        fetched = None
    if kept is not None and (base["edited"] or removing or source.discover_id):
        return kept
    if shelf and source.discover_id and not advertised:
        raise InstallError("SOURCE_MOVED", "Refresh Discover and choose the update again.")
    step("fetching")
    staging = steps.staging(root.parent)
    try:
        # Recheck a same-source install's prepared bytes after waiting for the game id lock.
        incoming = fetched or steps.fetch_update(source, staging, commit, expect, advertised)
        head, card, at = incoming.commit, incoming.card, incoming.at
        if source.discover_id and (fetched is not None or commit is None):
            steps.confirm_discover(source, head, card)
        elif fetched is not None and not source.url.startswith(install_source.GITHUB):
            at = steps.checked_tip(source, head)[1]
        seen = observation(source, head, card, at)
        if card["id"] != base["identity"]:
            raise InstallError(
                "ANOTHER_GAME", "The source now holds a different game; it was not installed over this one."
            )
        require_same_kind(installed_kind(record), steps.payload_kind(incoming.folder, card))
        target = {"source": source.record(), "commit": head}
        if switching:
            target["mode"] = selected
        same_release = False
        if source.discover_id:
            if switching or (expect and expect.get("romSha256") != card["romSha256"]):
                raise _changed()
            target["romSha256"] = seen["romSha256"] = card["romSha256"]
            same_release = discover.same_release(record, game_card.load(root).get("gameVersion"), seen)
            if head == base["commit"] and card["romSha256"] != record["rom"]["sha256"]:
                raise _changed()
            if same_release and not release.missing_installed_rom(root, record):
                with _current(root, base) as live:
                    if live != record:
                        raise _changed()
                    install_updates.observe(root, seen)
                    return steps.done(root, selected, base["commit"], changed=False)
        if (
            (reviewed_mode or repair)
            and not switching
            and (head == base["commit"] or same_release)
            and (source.local or source.ref == base["ref"])
            and release.missing_installed_rom(root, record)
        ):
            step("checking")
            report = steps.payload(incoming.folder, staging / "game", selected, move=steps.copy, local=source.local)
            rom = report["rom"]
            if not rom or rom["sha256"] != record["rom"]["sha256"] or rom["path"] != record["rom"]["path"]:
                raise _changed()
            data = game.play.read_rom(staging / "game", rom["path"])
            if data is None:
                raise _changed()
            step("installing")
            with (
                _current(root, base) as live,
                steps.entered(game_workers.hold(root, workers)),
                game_card.folder_lock(root),
            ):
                if live != record or baseline(root, registry, live) != base or (root / "build").is_symlink():
                    raise _changed()
                safe_io.atomic_write_bytes(root / rom["path"], data, replace=False)
                if game.play.read_rom(root, rom["path"]) != data:
                    raise _changed()
                if not source.local:
                    install_updates.observe(root, seen)
                return steps.done(root, selected, base["commit"], changed=True)
        ask_edits = (base["edited"] or removing) and choice is None
        if repair and head != base["commit"] and (source.discover_id or not ask_edits):
            with _current(root, base) as current:
                selected = _selection(root, registry, current)
                if selected != {field: base[field] for field in selected}:
                    raise _changed()
                install_updates.observe(root, seen)
            raise InstallError("MOVED", "This version is no longer at its link. Update it instead.", commit=head)
        if source.discover_id:
            target.update(guard(lambda: install_saves.review(registry, root, incoming.folder, card)))
            if expect is not None and expect != {"baseline": base, **target}:
                raise _changed()
        if ask_edits or ("saveWarning" in target and expect is None):
            return _kept(_ask(root, {"baseline": base, **target}), incoming, at)
        if (
            not repair
            and not switching
            and head == base["commit"]
            and not base["edited"]
            and target["source"] == record["source"]
        ):
            with _current(root, base):
                asked = _compare(root, registry, base, target)
                if asked is not None:
                    return _kept(asked, incoming, at)
                if allow_build and base["mode"] == "game+source":
                    install_build.allow(root)
                install_updates.observe(root, seen)
                unchanged = steps.done(root, base["mode"], head, changed=False)
            return steps.built(unchanged, workers) if allow_build else unchanged
        step("checking")
        staged = staging / "game"
        taken = steps.Taken(shutil.move if fetched is not None else os.rename)
        report = steps.payload(incoming.folder, staged, selected, move=taken, local=source.local)
        if not report["rom"] and game.play.verified(root) and not reviewed_mode:
            raise InstallError("REVIEW_REQUIRED", "The new version has no ROM. Preview it before updating.")
        steps.finish(staged, source, head, report, selected, allow_build)
        step("installing")
        with _current(root, base), steps.entered(game_workers.hold(root, workers)), game_card.folder_lock(root):
            asked = _compare(root, registry, base, target)
            if asked is not None:
                taken.back()
                return _kept(asked, incoming, at)
            if (base["edited"] or removing or "saveWarning" in target) and choice == "keep_both":
                swapped = guard(lambda: install_swap.keep_both(root, registry, staged=staged, target=target))
            else:
                slot = None if repair else install_previous.slot_record(root, _last_build(registry, root))
                if source.discover_id and slot:
                    slot["batterySave"] = target["saveRevision"]
                if switching and slot:
                    slot["successorMode"] = selected
                swapped = guard(lambda: install_swap.replace(root, staged, registry, slot=slot, target=target))
            done = steps.completed(root, selected, head, swapped, seen)
    except steps.MovedListing as error:
        install_updates.observe(root, error.seen)
        raise
    except InstallError as error:
        if source.discover_id and error.code == "NOT_LISTED":
            install_updates.observe(root, install_updates.delisted(source))
        raise
    finally:
        steps.clean(staging)
    return steps.built(done, workers) if allow_build else done


@steps.holding_off_reset
def go_back(
    root: Path | GoBackTarget,
    *,
    workers,
    choice: str | None = None,
    expect: dict | None = None,
    registry=None,
    step=steps.quiet,
) -> dict:
    target = root if isinstance(root, GoBackTarget) else None
    root = target.root if target is not None else Path(root)
    library_id = target.library_id if target is not None else project.game_id(root)
    steps.check_params(choice=choice)
    registry = steps.registry_of(registry)
    with steps.entered(install_locks.root_lock(library_id, shared=True)):
        if target is not None and go_back_target(registry, library_id) != target:
            raise _changed()
        base = baseline(root, registry, steps.record_of(root))
        kept = install_previous.previous(root)
        if kept is None:
            raise InstallError("NO_PREVIOUS", "There is no previous version of this game to go back to.")
        require_same_kind(
            installed_kind(release.installed(root)), installed_kind(release.installed(Path(kept["folder"])))
        )
        restore = _restore_target(root, base, kept, registry)
        if expect is not None:
            _bound(expect, base, choice)
            if expect != {"baseline": base, **restore}:
                raise _changed()
        if choice == "keep_mine":
            return steps.done(root, base["mode"], base["commit"], changed=False)
        risky = base["edited"] or restore["removeSource"] or restore["removeRom"] or "saveWarning" in restore
        if risky and expect is None:
            return _ask(root, {"baseline": base, **restore})
    step("installing")
    with _current(root, base), steps.entered(game_workers.hold(root, workers)), game_card.folder_lock(root):
        asked = _compare(root, registry, base, restore)
        if asked is not None:
            return asked
        again = install_previous.previous(root)
        if again is None or _restore_target(root, base, again, registry) != restore:
            raise _changed()

        def build(restored):
            return install_previous.restored_build(restored, again["lastBuild"])

        if choice == "keep_both":
            swapped = guard(lambda: install_swap.keep_both(root, registry, build=build, target=restore))
        else:
            swapped = guard(lambda: install_swap.restore(root, registry, build=build, target=restore))
        return steps.completed(root, restore["previousMode"], restore["previous"], swapped)


def _restore_target(root, base, kept, registry):
    return {
        **guard(lambda: install_saves.rollback(registry, root, kept)),
        "previous": kept["commit"],
        "previousMode": kept["mode"],
        "previousVersion": kept["version"],
        "previousPlayable": kept["playable"],
        "removeSource": base["mode"] == "game+source" and kept["mode"] == "game",
        "removeRom": not kept["playable"] and game.play.verified(root) is not None,
    }


def installed_kind(record: dict | None) -> str:
    """An installed version's kind as it was installed, whatever the user changed since: an install recorded before
    kinds were recorded is a GB Studio game's."""
    return (record or {}).get("kind", "gbstudio")


def require_same_kind(have: str, coming: str) -> None:
    if have != coming:
        raise InstallError(
            "KIND_DIFFERS",
            f"That version is {KINDS[coming]} and this one is {KINDS[have]}: a game keeps its kind. Nothing was changed.",
        )


def _bound(expect: dict, base: dict, choice: str | None) -> None:
    """A choice's run is bound to the game it was asked about: ``CHANGED`` when the game is not as it was then."""
    if not isinstance(expect, dict) or expect.get("baseline") != base:
        raise _changed()
    if choice not in CHOICES:
        raise InstallError("BAD_CHOICE", f"Choose one of {', '.join(CHOICES)}.")


def _compare(root: Path, registry, base: dict, target: dict) -> dict | None:
    """Under the reservation: the game as it is now against ``base``. ``CHANGED`` for any difference but an edit; an
    untouched game edited meanwhile asks first (its ``needsChoice``, bound to ``target``); None when it is the same."""
    record = release.installed(root)
    if record is None:
        raise _changed()
    now = baseline(root, registry, record)
    if {**now, "edited": None, "digest": None} != {**base, "edited": None, "digest": None}:
        raise _changed()
    if now["digest"] == base["digest"]:
        return None
    if base["edited"]:
        raise _changed()
    return _ask(root, {"baseline": now, **target})


def _kept(asked: dict, incoming: steps.Fetched, at: float) -> dict:
    """The question, with the raw files its fetch brought kept for the choice's run (``install_stage``)."""
    steps.remember(incoming, at)
    return asked


def _ask(root: Path, expect: dict) -> dict:
    return {"ok": False, "needsChoice": True, "root": str(root), "choices": list(CHOICES), "expect": expect}


def _changed() -> InstallError:
    return InstallError("CHANGED", "The game changed while this was prepared. Nothing was changed; look at it again.")


def observation(source, head: str, card: dict, at: float) -> dict:
    """What a fetch saw of the branch, for the update cache: ``at`` when the remote answered, so a check that saw the
    branch later, while this one checked out and checked its game, keeps what it saw."""
    version = card.get("gameVersion")
    return {
        "canonical": source.canonical,
        "ref": source.ref,
        "commit": head,
        "version": version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else None,
        "at": at,
    }


@contextmanager
def _current(root: Path, base: dict):
    """Take the original id and path locks and yield the install record of the game still there."""
    if not project.project_exists(root.parent):
        raise _changed()
    with (
        steps.entered(install_locks.id_lock(root.parent, base["identity"] or "unknown", wait=0)),
        steps.entered(install_locks.root_lock(project.game_id(root))),
    ):
        if layout.game_identity(root) != base["identity"]:
            raise _changed()
        record = release.installed(root)
        if record is None:
            raise _changed()
        yield record


def _last_build(registry, root: Path) -> dict | None:
    entry = registry.game_for_root(str(root)) or {}
    return entry.get("lastBuild") if isinstance(entry.get("lastBuild"), dict) else None
