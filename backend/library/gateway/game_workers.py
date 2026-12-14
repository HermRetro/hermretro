"""A hold always reaches a broker: one is started when none runs (``host.ensure_broker``), so a conversation that starts
one meanwhile finds the game held. Releasing needs none: with no broker running there is no hold to release.
"""

from __future__ import annotations

from contextlib import contextmanager
from pathlib import Path

from ... import catalog
from ...broker import game_hold, test_build
from ...catalog import SwapError, layout, project
from ...hermes import host
from ...system import paths

__all__ = ["BrokerWorkers", "WorkersBusy", "hold", "reserve"]


class WorkersBusy(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message


class BrokerWorkers:
    def __init__(self, *, close_idle=False):
        self.close_idle = close_idle

    def hold(self, root: Path) -> None:
        self._request(root, hold=True)

    def test_build(self, root: Path, approval: dict | None = None) -> dict:
        try:
            client = host.ensure_broker()
        except (host.BrokerUnavailable, OSError) as error:
            raise WorkersBusy("BROKER", f"The hermretro broker could not build the game: {error}")
        try:
            with client:
                answer = test_build(
                    client,
                    str(Path(root)),
                    **({"approval": approval} if approval is not None else {}),
                )
        except (host.BrokerUnavailable, ValueError) as error:
            raise WorkersBusy("BROKER", f"The hermretro broker could not build the game: {error}")
        if answer.get("ok") is not True:
            denied = answer.get("denied") if isinstance(answer.get("denied"), dict) else {}
            raise WorkersBusy(
                denied.get("code") or "BROKER", denied.get("message") or answer.get("error") or "No answer."
            )
        return {key: answer.get(key) for key in ("built", "sha256", "matches", "commit", "error")}

    def release(self, root: Path) -> None:
        self._request(root, hold=False)

    def _request(self, root: Path, *, hold: bool) -> None:
        try:
            client = host.ensure_broker() if hold else host.try_connect(paths.runtime_dir())[0]
        except (host.BrokerUnavailable, OSError) as error:
            raise WorkersBusy("BROKER", f"The hermretro broker could not be asked whether the game is open: {error}")
        if client is None:
            return
        try:
            with client:
                answer = game_hold(
                    client, str(Path(root)), hold=hold, **({"close_idle": True} if hold and self.close_idle else {})
                )
        except (host.BrokerUnavailable, ValueError) as error:
            raise WorkersBusy("BROKER", f"The hermretro broker could not be asked whether the game is open: {error}")
        if answer.get("ok") is not True:
            denied = answer.get("denied") if isinstance(answer.get("denied"), dict) else {}
            raise WorkersBusy(
                denied.get("code") or "BROKER", denied.get("message") or answer.get("error") or "No answer."
            )


@contextmanager
def reserve(root: Path, workers):
    """A game away between another change's two renames is ``GAME_BUSY`` before any lock or hold is taken."""
    root = Path(root)
    identity = layout.game_identity(root)
    if identity is None and not root.is_dir():
        raise SwapError("GAME_BUSY", "Another install, update or publish of this game is running.")
    with (
        catalog.install_locks.id_lock(root.parent, identity or "unknown", wait=0),
        catalog.install_locks.root_lock(project.game_id(root)),
        hold(root, workers),
    ):
        yield


@contextmanager
def hold(root: Path, workers):
    """Released even when the change fails."""
    try:
        workers.hold(root)
    except Exception as error:
        raise SwapError(getattr(error, "code", "GAME_BUSY"), getattr(error, "message", str(error))) from error
    try:
        yield
    finally:
        try:
            workers.release(root)
        except Exception:  # a broker that cannot be reached lets the hold end on its own
            pass
