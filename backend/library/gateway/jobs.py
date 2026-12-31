"""Hermes answers a plugin RPC once (``gateway/session_plugin_rpc.py``), so the RPC answers at once with the job, and the
page follows it through ``plugin.hermretro.job`` events and the ``game_jobs`` RPC. The page chooses each job's id
(``requestId``) and keeps it before it asks, so a lost answer, a reload or a reconnect finds the same job.
"""

from __future__ import annotations

import contextvars
import logging
import threading
import time

from ...system.errors import CodedError

__all__ = ["cancel", "cancel_share", "status"]

MAX_ENDED = 100
ENDED = ("needsChoice", "succeeded", "failed")

logger = logging.getLogger(__name__)
_lock = threading.Lock()
_jobs: dict[str, Job] = {}


class JobError(CodedError):
    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message}


class InstallError(CodedError):
    """Nothing was changed, unless ``details`` says where something was kept."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(code, message)
        self.details = details

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message, **self.details}


class Job:
    def __init__(self, request_id: str, intent: dict, title: str | None, broadcast):
        self.id, self.intent, self.title, self._broadcast = request_id, intent, title, broadcast
        self.state, self.current = "running", "starting"
        self.result = self.error = self.choices = self.expect = None
        self.started = time.time()
        self.cancelled = self.committed = False
        self.percent = None
        self._progress_at = 0.0

    def checkpoint(self):
        with _lock:
            if self.cancelled:
                raise JobError("CANCELLED", "Sharing cancelled.")

    def packing(self, done: int, total: int):
        # Progress events also cross the gateway. Publish at most four per second.
        percent = min(100, 100 * done // max(1, total))
        now = time.monotonic()
        with _lock:
            if self.cancelled:
                raise JobError("CANCELLED", "Sharing cancelled.")
            if self.percent is not None and (self.percent == percent or now - self._progress_at < 0.25):
                return
            self.current, self.percent, self._progress_at = "packing", percent, now
        self._announce()

    def commit(self, name):
        with _lock:
            if self.cancelled:
                raise JobError(
                    "CANCELLED",
                    "Sharing cancelled." if self.intent["kind"] in ("publish", "export") else "Download cancelled.",
                )
            self.committed = True
            self.current = name
        self._announce()

    def download_step(self, name):
        if name == "installing":
            return self.commit(name)
        with _lock:
            if self.cancelled:
                raise JobError("CANCELLED", "Download cancelled.")
        self.step(name)

    def step(self, name: str) -> None:
        with _lock:
            self.current = name
        self._announce()

    def record(self) -> dict:
        with _lock:
            record = {
                "id": self.id,
                "kind": self.intent["kind"],
                "game": self.intent["game"],
                "title": self.title,
                "state": self.state,
                "step": self.current,
            }
            if self.current == "packing" and self.percent is not None:
                record["percent"] = self.percent
            for key in ("result", "error", "choices", "expect"):
                if getattr(self, key) is not None:
                    record[key] = getattr(self, key)
            return record

    def _end(self, state: str, **fields) -> None:
        with _lock:
            self.state, self.current = state, None
            for key, value in fields.items():
                setattr(self, key, value)
            _forget_ended()
        self._announce()

    def _announce(self) -> None:
        if self._broadcast is not None:
            try:
                self._broadcast("job", self.record())
            except Exception:  # an event only prompts the page to read again
                logger.debug("hermretro: a job event was not sent", exc_info=True)

    def _run(self, run) -> None:
        try:
            result = run(self)
        except Exception as error:  # every failure ends the job; none reaches the thread
            self._end("failed", error=failure(error))
            return
        if isinstance(result, dict) and result.get("needsChoice"):
            self._end("needsChoice", choices=result.get("choices"), expect=result.get("expect"))
        else:
            self._end("succeeded", result=result)


def failure(error: Exception) -> dict:
    if callable(getattr(error, "to_dict", None)):
        return error.to_dict()
    if isinstance(error, OSError):
        return {"ok": False, "code": "IO_ERROR", "error": error.strerror or str(error)}
    logger.exception("hermretro: a game job failed", exc_info=error)
    return {"ok": False, "code": "INTERNAL", "error": f"{type(error).__name__}: {error}"}


def start(request_id: str, intent: dict, run, *, title: str | None = None, check=None, broadcast=None) -> dict:
    """``check()`` runs before a new job is admitted (it raises to refuse); a request already known skips it."""
    with _lock:
        known = _jobs.get(request_id)
        if known is not None:
            if known.intent != intent:
                raise JobError("REQUEST_REUSED", "This request id belongs to another change. Nothing was started.")
        else:
            if intent["kind"] in ("publish", "export") and any(
                task.state == "running"
                and task.intent["kind"] in ("publish", "export")
                and task.intent["game"] == intent["game"]
                for task in _jobs.values()
            ):
                raise JobError("GAME_BUSY", "This game is already being shared.")
            if check is not None:
                check()
            known = _jobs[request_id] = Job(request_id, intent, title, broadcast)
            context = contextvars.copy_context()
            thread = threading.Thread(target=context.run, args=(known._run, run), name="hermretro-job", daemon=True)
            thread.start()
    return known.record()


def status(ids=None) -> list[dict]:
    with _lock:
        listed = [job for job in _jobs.values() if ids is None or job.id in ids]
    return [job.record() for job in sorted(listed, key=lambda job: job.started, reverse=True)]


def for_games() -> dict:
    """``{game: record}``: for each game a job is about (``intent.game``: a library id, or an install's game id), its
    running job, else its newest."""
    chosen: dict[str, dict] = {}
    for record in reversed(status()):  # oldest first, so a newer job takes the place of an older one
        held = chosen.get(record["game"])
        if held is None or held["state"] != "running" or record["state"] == "running":
            chosen[record["game"]] = record
    return chosen


def _forget_ended() -> None:
    """Keep the newest ``MAX_ENDED`` ended jobs (under ``_lock``)."""
    ended = sorted((job for job in _jobs.values() if job.state in ENDED), key=lambda job: job.started)
    for job in ended[: max(0, len(ended) - MAX_ENDED)]:
        del _jobs[job.id]


def cancel_share(request_id, game):
    return cancel(request_id, game, ("publish", "export"))


def cancel(request_id, game, kinds):
    with _lock:
        job = _jobs.get(request_id)
        if (
            not job
            or job.intent["game"] != game
            or job.intent["kind"] not in kinds
            or job.state != "running"
            or job.committed
        ):
            raise JobError("TOO_LATE", "This operation can no longer be cancelled.")
        job.cancelled = True
    return {"ok": True}
