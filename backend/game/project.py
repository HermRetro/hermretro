from __future__ import annotations

from collections import OrderedDict
import hashlib
import json
import math
import os
import stat
import threading
from pathlib import Path

from ..system import engine_api
from . import shelf_reads
from .descriptors import C_PROJECT_FILE, game_project_file, project_file, project_format

__all__ = [
    "GAME_FILES",
    "MAX_C_PROJECT_BYTES",
    "ROM_STEM",
    "build_cli",
    "built_rom_sha256",
    "c_runtime_version",
    "canonical_rom",
    "descriptor_name",
    "file_sha256",
    "game_build",
    "game_id",
    "game_kind",
    "has_web_export",
    "identified_game",
    "json_object",
    "last_delivery",
    "project_exists",
    "project_kind",
    "project_title",
    "timestamp",
    "valid_id",
    "web_dir",
    "written_in_c",
]

# Folders under a project that hold build output, recordings, tooling or the agent's own files (docs/ its plans,
# scratch/ its helper scripts), never game source.
NOT_SOURCE = frozenset(
    {"build", "captures", "save-states", "artifacts", "node_modules", "__pycache__", "docs", "scratch"}
)
# The files at the top of a game folder that describe the game rather than make it (backend/game/layout.py):
# what every publish holds besides the ROM.
GAME_FILES = ("game.json", "cover.png", "README.md", "CHANGELOG.md", "LICENSE", ".gitignore")
# What GB Studio leaves beside a file it saves (``writeFileWithBackup``: the old copy and the one being written).
SAVE_LEFTOVERS = (".bak", ".new")
# The folder Python leaves beside a script it imported (an art script's helper): never part of a game.
PYTHON_CACHE = "__pycache__"
ROM_STEM = "build/game"
KINDS = ("gbstudio", "gbdk")
# Where a C game's rom_build result names the digest of the sources it compiled (``freshness.digest_from``).
BUILD_SOURCES = "hermretro/build-sources"

# The engine's limit on a file a C build reads, its gbdk.json among them (c_sources.MAX_FILE_BYTES).
MAX_C_PROJECT_BYTES = 20 * 1024 * 1024


_hash_cache: OrderedDict[tuple, str] = OrderedDict()
_HASH_CACHE_MAX = 16_384
_hash_lock = threading.Lock()


def game_id(root: str | os.PathLike) -> str:
    """Stable id of a project: the first 12 hex digits of SHA-1 over its canonical root."""
    return hashlib.sha1(os.path.realpath(str(root)).encode()).hexdigest()[:12]


def valid_id(value) -> bool:
    return isinstance(value, str) and len(value) == 12 and all(c in "0123456789abcdef" for c in value)


def identified_game(identifier: str, entry: dict) -> dict:
    """Use the registry key even when a stored record names a different id."""
    return {**entry, "id": identifier}


def _file_stamp(info: os.stat_result) -> tuple:
    return (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)


def file_sha256(path: Path, *, regular: os.stat_result | None = None, memo: bool = True) -> str:
    info = regular if regular is not None else path.stat()
    if regular and not stat.S_ISREG(info.st_mode):
        raise OSError("Expected a regular file")
    key = (str(path), *_file_stamp(info))
    if memo:
        with _hash_lock:
            known = _hash_cache.get(key)
            if known:
                _hash_cache.move_to_end(key)
                return known
    digest = hashlib.sha256()
    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
    stream = os.fdopen(os.open(path, flags), "rb") if regular else path.open("rb")
    with stream:
        before = _file_stamp(os.fstat(stream.fileno()))
        if regular and _file_stamp(info) != before:
            raise OSError("The file changed before it was read")
        if regular is None:
            for block in iter(lambda: stream.read(1 << 20), b""):
                digest.update(block)
        else:
            left = info.st_size
            while left:
                block = stream.read(min(left, 1 << 20))
                if not block:
                    raise OSError("The file changed while it was read")
                digest.update(block)
                left -= len(block)
            if stream.read(1):
                raise OSError("The file changed while it was read")
        after = _file_stamp(os.fstat(stream.fileno()))
    if regular and (before != after or after != _file_stamp(path.lstat())):
        raise OSError("The file changed while it was read")
    value = digest.hexdigest()
    if memo and before == after:
        cache_key = (str(path), *before)
        with _hash_lock:
            _hash_cache[cache_key] = value
            _hash_cache.move_to_end(cache_key)
            while len(_hash_cache) > _HASH_CACHE_MAX:
                _hash_cache.popitem(last=False)
    return value


def last_delivery(entry: dict) -> float | None:
    """Before delivery had its own timestamp, only the latest presentation was recorded."""
    if "lastDeliveredAt" in entry:
        return timestamp(entry["lastDeliveredAt"], None)
    if entry.get("firstBuildDelivered") is False:
        return None
    shown = entry.get("presented")
    if not isinstance(shown, dict) or shown.get("preview") or shown.get("unfinished"):
        return None
    return timestamp(shown.get("t"), None)


def timestamp(value, default=0.0):
    try:
        return float(value) if type(value) in (int, float) and math.isfinite(value) else default
    except OverflowError:
        return default


def game_kind(root: Path) -> str | None:
    """Recognize the descriptor first, then a card that declares a registered format."""
    found = game_project_file(Path(root))
    if found is not None:
        return project_format(found.name)
    recorded = json_object(Path(root) / "game.json").get("kind")
    return (
        recorded
        if recorded == "playback" or recorded in KINDS or recorded in engine_api.catalog().formats.values()
        else None
    )


def project_kind(root: Path) -> str:
    """``game_kind``, and ``gbdk`` for a folder it knows nothing of."""
    return game_kind(root) or "gbdk"


def written_in_c(root: Path) -> bool:
    return game_kind(root) == "gbdk"


def game_build(root: Path, arguments: dict) -> bool:
    """Whether a ``rom_build`` with ``arguments`` builds the game at ``root``, not a standalone C experiment
    (``sourcePath``) inside a game of either kind."""
    return not ("sourcePath" in arguments and game_project_file(Path(root)))


def built_rom_sha256(structured: dict) -> str | None:
    """The SHA-256 of the ROM a ``rom_build`` made, from its structured result."""
    built = structured.get("rom") if isinstance(structured.get("rom"), dict) else {}
    sha = structured.get("romSha256") or structured.get("sha256") or built.get("sha256")
    return sha if isinstance(sha, str) else None


def build_cli(structured: dict) -> str | None:
    """The GB Studio CLI a ``rom_build`` ran, from its structured result (its first argument), or None."""
    args = structured.get("args")
    if structured.get("builder") != "gb-studio-cli" or not isinstance(args, list) or not args:
        return None
    return args[0] if isinstance(args[0], str) else None


def json_object(path: Path, *, required: bool = False) -> dict:
    try:
        info = _file_info(path)
        if info is None:
            if required:
                raise FileNotFoundError(f"{path.name} is missing.")
            return {}
        text = path.read_text(encoding="utf-8") if required else shelf_reads.read_text(path, info)
        value = json.loads(text)
        if not isinstance(value, dict):
            raise ValueError("Expected a JSON object.")
        return value
    except (ValueError, RecursionError) as error:
        if required:
            raise OSError(f"Could not read {path.name}: {error}") from error
    except OSError:
        if required:
            raise
    return {}


def _c_project_json(path: Path) -> dict:
    """A C game's ``gbdk.json`` as the engine reads one: a file of the game, never through a link, within its limit."""
    try:
        text = shelf_reads.record_text(Path(os.path.realpath(path.parent), path.name), MAX_C_PROJECT_BYTES)
        value = json.loads(text or "{}")
    except (OSError, ValueError, RecursionError):
        return {}
    return value if isinstance(value, dict) else {}


def c_runtime_version(root: Path) -> int | None:
    """The runtime requested by this C project. The chat must also support it."""
    path = game_project_file(root)
    if path and path.name.lower() == C_PROJECT_FILE:
        version = _c_project_json(path).get("hermretro")
        if type(version) is int or (type(version) is float and version.is_integer()):
            return int(version)
    return None


def _name(value: dict) -> str | None:
    name = value.get("name")
    if not isinstance(name, str) or not name.strip():
        return None
    try:
        name.encode("utf-8")
    except UnicodeEncodeError:
        return None
    return name.strip()[:200]


def descriptor_name(data: bytes) -> str | None:
    """The name a project file's bytes give the game: a JSON object within ``MAX_C_PROJECT_BYTES``, else None."""
    try:
        value = json.loads(data.decode("utf-8")) if len(data) <= MAX_C_PROJECT_BYTES else None
    except (ValueError, RecursionError):
        return None
    return _name(value) if isinstance(value, dict) else None


def project_title(root: Path, fallback: str | None = None) -> str:
    project = game_project_file(root)
    if not project:
        card = json_object(root / "game.json")
        if card.get("kind") == "playback" and isinstance(card.get("title"), str):
            return card["title"][:200]
    name = (
        _name(_c_project_json(project) if project.name.lower() == C_PROJECT_FILE else json_object(project))
        if project
        else None
    )
    if name:
        return name
    exported = json_object(web_dir(root) / "gbstudio.json").get("project")
    name = exported.get("name") if isinstance(exported, dict) else None
    if isinstance(name, str) and name.strip():
        return name.strip()[:200]
    return fallback if isinstance(fallback, str) and fallback else root.name


def web_dir(root: Path) -> Path:
    return root / "build" / "web"


def has_web_export(root: Path) -> bool:
    web = web_dir(root)
    return _file_info(web / "index.html") is not None and _file_info(web / "js" / "binjgb.wasm") is not None


def _file_info(path: Path) -> os.stat_result | None:
    try:
        info = path.stat()
    except (FileNotFoundError, NotADirectoryError, UnicodeEncodeError):
        return None
    return info if stat.S_ISREG(info.st_mode) else None


def project_exists(root: Path) -> bool:
    """Confirm absence with stat, leaving permission and other I/O failures for the caller."""
    try:
        return stat.S_ISDIR(root.stat().st_mode)
    except (FileNotFoundError, NotADirectoryError):
        return False


def _monochrome_c(root: Path, settings: dict) -> bool:
    if isinstance(settings.get("standaloneSource"), str):
        return settings.get("colorMode", "dmg") == "dmg"
    if settings.get("hermretro") != 3 or settings.get("converterVersion", 3) != 3:
        return False
    if "colorMode" in settings:
        return settings["colorMode"] == "dmg"
    # Conversion runs before the broker chooses the output. A bare game has
    # no index and defaults to Color. The engine validates all input hashes.
    index = Path(os.path.realpath(root), "src", "baked", "index.json")
    try:
        profile = shelf_reads.source_field(index, MAX_C_PROJECT_BYTES, "profile")
    except (OSError, ValueError, RecursionError):
        return False
    return isinstance(profile, dict) and profile.get("target") == "dmg"


def canonical_rom(root: Path) -> str:
    """The game's one ROM, relative to its project: every build of the project writes it (the broker sets
    ``chromatic_rom_build``'s ``outputPath``). ``build/game.gb`` for a monochrome project (``colorMode`` ``mono``),
    or a DMG C cartridge, else ``build/game.gbc``."""
    descriptor = game_project_file(Path(root))
    if descriptor is not None and descriptor.name.lower() == C_PROJECT_FILE:
        mono = _monochrome_c(root, _c_project_json(descriptor))
    else:
        mono = project_settings(root).get("colorMode") == "mono"
    return ROM_STEM + (".gb" if mono else ".gbc")


def project_settings(root: Path) -> dict:
    """The project's GB Studio settings: ``project/settings.gbsres``, else the ``settings`` an older single-file
    ``.gbsproj`` holds ({} when neither can be read)."""
    settings = json_object(Path(root) / "project" / "settings.gbsres")
    if settings:
        return settings
    descriptor = project_file(Path(root))
    legacy = json_object(descriptor).get("settings") if descriptor else None
    return legacy if isinstance(legacy, dict) else {}
