"""Short-lived ROMs selected in Build, separate from project files, library imports and device operations."""

from __future__ import annotations

import base64
import hashlib
import secrets
import tempfile
import threading
import time
from dataclasses import dataclass
from pathlib import Path

from .engine import EngineError
from .lane import Denied, Lane, canonical_hash

_EXPIRES = 10 * 60
_MAX_ATTACHMENTS = 8
_UNAVAILABLE = (
    "Use a ROM attached to this chat. If the attachment expired, ask the user to attach it in a new Build It chat."
)


@dataclass(frozen=True)
class Attachment:
    owner: tuple[str, str]
    prefix: str
    request: str
    expires: float
    data: bytes


class RomAttachments:
    """Only a page upload issues a handle. The engine sees one private copy for a single read."""

    def __init__(self, broker):
        self.broker = broker
        self._lock = threading.Lock()
        self._files: dict[str, Attachment] = {}

    def _prune(self):
        now = time.monotonic()
        for name, upload in list(self._files.items()):
            if upload.expires <= now:
                del self._files[name]

    def housekeeping(self):
        with self._lock:
            self._prune()

    def accept(self, request: dict) -> dict:
        from .. import game, library

        profile, stored = self.broker.owner_of(request)
        request_id = request.get("requestId")
        if not isinstance(request_id, str) or not 8 <= len(request_id) <= 80:
            raise Denied("BAD_PARAMS", "Choose a ROM again.")
        raw, suffix = request.get("data"), request.get("suffix")
        limit = game.cartridge.MAX_ROM_BYTES
        if suffix not in (".gb", ".gbc") or not isinstance(raw, str) or not 0 < len(raw) <= ((limit + 2) // 3) * 4:
            raise Denied("BAD_FILE", "Choose a .gb or .gbc file up to 8 MiB.")
        try:
            data = base64.b64decode(raw, validate=True)
        except ValueError as error:
            raise Denied("BAD_FILE", "Choose the ROM again.") from error
        if not 0 < len(data) <= limit:
            raise Denied("BAD_FILE", "Choose a .gb or .gbc file up to 8 MiB.")
        with self._lock:
            # Serialize the final reservation check with discards, including cancellation during transfer.
            access = library.engine_access(self.broker.games, profile, [stored])
            prefix = access.attachment_prefix
            if not prefix or prefix != request.get("prefix") or access.pending_id != stored:
                raise Denied("PROJECT_PATH", "This chat no longer accepts a ROM attachment.")
            handle = prefix + secrets.token_hex(16) + suffix
            self._prune()
            if len(self._files) >= _MAX_ATTACHMENTS:
                del self._files[next(iter(self._files))]
            self._files[handle] = Attachment((profile, stored), prefix, request_id, time.monotonic() + _EXPIRES, data)
        return {"ok": True, "romPath": handle, "sizeBytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}

    def discard(self, request: dict) -> dict:
        owner = self.broker.owner_of(request)
        prefix, request_id, handle = request.get("prefix"), request.get("requestId"), request.get("romPath")
        with self._lock:
            for name, upload in list(self._files.items()):
                if (
                    upload.owner == owner
                    and prefix == upload.prefix
                    and request_id in (None, upload.request)
                    and handle in (None, name)
                ):
                    del self._files[name]
        return {"ok": True}

    def inspect(self, lane: Lane, access, arguments: dict) -> dict:
        handle = arguments.get("romPath")
        if not access.attached_rom(handle):
            raise Denied("PROJECT_PATH", _UNAVAILABLE)
        with self._lock:
            self._prune()
            upload = self._files.get(handle)
            if not upload or upload.owner != (lane.owner[0], access.pending_id):
                raise Denied("ATTACHMENT_EXPIRED", _UNAVAILABLE)
            data = upload.data
        started = time.monotonic()
        # Do not select or repurpose the lane worker. Other tools must never inherit this workspace.
        with lane.start_lock, tempfile.TemporaryDirectory(prefix="hermretro-rom-") as folder:
            target = Path(folder).resolve() / ("rom" + Path(handle).suffix)
            with target.open("xb") as stream:
                stream.write(data)
            engine = self.broker.lanes.new_engine("chromatic-inspect", str(target.parent))
            try:
                live, _ = engine.list_tools()
                if canonical_hash(live) != self.broker.pinned_hash:
                    raise Denied("ENGINE_PIN_MISMATCH", "Live engine contracts differ from the pinned baseline.")
                result = engine.call_tool("rom_inspect", {"romPath": str(target)}, timeout=30)
            except EngineError as error:
                raise Denied("INSPECTION_FAILED", "The engine could not inspect the attached ROM.") from error
            finally:
                engine.close()
        # Never advertise the worker's temporary path for play, flash or file access.
        report = result.get("structuredContent") or {}
        if not result.get("isError"):
            if report.get("sha256") != hashlib.sha256(data).hexdigest() or report.get("sizeBytes") != len(data):
                raise Denied("ROM_CHANGED", "The engine inspected a different ROM. Attach the file again.")
            report["path"] = handle
        for item in result.get("content", []):
            if item.get("type") == "text":
                item["text"] = item["text"].replace(str(target), handle)
        lane.remember("rom_inspect", "read", result, time.monotonic() - started, arguments)
        return {
            "ok": True,
            "dispatched": True,
            "result": result,
            "lane": self.broker.lanes.lane_info(lane),
            "engine": access.engine,
            "nativeChat": access.native_chat,
        }
