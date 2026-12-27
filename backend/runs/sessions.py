from __future__ import annotations

import os
import threading
from dataclasses import dataclass
from pathlib import Path

from ..system.paths import benchmark_dir
from . import batches, kinds, store

__all__ = ["session_of"]


def in_benchmark(path) -> bool:
    """Decided by the folders' identity, not by spelling, so another case on a volume that ignores it, or a link into
    the folder, is still inside."""
    try:
        home = os.stat(benchmark_dir())
    except (OSError, ValueError):
        return False
    real = Path(os.path.realpath(path))
    for folder in (real, *real.parents):
        try:
            info = os.stat(folder)
        except (OSError, ValueError):
            continue
        if (info.st_dev, info.st_ino) == (home.st_dev, home.st_ino):
            return True
    return False


def registry_dir(game, default: Path) -> Path | None:
    """Use the library outside Benchmark, per-run records for games, and no registry elsewhere inside."""
    if not in_benchmark(game):
        return default
    real = Path(os.path.realpath(game))
    try:
        batches_dir = real.parents[2]
        run = (
            real.name == "game"
            and batches_dir.name == "batch"
            and os.path.samefile(batches_dir.parent, benchmark_dir())
        )
    except (IndexError, OSError, ValueError):
        return None
    records = real.parent / "records"
    # A link in its place would send the records somewhere else: then the game has none.
    return records if run and not records.is_symlink() else None


# The engine tools that reach a physical Chromatic, as the broker classes them (backend/broker/broker.py HARDWARE).
HARDWARE = frozenset({"device", "setup", "flash", "play", "device_capture"})


@dataclass(frozen=True)
class Session:
    batch: str
    folder: str

    @property
    def game(self) -> Path:
        return batches.game_path(self.batch, self.folder)

    def holds(self, target) -> bool:
        """The real folder: never what a link put in its place leads to."""
        return batches.unlinked(self.batch, self.folder) and _same(target, self.game)


_SESSION_CACHE_LOCK = threading.Lock()
_SESSION_CACHE_KEY: tuple | None = None
_SESSION_CACHE_VALUE: tuple[dict | None, dict] = (None, {})


def _file_stamp(folder: Path, name: str) -> tuple[int, int, int, int, int] | None:
    try:
        info = os.lstat(folder / name)
    except OSError:
        return None
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def _cached_active_and_held() -> tuple[dict | None, dict]:
    global _SESSION_CACHE_KEY, _SESSION_CACHE_VALUE
    folder = store.folder()
    try:
        dir_info = os.lstat(folder)
    except OSError:
        return None, {}
    key = (
        str(folder),
        dir_info.st_dev,
        dir_info.st_ino,
        _file_stamp(folder, batches.ACTIVE),
        _file_stamp(folder, batches.RESET_HELD),
        _file_stamp(folder, batches.HELD),
    )
    with _SESSION_CACHE_LOCK:
        if key == _SESSION_CACHE_KEY:
            return _SESSION_CACHE_VALUE
    value = (batches.active(), batches.held())
    with _SESSION_CACHE_LOCK:
        _SESSION_CACHE_KEY = key
        _SESSION_CACHE_VALUE = value
    return value


def session_of(ids) -> Session | None:
    wanted = [value for value in ids if isinstance(value, str) and value]
    if not wanted:
        return None
    active, kept = _cached_active_and_held()
    if active is not None and isinstance(active.get("batch"), str):
        for value in wanted:
            folder = active["sessions"].get(value)
            if isinstance(folder, str) and batches.RUN_FOLDER.fullmatch(folder):
                return Session(active["batch"], folder)
    # A chat whose prompt was never confirmed gone when its batch ended stays its run's chat (batches.hold_session).
    for value in wanted:
        place = kept.get(value)
        if (
            isinstance(place, list)
            and len(place) == 2
            and all(isinstance(part, str) for part in place)
            and store.BATCH_ID.fullmatch(place[0])
            and batches.RUN_FOLDER.fullmatch(place[1])
        ):
            return Session(place[0], place[1])
    return None


def _same(one, other) -> bool:
    """One that does not exist yet is compared by its parent and its name."""
    one, other = Path(os.path.realpath(one)), Path(os.path.realpath(other))
    try:
        return os.path.samefile(one, other)
    except (OSError, ValueError):
        pass
    try:
        return one.name == other.name and os.path.samefile(one.parent, other.parent)
    except (OSError, ValueError):
        return False


def selection_refusal(ids, target: str | None) -> tuple[str, str] | None:
    """``target`` resolved as the engine resolves it. A benchmark chat works on its run's game only, and no other
    chat opens a benchmark's."""
    session = session_of(ids)
    if session is not None:
        if target and session.holds(target):
            return None
        return (
            "BENCHMARK_GAME_ONLY",
            f"This chat makes one game, in {session.game}: it opens and creates no other project. Nothing was changed.",
        )
    if target and in_benchmark(target):
        return (
            "BENCHMARK_GAME",
            f"{target} belongs to a benchmark run and is not opened from a chat. Nothing was changed.",
        )
    return None


def project_refusal(ids, project: str | None) -> tuple[str | None, tuple[str, str] | None]:
    """``(the project a benchmark chat acts on, a refusal)``: any other chat is refused a folder inside the
    benchmark's."""
    session = session_of(ids)
    if session is None:
        if project and in_benchmark(project):
            return None, (
                "BENCHMARK_GAME",
                f"{project} belongs to a benchmark run and is not worked on from a chat. Nothing was changed.",
            )
        return None, None
    if not session.holds(project or session.game):
        return None, (
            "BENCHMARK_GAME_ONLY",
            f"This chat works on one game, in {session.game}. Leave out project. Nothing was changed.",
        )
    return (str(session.game) if session.game.is_dir() else None), None


EMULATOR_ONLY = (
    "BENCHMARK_EMULATOR_ONLY",
    "This chat's game is tested in the emulator only: no Chromatic and no publishing. Nothing was changed.",
)


def hardware_refusal(ids, tool: str) -> tuple[str, str] | None:
    if tool in HARDWARE and session_of(ids) is not None:
        return EMULATOR_ONLY
    return None


def made_in(ids, *, creating: str | None = None) -> str | None:
    """The kind a run's chat makes its game in, as its batch recorded it; None for any other chat, or once its batch
    is gone."""
    return workflow(ids, creating=creating)[0]


def workflow(ids, *, creating: str | None = None) -> tuple[str | None, bool, int | None]:
    """Return the engine, component access and finite run limit from the same batch snapshot."""
    session = session_of(ids)
    if session:
        try:
            batch = batches.record(session.batch)
            return (*kinds.workflow(batch, session.folder, creating=creating), batch.get("turns"))
        except ValueError:
            pass
    return None, False, None


def destination(ids) -> str | None:
    session = session_of(ids)
    return str(session.game) if session is not None else None
