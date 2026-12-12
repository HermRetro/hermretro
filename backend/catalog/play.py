"""A game installed from a link always plays its ROM in the shell, never a web export, with its source or without: GB
Studio's custom HTML header setting lets a project put its author's script in its ``index.html``, so a copy built here
from imported source could still run that author's JavaScript in the player. A game written in C has no web export at
all: it plays its ROM in the shell too.

Every ROM the shell plays is read once (``verified``: a regular file in the game's folder, reached through no link, at
most a cartridge's size) and those very bytes are hashed and served.
"""

from __future__ import annotations

from collections import OrderedDict
import hashlib
import os
import stat
import threading
from pathlib import Path

from . import freshness, layout, release
from .cartridge import MAX_ROM_BYTES
from .project import ROM_STEM, timestamp, written_in_c

KEPT_ROM_FILE = "kept-rom.json"
# An installed game with its source is shown again after a build: it has no web copy to make.
ROM_BUILD = "Run chromatic_rom_build for this project, then call chromatic_present_game again."
GAME_ROMS = (ROM_STEM + ".gbc", ROM_STEM + ".gb")


def is_installed(root: Path) -> bool:
    """Whether the game's files came from a link: installed from one (``release.installed``), with its source or
    without, or the edited copy an update or a go back kept of one (``release.imported``). Either way it plays in the
    shell and never gets a browser copy."""
    return release.installed(root) is not None or release.imported(root) is not None


def rom_only_record(root: Path) -> dict | None:
    """For a game without its source (installed so, or kept from one), its checked ROM: ``{path, sha256, source,
    commit}`` (``path`` relative to the game). None for any other game."""
    record = release.installed(root)
    if record is not None:
        rom = record.get("rom") if record["mode"] == "game" else None
        found = {**rom, "source": record["source"].get("canonical"), "commit": record.get("commit")} if rom else None
    else:
        found = layout.play_record(root, KEPT_ROM_FILE)
    if found is None:
        return None
    if not isinstance(found, dict) or found.get("path") not in GAME_ROMS or not isinstance(found.get("sha256"), str):
        raise OSError("Invalid checked ROM record")
    return found


def plays_in_shell(root: Path) -> bool:
    """Whether the player plays this game's ROM in the shell: a game installed from a link, or kept from one, and a
    game written in C."""
    return is_installed(root) or rom_only_record(root) is not None or written_in_c(root)


def keep_rom(root: Path, record: dict) -> None:
    """Keep ``rom_only_record`` for the edited copy of a game installed without its source, now a game of its own."""
    layout.write_state(root, KEPT_ROM_FILE, record)


def _safe_rom_path(root: Path, relative: str) -> Path | None:
    if relative not in GAME_ROMS:
        return None
    base = Path(os.path.realpath(root))
    path = base / relative
    return path if os.path.realpath(path) == str(path) else None


def read_rom(root: Path, relative: str) -> bytes | None:
    """The bytes of the game's ROM ``relative`` (``build/game.gb[c]``), read once: a regular file inside the game's own
    folder, reached through no link, at most ``MAX_ROM_BYTES``. None otherwise."""
    path = _safe_rom_path(root, relative)
    if path is None:
        return None
    try:
        handle = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0))
    except OSError:
        return None
    try:
        info = os.fstat(handle)
        if not stat.S_ISREG(info.st_mode) or info.st_size > MAX_ROM_BYTES:
            return None
        with os.fdopen(handle, "rb", closefd=False) as stream:
            data = stream.read(MAX_ROM_BYTES + 1)
        return data if len(data) <= MAX_ROM_BYTES else None
    finally:
        os.close(handle)


_ROM_META_LOCK = threading.Lock()
_ROM_META_CACHE: OrderedDict[tuple[str, int, int, int, int, int], tuple[str, int]] = OrderedDict()
_ROM_META_MAX = 512


def _rom_meta(root: Path, relative: str) -> tuple[str, int, float] | None:
    """Stamp-cached ``(sha256, size, mtime)`` for a verified regular ROM without loading bytes on cache hit."""
    path = _safe_rom_path(root, relative)
    if path is None:
        return None
    try:
        info = path.lstat()
    except OSError:
        return None
    if not stat.S_ISREG(info.st_mode) or info.st_size > MAX_ROM_BYTES:
        return None
    key = (str(path), info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)
    with _ROM_META_LOCK:
        cached = _ROM_META_CACHE.get(key)
        if cached is not None:
            _ROM_META_CACHE.move_to_end(key)
            return cached[0], cached[1], info.st_mtime
    data = read_rom(root, relative)
    if data is None:
        return None
    try:
        after = path.lstat()
    except OSError:
        after = None
    sha256 = hashlib.sha256(data).hexdigest()
    if (
        after is not None
        and (
            after.st_dev,
            after.st_ino,
            after.st_size,
            after.st_mtime_ns,
            after.st_ctime_ns,
        )
        == key[1:]
    ):
        with _ROM_META_LOCK:
            _ROM_META_CACHE[key] = (sha256, len(data))
            _ROM_META_CACHE.move_to_end(key)
            while len(_ROM_META_CACHE) > _ROM_META_MAX:
                _ROM_META_CACHE.popitem(last=False)
    return sha256, len(data), info.st_mtime


def verified_meta(root: Path) -> dict | None:
    """Like ``verified``, returning ``{relative, size, sha256, builtAt}`` without retaining ROM bytes in memory."""
    checked = rom_only_record(root)
    if checked is not None:
        candidates = [checked["path"]]
    else:
        present = [name for name in GAME_ROMS if (Path(root) / name).is_file()]
        candidates = sorted(present, key=lambda name: (Path(root) / name).stat().st_mtime, reverse=True)[:1]
    for relative in candidates:
        meta = _rom_meta(root, relative)
        if meta is None:
            continue
        sha256, size, built_at = meta
        if checked is not None and sha256 != checked["sha256"]:
            return None
        return {"relative": relative, "size": size, "sha256": sha256, "builtAt": built_at}
    return None


def verified(root: Path) -> dict | None:
    """The ROM the shell plays, read once: ``{relative, bytes, sha256, builtAt}``. A game without its source: its
    checked ROM while it is those bytes; otherwise the game's own ``build/game.gb[c]`` (the newer when both are there).
    None when there is none."""
    checked = rom_only_record(root)
    if checked is not None:
        candidates = [checked["path"]]
    else:
        present = [name for name in GAME_ROMS if (Path(root) / name).is_file()]
        candidates = sorted(present, key=lambda name: (Path(root) / name).stat().st_mtime, reverse=True)[:1]
    for relative in candidates:
        data = read_rom(root, relative)
        if data is None:
            continue
        sha256 = hashlib.sha256(data).hexdigest()
        if checked is not None and sha256 != checked["sha256"]:
            return None
        return {"relative": relative, "bytes": data, "sha256": sha256, "builtAt": _mtime(Path(root) / relative)}
    return None


def no_shell_rom(root: Path) -> str:
    """Why the shell has no ROM to play for this game, for the player."""
    if rom_only_record(root) is not None:
        return "The ROM this game was installed with is missing or changed. Update the game to get it back."
    return "This game has no ROM yet. Ask Hermes in its chat to build the game, then press Play again."


def gb_studio_changed(
    root: Path, rom: dict, built: float, last_build: dict | None, sources: str | None = None, *, shelf: bool = False
) -> bool:
    """Restoring the packaged ROM gives it a new timestamp even when the project has edits.
    Compare its inputs with the installed ones, or a matching local build if it produced identical bytes."""
    record = release.installed(root) or release.imported(root) or {}
    expected = record.get("sourceDigest")
    if not isinstance(expected, str) or (record.get("rom") or {}).get("sha256") != rom.get("sha256"):
        return freshness.sources_newer_than(root, built)
    last = last_build or {}
    if last.get("ok") and last.get("sha256") == rom["sha256"] and isinstance(last.get("sources"), str):
        expected = last["sources"]
    # Unpacking can write the sources after the ROM, before the installation is recorded.
    baseline = max(built, timestamp(record.get("installedAt")))
    files = freshness.source_files(root)
    if files is None:
        return True
    if shelf:
        return freshness.gb_studio_shelf_digest(root, files, baseline) != expected
    if freshness.files_newer_than(files, baseline):
        return True
    return (sources or freshness.digest_of(root, files)) != expected


def playable_freshness(
    root: Path, last_build: dict | None = None, last_web_export: dict | None = None, sources: str | None = None
) -> tuple[bool, str | None, str | None]:
    """``freshness.export_freshness`` for any game: one the shell plays is current when it has its ROM and, with its
    source, no source changed after that ROM (it has no web copy to keep current). A game written in C is held to its
    recorded build by digest alone (``pipeline.rom_state``, which presenting checks next), never by file times."""
    if not plays_in_shell(root):
        return freshness.export_freshness(root, last_build, last_web_export, sources)
    found = verified_meta(root)
    if found is None:
        return False, no_shell_rom(root), None
    if (
        rom_only_record(root) is None
        and not written_in_c(root)
        and gb_studio_changed(root, found, found["builtAt"], last_build, sources)
    ):
        return False, "The game's sources changed after its ROM was built.", ROM_BUILD
    return True, None, None


def playable_intact(root: Path) -> bool:
    """Whether the game has a playable copy of some build (``freshness.intact_export``; its ROM, for the shell)."""
    return verified_meta(root) is not None if plays_in_shell(root) else freshness.intact_export(root)


def shell_artifacts(root: Path, artifacts: dict) -> dict:
    """The games RPC's ``rom``, ``webExport`` and ``web`` for a game the shell plays: the ROM it plays, as the page's
    player reads a web export's (``web.sha256`` is what it plays). It has no other ROM: none when its checked ROM
    changed, or when ``build/game.gb[c]`` is gone (Delete Game), whatever else ``build/`` holds. Unchanged for a game
    that plays its web export."""
    if not plays_in_shell(root):
        return artifacts
    found = verified_meta(root)
    rom = (
        {
            "path": str(Path(root) / found["relative"]),
            "sha256": found["sha256"],
            "size": found["size"],
            "builtAt": int(found["builtAt"]),
        }
        if found
        else None
    )
    web = {"sha256": rom["sha256"], "builtAt": rom["builtAt"]} if rom else None
    return {**artifacts, "rom": rom, "webExport": web is not None, "web": web, "shell": True}


def _mtime(path: Path) -> float:
    try:
        return path.stat().st_mtime
    except OSError:
        return 0.0
