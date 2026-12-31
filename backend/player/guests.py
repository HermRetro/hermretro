"""ROMs the player server plays from its own memory (README, Guests): a guest's own token lets its frame name nothing
but itself."""

from __future__ import annotations

import secrets
import threading
from dataclasses import dataclass

from ..toolchain import player_runtime
from .. import game
from .assets import digest
from .frame import (
    ANNOTATION_MOUNT,
    SHELL_CONFIG,
    STALE_PLAYER,
    PlayerError,
    bundled_player,
    demo_web_dir,
    frame_document,
    shell_config,
    shell_rom_path,
)
from .http_response import MIME, PlayerHTTPResponse

# Bounds the memory held: a cartridge is ``game.cartridge.MAX_ROM_BYTES`` at most.
MAX_GUESTS = 4


@dataclass(frozen=True)
class Guest:
    rom: bytes
    sha256: str
    name: str  # ``game.gbc`` or ``game.gb``: what the bundled player's config names it
    title: str
    release: str | None = None

    @property
    def pin(self) -> str:
        """The path segment every request of this guest carries after its token."""
        return f"rom-{self.sha256}"

    @property
    def rom_path(self) -> str:
        return shell_rom_path(self.name)

    def config(self) -> bytes:
        return shell_config(self.name)

    def build(self) -> dict:
        web = bundled_player()
        return {
            "web": web,
            "romPath": self.rom_path,
            "romSha256": self.sha256,
            "runtimeSha256": player_runtime.WASM_SHA,
            "sourceRevision": "hermes-guest-" + self.sha256[:16],
            "title": self.title,
        }


class Guests:
    def __init__(self):
        self._lock = threading.Lock()
        self._by_token: dict[str, Guest] = {}

    def admit(self, rom: bytes, colour: bool, title: str, *, preview: bool = False) -> tuple[str, Guest]:
        if not rom or len(rom) > game.cartridge.MAX_ROM_BYTES:
            raise PlayerError("That is not a ROM the player can hold.")
        sha = digest(rom)
        token = secrets.token_hex(32)
        release = secrets.token_hex(16) if preview else None
        with self._lock:
            # Repeated previews share immutable bytes, never their access or cleanup handles.
            data = next((item.rom for item in self._by_token.values() if item.sha256 == sha), None)
            guest = Guest(data or bytes(rom), sha, "game.gbc" if colour else "game.gb", title, release)
            self._by_token[token] = guest
            while len(self._by_token) > MAX_GUESTS:
                del self._by_token[next(iter(self._by_token))]
        return token, guest

    def release_preview(self, handle: str) -> None:
        with self._lock:
            for token, guest in self._by_token.items():
                if guest.release and secrets.compare_digest(guest.release.encode(), handle.encode()):
                    del self._by_token[token]
                    return

    def find(self, token: str) -> Guest | None:
        with self._lock:
            held = list(self._by_token.items())
        found = None
        for known, guest in held:  # every token is compared, each in constant time
            if secrets.compare_digest(known.encode(), token.encode()):
                found = guest
        return found


class GuestRoutes(PlayerHTTPResponse):
    """GET and HEAD alone, and nothing of any game folder."""

    def _guest_get(self, player, guest: Guest, pin: str, rel: str) -> None:
        if pin != guest.pin:
            return self._text(409, STALE_PLAYER)
        if rel in ("", "index.html"):
            document = frame_document(guest.build(), None, player.annotation_path())
            return self._send(200, document, MIME[".html"])
        if rel.startswith(ANNOTATION_MOUNT + "/"):
            return self._annotation(player, rel[len(ANNOTATION_MOUNT) + 1 :], demo_web_dir)
        if rel.startswith("codex-"):
            return self._text(404, "Not available in hermretro.")
        if rel == SHELL_CONFIG:
            return self._asset(guest.config(), MIME[".json"])
        if rel == guest.rom_path:
            return self._verified_asset(guest.rom, MIME[".gbc"], guest.sha256)
        return self._web_file(demo_web_dir().resolve(), rel)
