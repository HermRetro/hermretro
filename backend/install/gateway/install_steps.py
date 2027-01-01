from __future__ import annotations

import functools
import os
import shutil
import tempfile
import time
from contextlib import ExitStack, contextmanager
from dataclasses import dataclass
from pathlib import Path

from ...library.gateway import InstallError
from . import baseline
from ...system import paths
from .. import (
    discover,
    install_github,
    install_updates,
    install_locks,
    install_source,
    install_build,
    install_check,
    install_git,
    install_stage,
    SwapError,
)
from ...library import Registry
from ...game import game_card, game_id, layout, play, release

__all__ = ["finish", "payload", "payload_kind"]

CHOICES = ("keep_mine", "take_theirs", "keep_both")
MODES = release.INSTALL_MODES
# The published files ``layout.ensure`` rewrites when installing: the card's managed fields, the ignore list's
# ``/scratch/``. It only adds a missing changelog or licence and leaves the rest as published.
REWRITTEN = (game_card.CARD_FILE, ".gitignore")


def quiet(_step: str) -> None:
    """A change's ``step`` callback when nobody follows it (``jobs.Job.step`` when the page does)."""


def check_source(*sources) -> None:
    if any(map(discover.follows, sources)):
        guard(discover.require_enabled)


def resolved(link, allow_local: bool) -> install_source.Source:
    source = guard(lambda: install_source.resolve(link, allow_local=allow_local))
    check_source(source)
    return source


def settled(link, allow_local: bool) -> install_source.Source:
    return settle_ref(resolved(link, allow_local))


def settle_ref(source: install_source.Source) -> install_source.Source:
    """Resolve a missing branch outside the library lock. This can contact the remote."""
    if source.local or source.discover_id:
        return source
    if source.url.startswith(install_source.GITHUB):
        return guard(lambda: install_github.settle(source))
    return guard(lambda: install_git.settle(source))


def guard(step):
    try:
        return step()
    except (install_source.SourceError, SwapError) as error:
        raise InstallError(error.code, error.message, **getattr(error, "details", {})) from error


@contextmanager
def entered(manager):
    with ExitStack() as stack:
        yield guard(lambda: stack.enter_context(manager))


def holding_off_reset(change):
    """The factory reset is held off from the change's first step to its last: a reset that ran while it settled the
    link or fetched would see its games deleted, then the change put a game back."""

    @functools.wraps(change)
    def held(*args, **kwargs):
        with entered(install_locks.changes_open()):
            return change(*args, **kwargs)

    return held


def check_params(*, choice=None, commit=None, mode=None) -> None:
    if choice is not None and choice not in CHOICES:
        raise InstallError("BAD_CHOICE", f"Choose one of {', '.join(CHOICES)}.")
    if commit is not None:
        check_commit(commit)
    if mode is not None and mode not in MODES:
        raise InstallError("BAD_MODE", f"Install as one of {', '.join(MODES)}.")


def update_mode(installed: str, mode: str | None, *, reviewed: bool) -> str:
    if mode and mode != installed and not reviewed:
        raise InstallError("MODE_DIFFERS", f"This game is installed as {installed}; it updates as it was installed.")
    return mode or installed


def check_commit(commit) -> None:
    if not install_git.is_commit(commit):
        raise InstallError("BAD_COMMIT", "Install the exact commit that was read (40 hex digits).")


def staging(games: Path) -> Path:
    """A new staging folder in the games folder (``.install-*``): the same disk as the games."""
    games.mkdir(parents=True, exist_ok=True)
    return Path(tempfile.mkdtemp(prefix=".install-", dir=games))


@dataclass(frozen=True)
class Fetched:
    """A private raw payload, its checked card and the tip observation that selected it."""

    folder: Path
    source: install_source.Source
    commit: str
    card: dict
    at: float


def remember(fetched: Fetched, at: float) -> None:
    """A GitHub or local confirmation can only consume the exact bytes kept here."""
    source = fetched.source
    required = source.local or source.discover_id is not None or source.url.startswith(install_source.GITHUB)
    saved = install_stage.remember(source, fetched.commit, fetched.folder, fetched.card, at, wait=install_stage.WAIT)
    if required and not saved:
        raise InstallError(
            "PREVIEW_UNAVAILABLE", "Could not save the game preview. Check free disk space and try again."
        )


def checked_tip(source: install_source.Source, commit: str | None) -> tuple[str, float]:
    """Observe the tip and refuse a reviewed commit the source has moved past."""
    if source.local:
        if commit is None:
            raise InstallError("PREVIEW_EXPIRED", "Choose the local game again.")
        return commit, time.time()
    if source.discover_id:
        seen = guard(lambda: discover.current(source.discover_id))["commit"]
    else:
        transport = install_github if source.url.startswith(install_source.GITHUB) else install_git
        seen = guard(lambda: transport.remote_commit(source))
    at = time.time()
    if commit is not None and seen != commit:
        raise InstallError("SOURCE_MOVED", "The game changed since it was read; read it again.", commit=seen)
    return seen, at


def fetch(source: install_source.Source, workspace: Path, commit: str | None = None) -> Fetched:
    """Restore the reviewed files for a GitHub or local confirmation. Fresh GitHub reads resolve
    the tip before fetching a pinned archive. Git clones must still match the observed tip."""
    check_source(source)
    github = source.url.startswith(install_source.GITHUB)
    if source.discover_id and commit is None:
        return fetch_discover(source, workspace)
    if source.local or source.discover_id or (github and commit is not None):
        if commit and (kept := reviewed(source, workspace, commit, wait=install_stage.WAIT)) is not None:
            return kept
        raise InstallError("PREVIEW_EXPIRED", "The preview expired. Preview the game again.")
    seen, at = checked_tip(source, commit)
    if github:
        folder = workspace / "github"
        guard(lambda: install_github.download(source, seen, folder))
        card, problems = install_check.read_card(folder)
        if problems:
            raise InstallError(
                "NOT_INSTALLABLE",
                "This repository does not contain a HermRetro game.",
                problems=problems,
                commit=seen,
            )
        return Fetched(folder, source, seen, card, at)
    if commit is not None and (kept := reviewed(source, workspace, commit)) is not None:
        return Fetched(kept.folder, source, seen, kept.card, at)
    checkout = workspace / "clone"
    head = guard(lambda: install_git.fetch(source, checkout))
    if head != seen:
        raise InstallError("SOURCE_MOVED", "The game changed while it was fetched; try again.", commit=head)
    entries = guard(lambda: install_git.tree(checkout, source.subdir))
    if not entries:
        raise InstallError(
            "BAD_FOLDER",
            f"The repository has no folder {source.subdir!r}." if source.subdir else "The repository is empty.",
        )
    unsafe = install_git.tree_problems(
        entries, max_files=install_check.MAX_FILES, max_total=install_check.MAX_TOTAL_BYTES
    )
    if unsafe:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=unsafe, commit=head)
    guard(lambda: install_git.checkout(checkout, source.subdir))
    folder = guard(lambda: install_source.within(checkout, source.subdir))
    card, problems = install_check.read_card(folder)
    if problems:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=problems, commit=head)
    return Fetched(folder, source, head, card, at)


def fetch_update(source: install_source.Source, workspace: Path, commit, expect, advertised) -> Fetched:
    """A shelf release is pinned before its first download and through any subsequent choice."""
    if advertised:
        if not source.discover_id or (
            expect is not None and advertised != {"commit": commit, "romSha256": expect.get("romSha256")}
        ):
            raise InstallError("CHANGED", "The game changed. Refresh Discover and try again.")
        if expect is None:
            return fetch_discover(source, workspace, commit=advertised["commit"], digest=advertised["romSha256"])
    if expect is not None and (kept := reviewed(source, workspace, commit, wait=install_stage.WAIT)) is not None:
        return kept
    return fetch(source, workspace, commit)


class MovedListing(InstallError):
    """Keep the new observation for Games without granting permission to install it."""

    def __init__(self, source, entry):
        super().__init__("SOURCE_MOVED", "The game changed. Choose the new release and try again.")
        self.seen = install_updates.listed(source, entry)


def confirm_discover(source, commit, card):
    entry = guard(lambda: discover.current(source.discover_id))
    if entry["commit"] != commit or discover.card(entry) != card:
        raise MovedListing(source, entry)


def fetch_discover(source: install_source.Source, workspace: Path, *, digest=None, commit=None) -> Fetched:
    entry = guard(lambda: discover.current(source.discover_id))
    if (digest is not None and entry["rom"]["sha256"] != digest) or (commit is not None and entry["commit"] != commit):
        raise MovedListing(source, entry)
    at = time.time()
    folder = workspace / "discover"
    card = guard(lambda: discover.download(entry, folder))
    return Fetched(folder, source, entry["commit"], card, at)


def reviewed(source: install_source.Source, workspace: Path, commit: str, *, wait: float = 0) -> Fetched | None:
    """The raw files an earlier fetch of ``commit`` kept (``install_stage``), verified and with their card checked
    again. Discover also requires the reviewed game to still be listed. ``wait``: seconds to wait for a busy cache."""
    kept = install_stage.restore(source, commit, workspace, wait=wait)
    if kept is None:
        return None
    folder, at = kept
    card, problems = install_check.read_card(folder)
    if source.discover_id:
        # A preview cached by an older plugin can lack the creator's notice.
        if not (folder / "LICENSE").is_file():
            return None
        confirm_discover(source, commit, card)
        at = time.time()
    return None if problems else Fetched(folder, source, commit, card, at)


def payload(folder: Path, game: Path, mode: str | None, *, move=os.rename, local=False) -> dict:
    taken, problems = install_check.take_payload(folder, game, mode, move=move)
    if mode == "game+source" and any(problem["code"] == "NO_SOURCE" for problem in problems):
        raise InstallError("NO_SOURCE", "This game's link has no source to install with it. Nothing was changed.")
    report = install_check.check(game, taken, local=local) if not problems else {"ok": False, "problems": problems}
    if not report["ok"]:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=report["problems"])
    return report


def copy(source: Path, target: Path) -> None:
    if source.is_dir():
        shutil.copytree(source, target, symlinks=True)
    else:
        shutil.copy2(source, target, follow_symlinks=False)


class Taken:
    """``take_payload``'s move for an update: it copies the files ``finish`` may rewrite (``REWRITTEN``) and moves the
    rest with ``move``; ``back`` moves those back, so the fetched folder is whole again for a question to keep."""

    def __init__(self, move):
        self.move, self.moved = move, []

    def __call__(self, source: Path, target: Path) -> None:
        if source.name in REWRITTEN:
            copy(source, target)
            return
        self.move(source, target)
        self.moved.append((source, target))

    def back(self) -> None:
        for source, target in self.moved:
            self.move(target, source)


def payload_kind(folder: Path, card: dict) -> str:
    kind, problems = install_check.payload_kind(folder, card)
    if problems:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=problems)
    return kind


def finish(
    game: Path, source: install_source.Source, commit: str, report: dict, mode: str, allow_build: bool = False
) -> None:
    """The fetched game as an installed game, still in staging: its layout, its install record (in ``mode``, with
    ``rom.published``: its author's card named the checked ROM's SHA-256) and, for a game with its source the user
    allowed to build, that consent (for this commit)."""
    layout.ensure(game, installing=True)
    rom = report["rom"] and {
        "path": report["rom"]["path"],
        "sha256": report["rom"]["sha256"],
        "published": report["card"].get("romSha256") is not None
        and not (source.local and report["card"].get("localRom")),
    }
    record = release.record_install(game, source=source.record(), commit=commit, mode=mode, rom=rom)
    if mode == "game+source":
        record["baseArchive"] = baseline.capture(game)
        record["otherFiles"] = release.installed_digest(game, mode=mode, exclude=set(baseline.names(game)))
        layout.write_state(game, layout.INSTALL_FILE, record)
    if allow_build and mode == "game+source":
        install_build.allow(game)


def built(done: dict, workers) -> dict:
    """The game is installed either way, and plays the ROM it came with. Called outside every lock: the broker takes
    the game's folder lock."""
    if not done.get("testBuildDue") or not install_build.allowed(Path(done["root"])):
        return done
    try:
        made = workers.test_build(Path(done["root"]))
    except Exception as error:  # the install stands; the build is told as not made
        made = {"built": False, "error": getattr(error, "message", None) or str(error)}
    return {**done, "testBuild": made}


def clean(folder: Path) -> None:
    """Remove a staging folder: it holds only what was fetched (the change took the payload into its own folder)."""
    shutil.rmtree(folder, ignore_errors=True)


def completed(root, mode, commit, swapped, seen=None):
    """After a committed swap the retained player must retire its old save revision."""
    try:
        result = {**done(root, mode, commit, changed=True), **swapped}
        if seen is not None:
            try:
                install_updates.observe(root, seen)
            except (OSError, ValueError):
                result["warning"] = "Game updated. Could not save the update check."
        return result
    except Exception as error:
        raise InstallError("UPDATED", "The game changed. Refresh Games to see the result.", changed=True) from error


def register_copy(root: Path, registry: Registry) -> str:
    """A stopped install can leave an unregistered folder. Keep it for recovery, never report it as playable."""
    identifier = game_id(root)
    if not registry.upsert(str(root), only_if_missing=True) or registry.registered_root(identifier) != root.resolve():
        raise InstallError("IO_ERROR", f"Could not add {root.name} to the library. Check the games folder.")
    return identifier


def done(root: Path, mode: str, commit: str | None, *, changed: bool) -> dict:
    return {
        "ok": True,
        "root": str(root),
        "id": game_id(root),
        "title": game_card.load(root).get("title"),
        "mode": mode,
        "commit": commit,
        "changed": changed,
        "playable": play.verified(root) is not None,
        # A game with its source is built once on this computer (with the user's consent, ``install_build``), so its
        # ROM is known to come from that source.
        "testBuildDue": mode == "game+source" and install_build.test_build(root) is None,
    }


def registry_of(registry: Registry | None) -> Registry:
    return registry if registry is not None else Registry(paths.library_dir())


def record_of(root: Path) -> dict:
    record = release.installed(root)
    if record is None:
        raise InstallError("NOT_INSTALLED", "This game was made here, not installed from a link.")
    return record
