"""What a build leaves in a game's ``build/`` folder: the game's own ROM, the older ROMs beside it and the ROM inside
the web export."""

from __future__ import annotations

import json
from collections.abc import Callable
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path

from . import shelf_reads
from .project import ROM_STEM, _file_info, file_sha256, has_web_export, json_object, web_dir

__all__ = ["build_artifacts", "newest_rom", "web_export_metadata"]

_MAX_WEB_CONFIG_BYTES = 64 * 1024
# Match the engine's manifest reader. Capture publication verifies the earlier reads by stamp.
_MAX_WEB_MANIFEST_BYTES = 128 * 1024 * 1024


def _web_rom_path(web: Path, rel) -> Path | None:
    if (
        isinstance(rel, str)
        and "\x00" not in rel
        and not rel.startswith("/")
        and ".." not in rel.split("/")
        and rel.lower().endswith((".gb", ".gbc"))
    ):
        path = web / rel
        try:
            if _file_info(path) is not None and path.resolve().is_relative_to(web.resolve()):
                return path
        except RuntimeError as error:  # a symlink loop on Python 3.11 and 3.12
            raise OSError("Could not resolve the web build's ROM.") from error
    return None


def web_rom(root: Path, *, required: bool = False) -> Path | None:
    """The ROM inside the web export, from its ``gbstudio.json`` (path-checked)."""
    web = web_dir(root)
    try:
        rel = json_object(web / "gbstudio.json", required=required).get("rom")
        path = _web_rom_path(web, rel)
        if path is not None:
            return path
    except OSError:
        if required:
            raise
    if required:
        raise OSError("The web build names no readable ROM inside it.")
    return None


def _web_record(read, name: str, limit: int) -> dict:
    try:
        text = read(name, limit)
        if text is None:
            return {}
        value = json.loads(text)
    except (ValueError, RecursionError) as error:
        raise OSError(f"Could not read {name}") from error
    if not isinstance(value, dict):
        raise OSError(f"Expected a JSON object in {name}")
    return value


@dataclass(frozen=True)
class _WebExportMetadata:
    relative_rom: str | None
    source_revision: str | None
    verify: Callable[[], None]


@contextmanager
def web_export_metadata(root: Path, *, previous: _WebExportMetadata | None = None):
    """The legacy ROM and metadata snapshot, verified again after computing build identity."""
    web = web_dir(root)
    if previous is not None:
        previous.verify()
        yield _web_rom_path(web, previous.relative_rom), previous
        previous.verify()
        return
    with shelf_reads.stable_records(web) as (read, verify):
        config = _web_record(read, "gbstudio.json", _MAX_WEB_CONFIG_BYTES)
        rom = _web_rom_path(web, config.get("rom"))
        record = _web_record(read, ".codex-web-build.json", _MAX_WEB_MANIFEST_BYTES) if rom else {}
        revision = record.get("sourceRevision")
        yield (
            rom,
            _WebExportMetadata(
                rom.relative_to(web).as_posix() if rom else None,
                revision if isinstance(revision, str) and 0 < len(revision) <= 1024 else None,
                verify,
            ),
        )


def _build_roms(root: Path) -> list[tuple[Path, float]]:
    """The ROMs directly in ``build/``, newest first."""
    try:
        files = list((Path(root) / "build").iterdir())
    except OSError:
        return []
    roms = []
    for path in files:
        if path.suffix.lower() not in (".gb", ".gbc"):
            continue
        try:
            info = _file_info(path)
        except OSError:
            continue
        if info is not None:
            roms.append((path, info.st_mtime))
    return sorted(roms, key=lambda item: item[1], reverse=True)


def _game_rom(root: Path) -> tuple[Path, float] | None:
    """The game's ROM and its file time: ``build/game.gbc`` or ``build/game.gb`` (the newer, when a colour mode
    change left both; ``canonical_rom`` names the one the next build writes). None when it has not been built."""
    own = {ROM_STEM.rsplit("/", 1)[1] + suffix for suffix in (".gb", ".gbc")}
    return next(((path, moment) for path, moment in _build_roms(root) if path.name in own), None)


def _legacy_rom(root: Path) -> tuple[Path, float] | None:
    """The newest ROM in ``build/`` of a game last built before every build wrote the game's ROM."""
    roms = _build_roms(root)
    return roms[0] if roms else None


def newest_rom(root: Path) -> tuple[Path, float] | None:
    """The game's own ROM, or the newest in ``build/`` of a game last built before every build wrote it."""
    return _game_rom(root) or _legacy_rom(root)


def _rom_info(path: Path | None) -> tuple[dict | None, float | None]:
    if path is None or (info := _file_info(path)) is None:
        return None, None
    try:
        sha256 = file_sha256(path)
    except (FileNotFoundError, NotADirectoryError):
        return None, None
    return {"path": str(path), "sha256": sha256, "size": info.st_size, "builtAt": int(info.st_mtime)}, info.st_mtime


def _recorded_rom(last: dict) -> tuple[dict | None, float | None]:
    recorded = last.get("rom")
    if last.get("ok") is True and isinstance(recorded, str) and "\x00" not in recorded:
        path = Path(recorded)
        if path.is_absolute():
            try:
                return _rom_info(path)
            except OSError:
                pass
    return None, None


def _native_rom_info(root: Path, find=_game_rom) -> tuple[dict | None, float | None]:
    found = find(root)
    try:
        return _rom_info(found[0]) if found else (None, None)
    except OSError:
        return None, None


def build_artifacts(root: Path, last: dict, *, require_web_rom: bool = False) -> tuple[dict, float | None]:
    """The game's ROM and the web export's. The ROM is the game's own (``_game_rom``); a game last built before
    every build wrote it falls back to the ROM its last recorded build made, its newest ROM in ``build/``, then the
    web export's."""
    exported = has_web_export(root)
    required = exported and require_web_rom
    try:
        web_rom_info, web_time = _rom_info(web_rom(root, required=required))
    except OSError:
        if required:
            raise
        web_rom_info, web_time = None, None
    if required and web_rom_info is None:
        raise OSError("The web build's ROM is unavailable.")
    rom, built = _native_rom_info(root)
    if rom is None:
        rom, built = _recorded_rom(last)
    if rom is None:
        rom, built = _native_rom_info(root, _legacy_rom)
    if rom is None:
        rom, built = web_rom_info, web_time
    web = {"sha256": web_rom_info["sha256"], "builtAt": web_rom_info["builtAt"]} if exported and web_rom_info else None
    return {"rom": rom, "webExport": exported, "web": web}, built
