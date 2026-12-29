from __future__ import annotations

import base64
import os
import tempfile
import time
from pathlib import Path

from ... import game
from ...system import paths
from .. import discover, install_archive, install_check, install_locks, install_source
from ...library import Registry
from ...library.gateway import deletion
from ...game import game_card, layout, licence, release
from . import install_conflict, install_update
from . import install_steps as steps
from .install_conflict import Conflict
from .install_steps import InstallError, guard

MAX_README_CHARS = 64 * 1024


def inspect(link, *, registry: Registry | None = None, allow_local: bool = False) -> dict:
    """Read from a fetch in a temporary folder outside the games. Each mode has its own report, so a game whose source
    is broken can still install alone."""
    source = steps.settled(link, allow_local)
    with tempfile.TemporaryDirectory(prefix="hermretro-inspect-") as workspace:
        workspace = Path(workspace)
        try:
            fetched = steps.fetch(source, workspace)
        except InstallError as error:
            if error.code != "NOT_INSTALLABLE":
                raise
            return {"ok": False, "source": source.record(), "commit": error.details.get("commit"), **error.details}
        return _inspect(fetched, workspace, registry)


def inspect_discover(identifier, digest, *, registry: Registry) -> dict:
    if not isinstance(identifier, str) or not isinstance(digest, str) or not discover.SHA256.fullmatch(digest):
        raise InstallError("BAD_PARAMS", "Choose a game from Discover.")
    with tempfile.TemporaryDirectory(prefix="hermretro-discover-") as temp:
        workspace = Path(temp)
        fetched = steps.fetch_discover(discover.source(identifier), workspace, digest=digest)
        return _inspect(fetched, workspace, registry)


def inspect_files(files, *, directory: bool, registry: Registry) -> dict:
    with tempfile.TemporaryDirectory(prefix="hermretro-import-") as temp:
        workspace = Path(temp)
        folder = workspace / "raw"
        source, commit = steps.guard(lambda: install_archive.prepare(files, folder, directory=directory))
        card, _ = install_check.read_card(folder)
        return _inspect(
            steps.Fetched(folder, source, commit, card, time.time()),
            workspace,
            registry,
        )


def _inspect(fetched, workspace, registry):
    source = fetched.source
    folder, commit, card = fetched.folder, fetched.commit, fetched.card
    alone = _review(folder, workspace / "game", "game", source.local)
    project = bool(game.descriptors.project_entries(folder)[0])
    with_source = _review(folder, workspace / "game+source", "game+source", source.local) if project else None
    reported = (with_source or alone)[1]
    plugins = with_source[1].get("plugins", []) if with_source else []
    registry = steps.registry_of(registry)
    holders = _holders(registry, card["id"], source)
    reviews = {"game": alone, "game+source": with_source}
    found = {
        "ok": True,
        "source": source.record(),
        "commit": commit,
        "title": card.get("title"),
        "id": card.get("id"),
        "version": card.get("gameVersion"),
        "format": card.get("format", 1),
        "author": card.get("author") if isinstance(card.get("author"), str) else None,
        "licence": licence.chosen(card),
        "description": next(
            (card[key] for key in ("description", "tagline") if isinstance(card.get(key), str) and card[key]),
            None,
        ),
        "kind": game.project.game_kind(folder) if project else card.get("kind"),
        "project": game.game_project_file(folder).name if game.game_project_file(folder) else None,
        "local": source.local,
        "mode": "game+source" if project else "game",
        "modes": {
            "game": alone[0],
            "game+source": with_source[0] if with_source else None,
        },
        "containsCode": bool(plugins)
        or (project and not game.project.written_in_c(folder) and (folder / "assets" / "engine").is_dir()),
        "rom": alone[1].get("rom") or reported.get("rom"),
        "cover": _cover_url(folder),
        "readme": _readme(folder),
        "problems": [],
        "warnings": reported.get("warnings", []),
        "needsBuildConsent": project,
        "plugins": plugins,
        "alreadyInstalled": holders,
        "conflict": _conflict(holders, reviews, workspace, source, commit, card, registry),
    }
    if any(review is not None and review[0]["ok"] for review in reviews.values()):
        steps.remember(fetched, fetched.at)
    return found


def _conflict(
    holders: list[dict], reviews: dict, workspace: Path, source, commit: str, card: dict, registry: Registry
) -> dict | None:
    if not holders or any(holder["sameSource"] for holder in holders):
        return None
    holder = holders[0]
    existing = Path(holder["root"])
    files = deletion.files_revision(existing)
    changes = {
        mode: install_conflict.preview(existing, workspace / mode, source, commit, review[1], mode)
        if review is not None and review[0]["ok"]
        else None
        for mode, review in reviews.items()
    }
    if deletion.files_revision(existing) != files:
        raise InstallError("CHANGED", "The game changed during review. Read it again.")
    return {
        "holder": {"id": holder["id"], "title": holder["title"], "root": holder["root"], "filesRevision": files},
        "changes": changes,
        "rename": install_conflict.rename_offer(card["title"], registry, paths.games_dir()),
    }


def _review(folder: Path, staged: Path, mode: str, local: bool) -> tuple[dict, dict]:
    """Made on a copy of its payload: the checkout stays as it is for the other mode."""
    taken, problems = install_check.take_payload(folder, staged, mode, move=steps.copy)
    report = install_check.check(staged, taken, local=local) if not problems else {"ok": False, "problems": problems}
    files = (
        [
            {"path": path.relative_to(staged).as_posix(), "size": path.stat().st_size}
            for path in sorted(staged.rglob("*"))
            if path.is_file()
        ]
        if report["ok"]
        else []
    )
    return {
        "ok": report["ok"],
        "problems": report["problems"],
        "files": files,
        "size": sum(item["size"] for item in files),
    }, report


@steps.holding_off_reset
def install(
    source,
    commit: str,
    *,
    workers,
    mode: str | None = None,
    identity: str | None = None,
    conflict: Conflict | None = None,
    registry: Registry | None = None,
    games_dir: Path | None = None,
    allow_build: bool = False,
    allow_local: bool = False,
    step=steps.quiet,
) -> dict:
    """``identity``: the game id the user reviewed (another is ``CHANGED``). ``allow_build`` is the user's consent to
    build a game with its source here (``install_build``). Raises ``InstallError`` and changes nothing when it cannot
    (Overwrite reports a separate copy if cleanup cannot finish)."""
    source = steps.settled(source, allow_local)
    steps.check_params(mode=mode)
    steps.check_commit(commit)
    registry = steps.registry_of(registry)
    games = Path(games_dir) if games_dir else paths.games_dir(create=True)
    step("fetching")
    staging = steps.staging(games)
    try:
        fetched = steps.fetch(source, staging, commit)
        folder, head, card = fetched.folder, fetched.commit, fetched.card
        identifier = card["id"]
        if identity is not None and identity != identifier:
            raise InstallError("CHANGED", "The game changed since it was read; read it again.")
        with steps.entered(install_locks.id_lock(games, identifier)):
            holders = _holders(registry, identifier, source) or _recover_orphan(registry, games, identifier, source)
            same = [holder for holder in holders if holder["sameSource"]]
            if conflict is not None and (same or not holders):
                raise InstallError("CHANGED", "The installed game changed. Read it again.")
            if same:
                return update(
                    same[0]["root"],
                    source=source,
                    commit=commit,
                    mode=mode,
                    workers=workers,
                    registry=registry,
                    allow_build=allow_build,
                    allow_local=allow_local,
                    step=step,
                    fetched=fetched,
                )
            holder = install_conflict.holder_of(conflict, holders) if holders else None
            step("checking")
            staged = staging / "game"
            report = steps.payload(folder, staged, mode, local=source.local)
            steps.finish(staged, source, head, report, report["mode"], allow_build)
            step("installing")
            if holder is not None and conflict.choice == "overwrite":
                done = install_conflict.overwrite(
                    staged, conflict, holder, registry=registry, games=games, workers=workers, step=step
                )
            else:
                title = card["title"]
                if holder is not None:
                    title = install_conflict.rename(staged, title, conflict.title, registry, games)
                with install_locks.games_lock(games):
                    root = guard(lambda: install_locks.unique_folder(games, title))
                    os.rename(staged, root)
                registry.upsert(str(root))  # a failure here leaves a folder the next install recovers
                done = steps.done(root, report["mode"], head, changed=True)
    finally:
        steps.clean(staging)
    return steps.built(done, workers) if allow_build else done


def update(root: Path, *, workers, **options) -> dict:
    return install_update.update(Path(root), workers=workers, **options)


def go_back(root: Path | install_update.GoBackTarget, *, workers, **options) -> dict:
    return install_update.go_back(root, workers=workers, **options)


def _holders(registry: Registry, identifier: str, source: install_source.Source) -> list[dict]:
    found = []
    for library_id, entry in registry.load()["games"].items():
        stored = entry.get("projectRoot") if isinstance(entry, dict) else None
        if isinstance(stored, str) and os.path.isdir(stored) and _same_game(Path(stored), identifier):
            found.append(_holder(Path(stored), source, library_id))
    return found


def _recover_orphan(registry: Registry, games: Path, identifier: str, source: install_source.Source) -> list[dict]:
    """A game folder an earlier install moved into place but did not register (it stopped in between): registered
    now, and answered as the holder, so the install becomes its update instead of a second copy."""
    for name in sorted(os.listdir(games)):
        folder = games / name
        if name.startswith(".") or not folder.is_dir() or folder.is_symlink() or not _same_game(folder, identifier):
            continue
        if release.installed(folder) is not None:
            entry = registry.upsert(str(folder))
            return [_holder(folder, source, (entry or {}).get("id"))]
    return []


def _same_game(root: Path, identifier: str) -> bool:
    return identifier in (layout.game_identity(root), game_card.load(root).get("id"))


def _holder(root: Path, source: install_source.Source, library_id: str | None) -> dict:
    record = release.installed(root)
    same = record is not None and record["source"].get("canonical") == source.canonical
    return {
        "root": str(root),
        "id": library_id,
        "title": game_card.load(root).get("title"),
        "sameSource": same,
        "repair": release.missing_installed_rom(root, record),
        "mode": record["mode"] if record else None,
        "ref": record["source"].get("ref") if record else None,
        "commit": record.get("commit") if record else None,
    }


def _cover_url(folder: Path) -> str | None:
    cover = folder / game_card.COVER_FILE
    if not install_check._regular(cover) or cover.stat().st_size > game_card.MAX_COVER_BYTES:
        return None
    with cover.open("rb") as handle:
        return "data:image/png;base64," + base64.b64encode(handle.read(game_card.MAX_COVER_BYTES)).decode()


def _readme(folder: Path) -> str | None:
    readme = folder / "README.md"
    if not install_check._regular(readme):
        return None
    with readme.open(encoding="utf-8", errors="replace") as handle:
        return handle.read(MAX_README_CHARS)
