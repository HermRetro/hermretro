"""Synchronous, cooperative shutdown for a caller that can wait and try again."""

from __future__ import annotations

import time
from contextlib import ExitStack

from .engine import EngineError
from .lane import Denied

PREVIEW_IDLE = 120
SHUTDOWN_BUDGET = 10


def _busy():
    return Denied("BUSY", "A game worker is active or could not confirm it was idle.")


def _workers(broker):
    """Under the admission lock. A selected project can still own its ordinary writer lease."""
    life = broker.lifecycle
    if (
        life.running
        or life.retiring
        or life.stopping.is_set()
        or broker.installer.install_busy()
        or broker.device_flash.busy()
        or broker.device_flash.session is not None
        or broker.holds.live_holds()
        or broker.controller.pruning
    ):
        raise _busy()
    now = time.monotonic()
    workers = []
    for lane in broker.lanes.by_owner.values():
        if lane.inflight or lane.child_leases or lane.recording_until > now:
            raise _busy()
        engine = lane.engine
        if engine is not None and engine.unconfirmed():
            raise _busy()
        if engine is not None and engine.alive():
            workers.append((lane, engine, lane.last_used))
        elif engine is not None and engine.still_running():
            # A dead launcher can leave its process group behind. No worker can vouch for those children.
            raise _busy()
    return workers


def _remaining(deadline, limit):
    left = deadline - time.monotonic()
    if left <= 0:
        raise _busy()
    return min(left, limit)


def shutdown_if_idle(broker):
    """Pin workers without waiting under the table lock. Never schedule retirement on refusal."""
    deadline = time.monotonic() + SHUTDOWN_BUDGET
    with ExitStack() as locks:
        with broker.lanes.lock:
            workers = _workers(broker)
            for lane, _, _ in workers:
                if not lane.start_lock.acquire(blocking=False):
                    raise _busy()
                locks.callback(lane.start_lock.release)

        def recheck():
            current = _workers(broker)
            if len(workers) != len(current) or any(
                a is not b or first is not second or used != last
                for (a, first, used), (b, second, last) in zip(workers, current, strict=True)
            ):
                raise _busy()
            _remaining(deadline, SHUTDOWN_BUDGET)

        check = []
        for lane, engine, used in workers:
            status = broker.controller.worker_status(engine, timeout=_remaining(deadline, 1))
            if (
                status.get("deviceOperationActive") is not False
                or status.get("deviceCaptureActive") is not False
                or type(status.get("webPreviewActive")) is not bool
                or type(status.get("emulatorActive")) is not bool
                or ((status["emulatorActive"] or status["webPreviewActive"]) and time.monotonic() - used < PREVIEW_IDLE)
            ):
                raise _busy()
            if status["emulatorActive"] or status["webPreviewActive"] or lane.preview_url:
                if lane.release and "studio-metadata" not in lane.release.capabilities:
                    raise _busy()
                check.append((lane, engine, status["emulatorActive"]))

        for lane, engine, native in check:
            with broker.lanes.lock:
                recheck()
            try:
                result = engine.call_tool(
                    "web_preview_close",
                    {},
                    timeout=_remaining(deadline, 5),
                    meta={"hermretro/idle-only": True, "hermretro/switch": True, "hermretro/idle-emulator": native},
                )
            except (EngineError, OSError) as error:
                raise _busy() from error
            receipt = (
                result.get("structuredContent") if isinstance(result, dict) and not result.get("isError") else None
            )
            if (
                not isinstance(receipt, dict)
                or receipt.get("success") is False
                or receipt.get("idleClosed") is not True
            ):
                raise _busy()
            with broker.lanes.lock:
                if lane.engine is engine:
                    lane.note_surface("web_preview_close", {})
                    lane.preview_url = None

        with broker.lanes.lock:
            recheck()
            broker.lifecycle.stop_retired()
        return {"ok": True, "idle": True}
