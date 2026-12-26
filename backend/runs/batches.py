from __future__ import annotations

import fcntl
import json
import os
import re
import stat
import time

from collections import Counter
from collections.abc import Callable, Iterator
from contextlib import contextmanager, suppress
from pathlib import Path

from . import deletions, store, trials
from .store import StoreError

__all__ = [
    "BATCHES",
    "ENDED",
    "HELD",
    "MAX_BATCHES",
    "RESET_HELD",
    "RESULT",
    "RUN",
    "RUN_LOCK",
    "TRANSCRIPT",
    "VERSION",
    "active",
    "append_event",
    "clear_active",
    "create",
    "detail",
    "events",
    "event_log",
    "game_path",
    "held",
    "hold_session",
    "listing",
    "mistake",
    "note_kept",
    "open_game",
    "open_game_file",
    "rate",
    "read",
    "read_run",
    "record",
    "run_started",
    "set_active",
    "follow_session",
    "sub",
    "take_run_lock",
    "tool_counts",
    "unlinked",
    "update",
    "write_export",
    "write_prompt",
    "write_run",
]

BATCHES = "batch"
RUN_LOCK = "run.lock"
ACTIVE = "active.json"
HELD = "held-sessions.json"
RESET_HELD = "reset-sessions.json"
MAX_HELD = 200
BATCH = "batch.json"
RUN = "run.json"
RESULT = "result.json"
RATING = "rating.json"
EXPORT = "export.json"
KEPT = "kept.json"
EVENTS = "events.jsonl"
TRANSCRIPT = "transcript.json"
PROMPT = "prompt.txt"
GAME = "game"
VERSION = 1
MAX_BATCHES = 200
MAX_EVENT_BYTES = 2_000
RUN_FOLDER = re.compile(r"\d\d-[a-z0-9-]{1,60}")
ENDED = ("finished", "incomplete", "failed", "stopped", "not_run", "interrupted")
_FOLDER_FLAGS = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


def _unknown() -> StoreError:
    return StoreError("BATCH_UNKNOWN", "That benchmark batch is not here.")


def sub(parent: int, name: str, *, create: bool = False) -> int:
    try:
        if create:
            with suppress(FileExistsError):
                os.mkdir(name, 0o700, dir_fd=parent)
        fd = os.open(name, _FOLDER_FLAGS, dir_fd=parent)
    except FileNotFoundError as error:
        raise _unknown() from error
    except OSError as error:
        raise store.unavailable() from error
    if os.fstat(fd).st_uid != os.geteuid():
        os.close(fd)
        raise store.unavailable()
    return fd


@contextmanager
def _batch(batch: str, *, create: bool = False) -> Iterator[int]:
    """``batch`` is checked against the one form a batch id has before it names anything."""
    if not isinstance(batch, str) or not store.BATCH_ID.fullmatch(batch):
        raise _unknown()
    home = store.open_folder(create=create)
    if home is None:
        raise _unknown()
    try:
        if batch in deletions.hidden(home):  # deleted: its folder goes once its chats have
            raise _unknown()
        batches = sub(home, BATCHES, create=create)
        try:
            fd = sub(batches, batch, create=create)
        finally:
            os.close(batches)
    finally:
        os.close(home)
    try:
        yield fd
    finally:
        os.close(fd)


@contextmanager
def _run(batch: str, folder: str, *, create: bool = False) -> Iterator[int]:
    if not isinstance(folder, str) or not RUN_FOLDER.fullmatch(folder):
        raise _unknown()
    with _batch(batch) as parent:
        fd = sub(parent, folder, create=create)
    try:
        yield fd
    finally:
        os.close(fd)


def take_run_lock() -> int | None:
    home = store.open_folder(create=True)
    assert home is not None
    try:
        fd = os.open(RUN_LOCK, os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW, 0o600, dir_fd=home)
    except OSError as error:
        raise store.unavailable() from error
    finally:
        os.close(home)
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise store.unavailable()
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        os.close(fd)
        return None
    except BaseException:
        os.close(fd)
        raise
    return fd


def _valid_batch(body) -> dict:
    if not store.versioned(body, trials.VERSION) or not isinstance(body.get("runs"), list):
        raise store.unavailable()
    trials.validate(body)
    return body


def create(
    request: str, prompt: dict, models: list[dict], effort: str, turns: int, kind: str = "gbstudio", *, trial=False
) -> dict:
    """The caller holds the run lock."""
    planned = trials.plan(request, models, kind, trial)
    for run in planned["runs"]:
        run["state"] = "waiting"
    started = time.time()
    stamp = time.strftime("%Y-%m-%d_%H-%M-%S", time.localtime(started))
    with store.locked(change=True) as home:
        assert home is not None
        parent = sub(home, BATCHES, create=True)
        taken = deletions.taken(home)  # a deleted batch's id is never another's
        try:
            for number in range(1, 1000):
                identifier = stamp if number == 1 else f"{stamp}_{number}"
                if identifier in taken:
                    continue
                try:
                    os.mkdir(identifier, 0o700, dir_fd=parent)
                    break
                except FileExistsError:
                    continue
            else:
                raise store.unavailable()
            body = {
                "version": VERSION,
                "id": identifier,
                "request": request,
                "started": started,
                "ended": None,
                "state": "running",
                "stop": False,
                "prompt": prompt,
                "effort": effort,
                "turns": turns,
                **planned,
            }
            fd = sub(parent, identifier)
            try:
                store.write_json(fd, BATCH, body)
            finally:
                os.close(fd)
        finally:
            os.close(parent)
    return body


def _meta(fd: int) -> dict:
    body = store.read_json(fd, BATCH)
    if body is store.ABSENT:
        raise _unknown()
    return _valid_batch(body)


def record(batch: str) -> dict:
    with _batch(batch) as fd:
        return _meta(fd)


def read(batch: str) -> dict:
    """Each run's state is taken from its ``result.json`` when it has one: the result file is written first, so it
    wins."""
    return detail(batch, files=False)


def _open_run(parent: int, folder: str) -> int | None:
    try:
        return sub(parent, folder) if isinstance(folder, str) and RUN_FOLDER.fullmatch(folder) else None
    except StoreError:
        return None


def run_started(batch: str, folder: str):
    """A listed run may not have started yet. A damaged record still fails the read."""
    with _batch(batch) as fd:
        runs = _meta(fd)["runs"]
        if any(not isinstance(run, dict) or not isinstance(run.get("folder"), str) for run in runs):
            raise store.unavailable()
        if not any(run["folder"] == folder for run in runs):
            raise StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
        if (run_fd := _open_run(fd, folder)) is None:
            return None
        try:
            record = store.read_json(run_fd, RUN)
            return record.get("started") if isinstance(record, dict) else None
        finally:
            os.close(run_fd)


def detail(batch: str, *, files: bool = True) -> dict:
    """Each result is read once: the run's state and what is answered come from the same read."""
    with _batch(batch) as fd:
        body = _meta(fd)
        for run in body["runs"]:
            run_fd = _open_run(fd, run.get("folder"))
            try:
                if run_fd is None:
                    if files:
                        run["run"] = run["rating"] = run["kept"] = run["result"] = None
                    continue
                raw_result = store.read_json(run_fd, RESULT)
                result = None if raw_result is store.ABSENT else raw_result
                if isinstance(result, dict) and result.get("state") in ENDED:
                    run["state"] = result["state"]
                if files:
                    for key, filename in (("run", RUN), ("rating", RATING), ("kept", KEPT)):
                        val = store.read_json(run_fd, filename)
                        run[key] = None if val is store.ABSENT else val
                    run["result"] = result
            finally:
                if run_fd is not None:
                    os.close(run_fd)
    return body


def update(batch: str, change: Callable[[dict], None]) -> dict:
    with store.locked(change=True), _batch(batch) as fd:
        body = _meta(fd)
        change(body)
        store.write_json(fd, BATCH, body)
    return body


def listing(most: int | None = MAX_BATCHES) -> list[dict]:
    """A run's state here is the one the driver wrote as it ended (``detail`` reads the results)."""
    home = store.open_folder(create=False)
    if home is None:
        return []
    try:
        try:
            deleted = deletions.hidden(home)
            parent = sub(home, BATCHES)
        except StoreError:
            return []
    finally:
        os.close(home)
    try:
        listed = (name for name in os.listdir(parent) if store.BATCH_ID.fullmatch(name) and name not in deleted)
        names = sorted(listed, reverse=True)
        found = []
        for name in names[:most]:
            with suppress(StoreError, OSError):
                fd = sub(parent, name)
                try:
                    found.append(_meta(fd))
                finally:
                    os.close(fd)
    finally:
        os.close(parent)
    return found


def open_game(batch: str, folder: str) -> int | None:
    """The caller closes it."""
    try:
        with _run(batch, folder) as run:
            return sub(run, GAME)
    except StoreError:
        return None


def open_game_file(batch: str, folder: str, *path: str) -> int | None:
    """The caller closes it."""
    try:
        with _run(batch, folder) as run:
            fd = os.dup(run)
        try:
            for name in (GAME, *path[:-1]):
                below = sub(fd, name)
                os.close(fd)
                fd = below
            handle = os.open(path[-1], os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
        finally:
            os.close(fd)
    except (StoreError, OSError):
        return None
    info = os.fstat(handle)
    if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:  # a hard link is another folder's file under this name
        os.close(handle)
        return None
    return handle


def write_export(batch: str, data: dict) -> Path:
    with store.locked(change=True), _batch(batch) as fd:
        store.write_json(fd, EXPORT, data)
    return Path(os.path.realpath(store.folder())) / BATCHES / batch / EXPORT


def _note(batch: str, folder: str, name: str, data: dict | None) -> None:
    with store.locked(change=True), _batch(batch) as parent:
        if not any(run.get("folder") == folder for run in _meta(parent)["runs"]):
            raise _unknown()
        fd = sub(parent, folder)
        try:
            if data is None:
                with suppress(FileNotFoundError):
                    os.unlink(name, dir_fd=fd)
            else:
                store.write_json(fd, name, {"version": VERSION, **data, "at": time.time()})
        finally:
            os.close(fd)


def rate(batch: str, folder: str, stars: int | None) -> None:
    _note(batch, folder, RATING, None if stars is None else {"stars": stars})


def note_kept(batch: str, folder: str, game: str) -> None:
    _note(batch, folder, KEPT, {"game": game})


def write_run(batch: str, folder: str, name: str, data: dict) -> None:
    with _run(batch, folder, create=True) as fd:
        store.write_json(fd, name, data)


def read_run(batch: str, folder: str, name: str):
    try:
        with _run(batch, folder) as fd:
            body = store.read_json(fd, name)
    except StoreError:
        return None
    return None if body is store.ABSENT else body


def write_prompt(batch: str, folder: str, text: str) -> None:
    with _run(batch, folder, create=True) as fd:
        handle = os.open(PROMPT, os.O_WRONLY | os.O_CREAT | os.O_TRUNC | os.O_NOFOLLOW, 0o600, dir_fd=fd)
        with os.fdopen(handle, "w", encoding="utf-8") as writer:
            writer.write(text)


def append_event(batch: str, folder: str, event: dict) -> None:
    """One line of ``events.jsonl``, written whole in one append."""
    line = (json.dumps(event, ensure_ascii=False, separators=(",", ":")) + "\n").encode("utf-8")
    if len(line) > MAX_EVENT_BYTES:
        if "facts" in event:
            append_event(batch, folder, {k: v for k, v in event.items() if k != "facts"})
        return
    with _run(batch, folder) as fd:
        handle = os.open(EVENTS, os.O_WRONLY | os.O_CREAT | os.O_APPEND | os.O_NOFOLLOW, 0o600, dir_fd=fd)
        try:
            os.write(handle, line)
        finally:
            os.close(handle)


def events(batch: str, folder: str) -> list[dict]:
    return event_log(batch, folder)[0]


def event_log(batch: str, folder: str) -> tuple[list[dict], bool]:
    """Whole events and whether the reader missed part of the log."""
    try:
        with _run(batch, folder) as fd:
            handle = os.open(EVENTS, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
    except (StoreError, OSError):
        return [], False
    with os.fdopen(handle, "rb") as reader:
        info = os.fstat(reader.fileno())
        if not stat.S_ISREG(info.st_mode):
            return [], True
        raw = reader.read(store.MAX_FILE_BYTES)
    found = []
    lines = raw.decode("utf-8", "replace").splitlines()
    for line in lines:
        with suppress(ValueError, RecursionError):
            event = json.loads(line)
            if isinstance(event, dict):
                found.append(event)
    return found, len(found) != len(lines) or info.st_size > len(raw)


def mistake(event: dict) -> bool:
    return event.get("status") not in (None, "", "ok")


_TOOL_COUNTS_CACHE: dict[tuple[str, str], tuple[int, int, int, Counter, int]] = {}


def tool_counts(batch: str, folder: str) -> tuple[dict[str, int], int]:
    """Incremental line parser for ``events.jsonl``: only newly appended lines are decoded on polls."""
    try:
        with _run(batch, folder) as fd:
            handle = os.open(EVENTS, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
    except (StoreError, OSError):
        return {}, 0
    key = (batch, folder)
    with os.fdopen(handle, "rb") as reader:
        info = os.fstat(reader.fileno())
        if not stat.S_ISREG(info.st_mode):
            return {}, 0
        cached = _TOOL_COUNTS_CACHE.get(key)
        if cached is not None and cached[0] == info.st_dev and cached[1] == info.st_ino and cached[2] <= info.st_size:
            offset, tools, mistakes = cached[2], Counter(cached[3]), cached[4]
        else:
            offset, tools, mistakes = 0, Counter(), 0
        if offset >= store.MAX_FILE_BYTES or offset >= info.st_size:
            return dict(tools), mistakes
        reader.seek(offset)
        chunk = reader.read(store.MAX_FILE_BYTES - offset)
    if not chunk:
        return dict(tools), mistakes
    # Only advance the cached byte offset through the last complete newline so partial trailing writes re-read cleanly.
    last_nl = chunk.rfind(b"\n")
    complete = chunk[: last_nl + 1] if last_nl != -1 else b""
    tail = chunk[last_nl + 1 :] if last_nl != -1 else chunk
    for line in complete.decode("utf-8", "replace").splitlines():
        with suppress(ValueError):
            event = json.loads(line)
            if isinstance(event, dict):
                if isinstance(event.get("tool"), str):
                    tools[event["tool"]] += 1
                if mistake(event):
                    mistakes += 1
    new_offset = offset + len(complete)
    if len(_TOOL_COUNTS_CACHE) > 64:
        _TOOL_COUNTS_CACHE.clear()
    _TOOL_COUNTS_CACHE[key] = (info.st_dev, info.st_ino, new_offset, Counter(tools), mistakes)
    if tail:
        with suppress(ValueError):
            event = json.loads(tail.decode("utf-8", "replace"))
            if isinstance(event, dict):
                if isinstance(event.get("tool"), str):
                    tools[event["tool"]] += 1
                if mistake(event):
                    mistakes += 1
    return dict(tools), mistakes


def game_path(batch: str, folder: str) -> Path:
    """The engine makes the folder itself, under the run's existing one."""
    return Path(os.path.realpath(store.folder())) / BATCHES / batch / folder / GAME


def unlinked(batch: str, folder: str) -> bool:
    """A link at the batches' folder, the batch, the run or the game itself would make another folder (a library
    game, say) pass for the run's game."""
    path = Path(os.path.realpath(store.folder()))
    for name in (BATCHES, batch, folder, GAME):
        path = path / name
        try:
            info = path.lstat()
        except FileNotFoundError:
            return True  # nothing below a missing folder: the engine makes game/ itself
        except OSError:
            return False
        if not stat.S_ISDIR(info.st_mode):
            return False
    return True


def active() -> dict | None:
    home = store.open_folder(create=False)
    if home is None:
        return None
    try:
        body = store.read_json(home, ACTIVE)
    except StoreError:
        return None
    finally:
        os.close(home)
    if body is store.ABSENT or not store.versioned(body, VERSION) or not isinstance(body.get("sessions"), dict):
        return None
    return body


def follow_session(previous: str, current: str) -> bool:
    """Add a compaction alias under the run lock without ever reopening a finished batch."""
    with store.locked(change=True) as home:
        for name in (ACTIVE, HELD, RESET_HELD):
            body = store.read_json(home, name)
            sessions = body.get("sessions") if isinstance(body, dict) else None
            if not isinstance(sessions, dict) or previous not in sessions:
                continue
            sessions.setdefault(current, sessions[previous])
            if name == HELD:
                body["sessions"] = dict(list(sessions.items())[-MAX_HELD:])
            store.write_json(home, name, body)
            return True
    return False


def set_active(batch: str, session: str | None = None, folder: str | None = None) -> None:
    with store.locked(change=True) as home:
        assert home is not None
        body = store.read_json(home, ACTIVE)
        sessions = body.get("sessions") if isinstance(body, dict) and body.get("batch") == batch else None
        sessions = dict(sessions) if isinstance(sessions, dict) else {}
        if session and folder:
            sessions[session] = folder
        store.write_json(home, ACTIVE, {"version": VERSION, "batch": batch, "sessions": sessions})


def hold_session(batch: str, session: str, folder: str) -> None:
    with store.locked(change=True) as home:
        assert home is not None
        body = store.read_json(home, HELD)
        sessions = body.get("sessions") if isinstance(body, dict) and store.versioned(body, VERSION) else None
        sessions = dict(sessions) if isinstance(sessions, dict) else {}
        sessions.pop(session, None)
        sessions[session] = [batch, folder]
        kept = dict(list(sessions.items())[-MAX_HELD:])
        store.write_json(home, HELD, {"version": VERSION, "sessions": kept})


def held() -> dict:
    home = store.open_folder(create=False)
    if home is None:
        return {}
    try:
        found: dict = {}
        for name in (RESET_HELD, HELD):
            try:
                body = store.read_json(home, name)
            except StoreError:
                continue
            if body is not store.ABSENT and store.versioned(body, VERSION) and isinstance(body.get("sessions"), dict):
                found.update(body["sessions"])
        return found
    finally:
        os.close(home)


def clear_active() -> None:
    with store.locked(change=True) as home:
        assert home is not None
        with suppress(FileNotFoundError):
            os.unlink(ACTIVE, dir_fd=home)
