"""Discover update choices and the battery save belonging to a rollback slot."""

from __future__ import annotations

from pathlib import Path

from ...game import game_id, play, saves
from .. import SwapError


def _snapshot(registry, root, *, backup=False):
    try:
        return saves.snapshot(registry.directory, game_id(root), backup=backup)
    except OSError as error:
        raise SwapError("SAVE_UNAVAILABLE", "The battery save could not be read or backed up.") from error


def _layout(rom: bytes):
    return (rom[0x147], rom[0x149]) if len(rom) > 0x149 else None


def review(registry, root: Path, folder: Path, card: dict) -> dict:
    """Even identical cartridge and RAM type codes cannot establish game-specific compatibility."""
    revision = _snapshot(registry, root)
    old = play.verified(root)
    before = _layout(old["bytes"]) if old else None
    after = _layout(play.read_rom(folder, card["rom"]) or b"")
    result = {"saveRevision": revision}
    if before is None or before != after:
        result["saveWarning"] = "layout"
    elif revision:
        result["saveWarning"] = "compatibility"
    return result


def rollback(registry, root: Path, kept: dict) -> dict:
    if "batterySave" not in kept:
        return {}
    previous = kept["batterySave"]
    revision = _snapshot(registry, root)
    result = {"saveRevision": revision, "previousSave": previous}
    if previous != revision:
        result["saveWarning"] = "restore" if previous else "clear"
    return result


def prepare(registry, root: Path, target: dict, *, remix=False):
    """Under capture_changes, before moving anything. A remix takes the live save with it. Return the
    save change to apply after the folder rename, while player writes are still excluded."""
    if "saveRevision" not in target:
        return None
    revision = _snapshot(registry, root, backup=True)
    if revision != target["saveRevision"]:
        raise SwapError("CHANGED", "The battery save changed. Review the game again.")
    previous = target.get("previousSave", revision)
    if (previous == revision and not remix) or (remix and previous == ""):
        return None
    identifier = game_id(root)
    try:
        data = saves.read_backup(registry.directory, identifier, previous)
    except OSError as error:
        raise SwapError("SAVE_UNAVAILABLE", "The previous battery save is missing or damaged.") from error
    return lambda: saves.restore_snapshot(registry.directory, identifier, data)
