"""A short-lived, bounded transfer of browser-selected files. No client filesystem paths are opened."""

from __future__ import annotations

import base64
import threading
import time
from dataclasses import dataclass, field
from pathlib import Path

from ...broker import attach_rom, discard_rom
from ...game import cartridge
from ...hermes import host
from ...library import engine_access
from .. import install_archive, install_check
from .install_steps import InstallError, guard


@dataclass
class Transfer:
    files: dict[str, bytearray] = field(default_factory=dict)
    size: int = 0
    sequence: int = 0
    expires: float = 0

    def append(self, chunks, *, rom=False):
        if not isinstance(chunks, list) or not 1 <= len(chunks) <= 128:
            raise InstallError("BAD_FILE", "Choose the game files again.")
        remaining = (256 if rom else 512) * 1024
        for item in chunks:
            if not isinstance(item, dict) or not isinstance(item.get("path"), str):
                raise InstallError("BAD_FILE", "Choose the game files again.")
            name = item["path"]
            guard(lambda name=name: install_archive.parts(name))
            if rom and (
                "/" in name
                or Path(name).suffix.lower() not in (".gb", ".gbc")
                or (self.files and name not in self.files)
            ):
                raise InstallError("BAD_FILE", "Choose one .gb or .gbc file.")
            data = item.get("data")
            if not isinstance(data, str) or len(data) > remaining:
                raise InstallError("BAD_FILE", "The file transfer was too large.")
            remaining -= len(data)
            if item.get("offset") != len(self.files.get(name, b"")) or (name in self.files and not item.get("offset")):
                raise InstallError("BAD_FILE", "The files changed during import. Choose them again.")
            try:
                decoded = base64.b64decode(data, validate=True)
            except ValueError as error:
                raise InstallError("BAD_FILE", "Choose the game files again.") from error
            self.size += len(decoded)
            if rom and (not decoded or self.size > cartridge.MAX_ROM_BYTES):
                raise InstallError("BAD_FILE", "Choose a .gb or .gbc file up to 8 MiB.")
            self.files.setdefault(name, bytearray()).extend(decoded)
            if self.size > install_archive.MAX_ARCHIVE or len(self.files) > install_check.MAX_FILES:
                raise InstallError("TOO_LARGE", "Choose a smaller game.")
        self.sequence += 1
        self.expires = time.monotonic() + 120


_lock = threading.Lock()
_transfers: dict[str, Transfer] = {}


def receive(request, params, *, rom=False):
    with _lock:
        for key in list(_transfers):
            if _transfers[key].expires < time.monotonic():
                del _transfers[key]
        transfer = _transfers.pop(request, None)
        if params["action"] in ("discard", "romDiscard"):
            return None
        if transfer is None:
            if len(_transfers) >= 2:
                raise InstallError("BUSY", "Another import is in progress. Try again shortly.")
            transfer = Transfer()
        if transfer.sequence != params.get("sequence"):
            raise InstallError("BAD_FILE", "The transfer expired. Choose the game again.")
        if params["action"] in ("files", "romAttach"):
            if not transfer.files:
                raise InstallError("BAD_FILE", "Choose a game file or folder.")
            return transfer.files
        transfer.append(params.get("chunks"), rom=rom)
        _transfers[request] = transfer
        return None


def receive_rom(request: str, params: dict) -> dict:
    """An attachment belongs to the reservation in which its first chunk arrived, even across a retry."""
    stored = params.get("storedId")
    if not isinstance(stored, str) or not 0 < len(stored) <= 256:
        raise InstallError("BAD_PARAMS", "Choose a Build chat.")
    profile = host.profile_identity()
    access = engine_access(host.registry(), profile, [stored])
    prefix = access.attachment_prefix
    if not prefix or access.pending_id != stored:
        raise InstallError("PROJECT_PATH", "Attach a ROM in a new ModRetro Build chat.")
    files = receive(prefix + request, params, rom=True)
    if params["action"] == "romDiscard":
        discard_rom(profile, stored, prefix, request=request, handle=params.get("romPath"))
    if files is None:
        return {"ok": True}
    name, data = next(iter(files.items()))
    try:
        with host.ensure_broker() as client:
            answer = attach_rom(client, profile, stored, prefix, request, Path(name).suffix.lower(), data)
    except (host.BrokerUnavailable, OSError, ValueError) as error:
        raise InstallError("BROKER", "Could not attach this ROM. Choose the file again.") from error
    if not answer.get("ok"):
        denied = answer.get("denied") or {}
        raise InstallError(denied.get("code") or "BROKER", denied.get("message") or "Could not attach this ROM.")
    return answer
