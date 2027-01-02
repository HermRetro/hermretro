"""Bind portable output bytes to a verified player, independently of the authoring worker."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
from pathlib import Path
import re

from ..system import engine_api, extensions, safe_io

__all__ = ["artifact", "outputs", "playback", "player_pin", "Playback"]


def _read(root: Path, name: str) -> bytes:
    if not isinstance(name, str) or not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}", name):
        raise ValueError("Invalid output name")
    folder = root / "data"
    if folder.resolve(strict=True) != folder:
        raise ValueError("Invalid data folder")
    data, info = safe_io.read_nofollow(folder / name, max_bytes=32 << 20)
    if info.st_nlink != 1:
        raise ValueError("Invalid output file")
    return data


def artifact(root: Path, release: engine_api.Manifest, name: str) -> dict:
    data = _read(root, name)
    return release.artifact(f"data/{name}", hashlib.sha256(data).hexdigest(), len(data))


def outputs(root: Path, release: engine_api.Manifest, result: dict) -> list[dict]:
    names = result.get("outputs", [result.get("output")])
    if not isinstance(names, list) or not 1 <= len(names) <= len(release.targets):
        raise ValueError("Unexpected number of build outputs")
    records = [artifact(root, release, name) for name in names]
    if len({Path(r["path"]).suffix for r in records}) != len(records):
        raise ValueError("Duplicate build target")
    return records


@dataclass(frozen=True)
class Playback:
    player: extensions.Player
    data: bytes
    sha: str

    @property
    def identity(self):
        return hashlib.sha256((self.sha + self.player.identity.sha256).encode()).hexdigest()


def player_pin(build: dict | None) -> dict | None:
    items = build.get("artifacts") if isinstance(build, dict) else None
    if isinstance(items, list) and items and isinstance(items[0], dict) and isinstance(items[0].get("player"), dict):
        return items[0]["player"]
    return None


def playback(root: Path, build: dict | None) -> Playback | None:
    """Look up the first (primary) artifact by its trusted build receipt, never by a game URL."""
    if not isinstance(build, dict) or build.get("ok") is not True:
        return None
    artifacts = build.get("artifacts")
    if not isinstance(artifacts, list) or not artifacts:
        return None
    record = artifacts[0]
    if not isinstance(record, dict) or "player" not in record:
        return None
    try:
        pin = engine_api.PlayerPin(**record["player"])
        player = extensions.installed().player(pin)
        name = Path(record["path"]).name
        target = engine_api.Target(record["platform"], record["type"], Path(name).suffix)
        if record["path"] != f"data/{name}" or not player.accepts(target):
            return None
        data = _read(root, name)
        sha = hashlib.sha256(data).hexdigest()
        if sha == record["sha256"] and len(data) == record["sizeBytes"] and data:
            return Playback(player, data, sha)
    except (OSError, KeyError, ValueError, TypeError):
        pass
    return None
