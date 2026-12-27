"""Serve precisely the web export the active ModRetro worker verified, without changing the shelf's Play target."""

from __future__ import annotations

import json
import secrets
import threading
from pathlib import Path

from ..system.safe_io import read_nofollow
from .assets import digest
from .frame import STALE_PLAYER, PlayerError


def _read(path: Path, limit: int) -> bytes:
    try:
        if path.resolve(strict=True) != path:
            raise PlayerError(STALE_PLAYER)
        body, info = read_nofollow(path, max_bytes=limit)
        if info.st_nlink != 1:
            raise PlayerError(STALE_PLAYER)
        return body
    except (OSError, RuntimeError, ValueError) as error:
        raise PlayerError(STALE_PLAYER) from error


class PreviewExport:
    def __init__(self, identifier: str, root: Path, session: str, binding: dict):
        self.session = session
        self.identifier = identifier
        self.root = root
        self.pin = secrets.token_hex(32)
        self.web = Path(binding["outputRoot"])
        if str(root) != binding["projectRoot"] or root / "build" not in self.web.parents or ".." in self.web.parts:
            raise PlayerError(STALE_PLAYER)
        try:
            manifest = json.loads(_read(self.web / ".codex-web-build.json", 8 * 1024 * 1024))
            # The worker returns the digest of JSON.stringify(manifest.files) after building or verifying the cache.
            # Never take hashes from an unverified local manifest, even when it names the right ROM.
            files = manifest["files"]
            inventory = json.dumps(files, ensure_ascii=False, separators=(",", ":")).encode()
            self.inventory = digest(inventory)
            if self.inventory != binding["inventorySha256"]:
                raise PlayerError(STALE_PLAYER)
            self.hashes = {item["path"]: item["sha256"] for item in files}
            self.rom_path = manifest["romPath"]
            self.source_revision = manifest["sourceRevision"]
            if (
                manifest["indexPath"] != "index.html"
                or self.source_revision != binding["sourceRevision"]
                or self.hashes[self.rom_path] != binding["romSha256"]
                or self.hashes["js/binjgb.wasm"] != binding["runtimeSha256"]
            ):
                raise PlayerError(STALE_PLAYER)
        except (ValueError, TypeError, KeyError, RecursionError) as error:
            raise PlayerError(STALE_PLAYER) from error

    def read(self, rel: str) -> bytes:
        if rel not in self.hashes or Path(rel).is_absolute() or any(p.startswith(".") for p in rel.split("/")):
            raise PlayerError(STALE_PLAYER)
        body = _read(self.web / rel, 128 * 1024 * 1024)
        if digest(body) != self.hashes[rel]:
            raise PlayerError(STALE_PLAYER)
        return body

    def build(self) -> dict:
        try:
            html = self.read("index.html").decode()
            if json.loads(self.read("gbstudio.json"))["rom"] != self.rom_path:
                raise PlayerError(STALE_PLAYER)
        except (ValueError, TypeError, KeyError, RecursionError) as error:
            raise PlayerError(STALE_PLAYER) from error
        self.read(self.rom_path)
        self.read("js/binjgb.wasm")
        return {
            "web": self.web,
            "html": html,
            "rom": self.web / self.rom_path,
            "romPath": self.rom_path,
            "sourceRevision": self.source_revision,
            "romSha256": self.hashes[self.rom_path],
            "runtimeSha256": self.hashes["js/binjgb.wasm"],
        }


class PreviewExports:
    """Only the gateway can admit an export. Browser requests supply a pin, never an output directory."""

    def __init__(self):
        self.lock = threading.Lock()
        self.exports: dict[str, PreviewExport] = {}

    def admit(self, export: PreviewExport) -> str:
        with self.lock:
            self.exports[export.pin] = export
            if len(self.exports) > 16:
                del self.exports[next(iter(self.exports))]
        return f"preview-{export.pin}/index.html"

    def lookup(self, identifier: str, root: Path, pin: str) -> PreviewExport:
        with self.lock:
            export = self.exports.get(pin)
        if not export or export.identifier != identifier or export.root != root:
            raise PlayerError(STALE_PLAYER)
        return export
