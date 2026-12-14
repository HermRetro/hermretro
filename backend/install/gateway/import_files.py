"""A short-lived, bounded transfer of browser-selected files. No client filesystem paths are opened."""

from __future__ import annotations

import base64
import threading
import time
from dataclasses import dataclass, field

from ...catalog import install_archive, install_check
from .install_steps import InstallError, guard


@dataclass
class Transfer:
    files: dict[str, bytearray] = field(default_factory=dict)
    size: int = 0
    sequence: int = 0
    expires: float = 0

    def append(self, chunks):
        if not isinstance(chunks, list) or not 1 <= len(chunks) <= 128:
            raise InstallError("BAD_FILE", "Choose the game files again.")
        remaining = 512 * 1024
        for item in chunks:
            if not isinstance(item, dict) or not isinstance(item.get("path"), str):
                raise InstallError("BAD_FILE", "Choose the game files again.")
            name = item["path"]
            guard(lambda name=name: install_archive.parts(name))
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
            self.files.setdefault(name, bytearray()).extend(decoded)
            if self.size > install_archive.MAX_ARCHIVE or len(self.files) > install_check.MAX_FILES:
                raise InstallError("TOO_LARGE", "Choose a smaller game.")
        self.sequence += 1
        self.expires = time.monotonic() + 120


_lock = threading.Lock()
_transfers: dict[str, Transfer] = {}


def receive(request, params):
    with _lock:
        for key in list(_transfers):
            if _transfers[key].expires < time.monotonic():
                del _transfers[key]
        transfer = _transfers.pop(request, None)
        if params["action"] == "discard":
            return None
        if transfer is None:
            if len(_transfers) >= 2:
                raise InstallError("BUSY", "Another import is in progress. Try again shortly.")
            transfer = Transfer()
        if transfer.sequence != params.get("sequence"):
            raise InstallError("BAD_FILE", "The transfer expired. Choose the game again.")
        if params["action"] == "files":
            if not transfer.files:
                raise InstallError("BAD_FILE", "Choose a game file or folder.")
            return transfer.files
        transfer.append(params.get("chunks"))
        _transfers[request] = transfer
        return None
