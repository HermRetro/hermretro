from __future__ import annotations

import contextvars
import fcntl
import logging
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path

from ..system import paths
from ..system.locks import file_lock
from ..game import game_card, layout, release, shelf_reads
from . import discover, install_check, install_git, install_github
from .install_locks import SwapError, changes_open
from .install_source import Source, SourceError, resolve

__all__ = ["FILES", "ListingUpdates", "forget", "observe", "update_info"]

logger = logging.getLogger(__name__)

CACHE = "updates.json"
LOCK = "updates.lock"
BATCH_LOCK = "updates.batch.lock"
FILES = (CACHE, LOCK, BATCH_LOCK)
FLOOR_SECONDS = 900
AT_ONCE = 4
DISCOVER_GROUP = 64  # limit how many install records one cache lock and one failed write can cover


def read() -> dict:
    """Raises ``OSError`` or ``ValueError`` when it cannot be read."""
    path = paths.library_dir() / CACHE
    try:
        data = shelf_reads.read_json(path)
    except FileNotFoundError:
        return {}
    if not isinstance(data, dict):
        raise ValueError(f"{path} is not a JSON object.")
    return data


@contextmanager
def _changing(*, strict_io: bool = False):
    folder = paths.library_dir()
    with file_lock(folder / LOCK, dir_mode=0o700):
        try:
            data = read()
        except (OSError, ValueError) as error:
            if strict_io and isinstance(error, OSError):
                raise  # a temporary read failure must not overwrite other groups with an empty cache
            data = {}  # rebuild malformed cache data on the next check
        yield data
        paths.write_json_atomic(folder / CACHE, data)


def observe(root: Path, seen: dict, *, broadcast=None) -> bool:
    identity = layout.game_identity(Path(root))
    if identity is None:
        return False
    with _changing() as data:
        newer = _observe(data, Path(root), identity, seen)
    if newer and broadcast is not None:
        broadcast("updates", {"game": identity})
    return newer


def _observe(data: dict, root: Path, identity: str, seen: dict) -> bool:
    record = release.installed(root)  # read again now: the game may follow another branch since
    if record is None or (seen["canonical"], seen["ref"]) != _followed(record):
        return False
    entry = data.setdefault(identity, {"attemptAt": None, "seen": None})
    # A catalogue without this game supersedes older checks, including downloads still in flight.
    held = entry.get("seen") or entry.get("delisted")
    newer = not isinstance(held, dict) or _followed(held) != _followed(seen) or (held.get("at") or 0) < seen["at"]
    if not newer:
        return False
    if seen.get("commit") is None:
        entry["seen"] = None
        entry["delisted"] = dict(seen)
    else:
        entry.pop("delisted", None)
        entry["seen"] = dict(seen)
    return True


def forget(identity: str) -> None:
    with _changing() as data:
        data.pop(identity, None)


def _followed(record: dict) -> tuple:
    source = record.get("source") if isinstance(record.get("source"), dict) else record
    return source.get("canonical"), source.get("ref")


class ListingUpdates:
    """One shelf listing can reuse even a large updates file until an install or check replaces it."""

    def __init__(self):
        self._revision = None
        self._entries = None

    def entry(self, identity: str):
        revision = shelf_reads.stamp((paths.library_dir() / CACHE).stat())
        if revision != self._revision:
            try:
                self._entries = read()
            except ValueError:
                self._entries = None  # Don't parse a corrupt file again for every game.
            self._revision = revision
        if self._entries is None:
            raise ValueError("Invalid update cache.")
        return self._entries.get(identity)


def update_info(root: Path, *, updates: ListingUpdates | None = None) -> dict | None:
    record = release.installed(Path(root))
    identity = layout.game_identity(Path(root))
    entry = None
    try:
        if identity and updates is not None:
            entry = updates.entry(identity)
        elif identity:
            entry = shelf_reads.read_json(paths.library_dir() / CACHE, key=identity)
    except FileNotFoundError:
        pass
    except (OSError, ValueError):
        return None
    seen = entry.get("seen") if isinstance(entry, dict) and isinstance(entry.get("seen"), dict) else None
    matches = seen is not None and record is not None and _followed(seen) == _followed(record)
    version = _version(game_card.load(Path(root)))
    info = {
        "available": matches
        and seen.get("commit") != record.get("commit")
        and not discover.same_release(record, version, seen),
        "version": version,
        "remoteVersion": seen.get("version") if matches else None,
    }
    if info["available"] and record["source"]["url"].startswith("discover:"):
        info["advertised"] = {"commit": seen["commit"], "romSha256": seen.get("romSha256")}
    return info


def _version(card: dict) -> str | None:
    version = card.get("gameVersion")
    return version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else None


def remote_tip(record: dict, *, allow_local: bool = False) -> tuple[Source, str]:
    source = resolve(record["source"], allow_local=allow_local)
    if source.local:
        raise ValueError("Local imports have no remote.")
    if source.discover_id:
        return source, discover.current(source.discover_id)["commit"]
    transport = install_github if source.url.startswith("https://github.com/") else install_git
    return source, transport.remote_commit(source)


def listed(source: Source, entry: dict, *, at: float | None = None) -> dict:
    return {
        "canonical": source.canonical,
        "ref": source.ref,
        "commit": entry["commit"],
        "version": entry["version"],
        "romSha256": entry["rom"]["sha256"],
        "at": time.time() if at is None else at,
    }


def delisted(source: Source, *, at: float | None = None) -> dict:
    return {"canonical": source.canonical, "ref": source.ref, "commit": None, "at": time.time() if at is None else at}


class _Catalogue:
    """One lazy snapshot per background batch, including a failed read. Never used to authorize a download."""

    def __init__(self):
        self.lock = threading.Lock()
        self.ready = threading.Event()
        self.at = None
        self.games = None

    def observation(self, source: Source) -> dict:
        discover.require_enabled()
        with self.lock:
            first = self.at is None
            if first:
                # A delisting observed while this request is in flight must win.
                self.at = time.time()
        if first:
            try:
                self.games = {game["id"]: game for game in discover.catalogue()}
            finally:
                self.ready.set()
        else:
            self.ready.wait()
        if self.games is None:
            raise ValueError("Discover catalogue unavailable for this batch.")
        entry = self.games.get(source.discover_id)
        return listed(source, entry, at=self.at) if entry else delisted(source, at=self.at)


def look(root: Path, *, allow_local: bool = False, known: dict | None = None) -> dict:
    """The version is read only for a commit the cached observation does not already name."""
    return _look(root, release.installed(Path(root)), allow_local, known, None)


def _look(root, record, allow_local, known, catalogue):
    if record["source"].get("url", "").startswith("discover:"):
        return (catalogue or _Catalogue()).observation(resolve(record["source"]))
    source, commit = remote_tip(record, allow_local=allow_local)
    at = time.time()
    if known and _followed(known) == (source.canonical, source.ref) and known.get("commit") == commit:
        version = known.get("version")
    else:
        version = remote_version(source, commit, layout.game_identity(Path(root)))
    return {"canonical": source.canonical, "ref": source.ref, "commit": commit, "version": version, "at": at}


def remote_version(source: Source, commit: str, identity: str | None) -> str | None:
    data = install_git.remote_card(source, commit)
    if data is None:
        return None
    card, problems = install_check.parse_card(data)
    return _version(card) if not problems and card.get("id") == identity else None


def start(registry, *, broadcast=None, allow_local: bool = False) -> dict:
    """On a thread of its own, in a copy of this context (the RPC's profile)."""
    folder = paths.library_dir()
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    handle = open(folder / BATCH_LOCK, "a+")  # noqa: SIM115 - held by the batch's thread until it ends
    try:
        fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        handle.close()
        return {"ok": True, "checking": True}
    try:
        roots, discovered = _due(registry)
    except Exception:
        handle.close()
        raise
    if not roots and not discovered:
        handle.close()
        return {"ok": True, "checking": False}
    batch = contextvars.copy_context()
    threading.Thread(
        target=batch.run,
        args=(_batch, handle, roots, discovered, broadcast, allow_local),
        name="hermretro-updates",
        daemon=True,
    ).start()
    return {"ok": True, "checking": True}


def _eligible(record: dict | None) -> bool:
    if not record or record["source"].get("url", "").startswith("import:"):
        return False
    return discover.enabled() or not discover.follows(record["source"])


def _attempt(data: dict, identity: str) -> dict:
    entry = data.setdefault(identity, {"attemptAt": None, "seen": None})
    entry["attemptAt"] = time.time()
    return entry


def _due(registry) -> tuple[list[Path], list[Path]]:
    try:
        cache = read()
    except (OSError, ValueError):
        cache = {}
    now, roots, discovered = time.time(), [], []
    for entry in registry.load()["games"].values():
        stored = entry.get("projectRoot") if isinstance(entry, dict) else None
        root = Path(stored) if isinstance(stored, str) else None
        record = release.installed(root) if root and root.is_dir() else None
        if not _eligible(record):
            continue
        attempt = (cache.get(layout.game_identity(root) or "") or {}).get("attemptAt")
        if not isinstance(attempt, (int, float)) or now - attempt > FLOOR_SECONDS:
            if record["source"].get("url", "").startswith("discover:"):
                discovered.append(root)
            else:
                roots.append(root)
    return roots, discovered


def _groups(games: list):
    for start in range(0, len(games), DISCOVER_GROUP):
        yield games[start : start + DISCOVER_GROUP]


def _batch(handle, roots: list[Path], discovered: list[Path], broadcast, allow_local: bool) -> None:
    try:
        with changes_open(), ThreadPoolExecutor(max_workers=AT_ONCE) as pool:
            catalogue = _Catalogue()
            pending = []
            for group in _groups(discovered):
                try:
                    pending.extend(_discover_attempts(group, roots))
                except OSError:
                    logger.exception("Could not record Discover attempts")
            if pending:
                pool.submit(contextvars.copy_context().run, _check_discover, pending, broadcast, catalogue)
            for root in roots:
                pool.submit(contextvars.copy_context().run, _check, root, broadcast, allow_local, catalogue)
    except SwapError:  # a reset running now: the next page visit checks again
        pass
    finally:
        handle.close()


def _discover_attempts(roots: list[Path], ordinary: list[Path]) -> list[tuple[Path, str, Source]]:
    # One request for all of these games. Commit every attempt before starting it, even on an outage.
    pending = []
    with _changing(strict_io=True) as data:
        for root in roots:
            try:
                identity = layout.game_identity(root)
                record = release.installed(root)
                if identity is None or not _eligible(record):
                    continue
                if not record["source"].get("url", "").startswith("discover:"):
                    ordinary.append(root)  # now following a Git branch
                    continue
                _attempt(data, identity)
                pending.append((root, identity, resolve(record["source"])))
            except (OSError, SourceError, TypeError):
                continue  # one unreadable game or damaged entry must not block its neighbours
    return pending


def _check_discover(pending: list[tuple[Path, str, Source]], broadcast, catalogue: _Catalogue) -> None:
    for group in _groups(pending):
        try:
            results = [(root, identity, catalogue.observation(source)) for root, identity, source in group]
        except (OSError, ValueError, SourceError):
            return
        try:
            changed = _save_discover(results)
        except OSError:
            logger.exception("Could not save Discover observations")
            continue
        if broadcast is not None:
            for identity in changed:
                try:
                    broadcast("updates", {"game": identity})
                except Exception:
                    logger.exception("Could not announce a Discover update")


def _save_discover(results: list[tuple[Path, str, dict]]) -> list[str]:
    # Reopen the latest cache. A game may have been removed, replaced or updated during the request.
    changed = []
    with _changing(strict_io=True) as data:
        for root, identity, seen in results:
            try:
                if not isinstance(data.get(identity), dict) or layout.game_identity(root) != identity:
                    continue
                if _observe(data, root, identity, seen):
                    changed.append(identity)
            except (OSError, TypeError):
                continue
    return changed


def _check(root: Path, broadcast, allow_local: bool, catalogue: _Catalogue | None = None) -> None:
    # The root can change between scheduling and this worker. Fetch only from the record checked here.
    identity = layout.game_identity(root)
    record = release.installed(root)
    if identity is None or not _eligible(record):
        return
    with _changing() as data:  # the floor counts from now, whatever the check's outcome
        entry = _attempt(data, identity)
        known = entry.get("seen") if isinstance(entry.get("seen"), dict) else None
    try:
        seen = _look(root, record, allow_local, known, catalogue)
    except Exception:  # an outage, a moved repository: nothing is kept but the attempt
        return
    observe(root, seen, broadcast=broadcast)
