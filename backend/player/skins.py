"""The emulator's device skins, bundled and the user's own; the hermretro-dev-skins skill says what a skin holds."""

from __future__ import annotations

from functools import lru_cache
import json
import logging
import os
import re
import stat
from pathlib import Path

from ..system import paths
from . import skin_image

logger = logging.getLogger(__name__)

SKINS_DIR = paths.SKINS_DIR
IMAGE_TYPES = (".webp", ".png")
SKIN_ID = re.compile(r"[a-z0-9-]{1,40}")
COLOUR = re.compile(r"#[0-9a-fA-F]{6}")
DEFAULTS = {"edition": "", "background": "#15171c", "ink": "#e6edf3", "order": 100}


def _text(value) -> str | None:
    """Text the player can serve, or None."""
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        value.encode("utf-8")
    except UnicodeEncodeError:
        return None
    return value.strip()


def _read(folder: Path, *, personal: bool) -> dict | None:
    skin_id = folder.name
    problem = (
        "a skin's folder is lower-case letters, digits and dashes (at most 40)"
        if not SKIN_ID.fullmatch(skin_id)
        else "a skin is a folder, not a link"
        if folder.is_symlink()
        else None
    )
    if problem:
        logger.warning("hermretro: skin %s skipped: %s", skin_id, problem)
        return None
    files = {kind: folder / f"skin{kind}" for kind in (*IMAGE_TYPES, ".json")}
    if any(path.is_symlink() for path in files.values()):
        logger.warning("hermretro: skin %s skipped: its files must be files, not links", skin_id)
        return None
    usable = skin_image.usable if personal else Path.is_file
    image = next((files[kind] for kind in IMAGE_TYPES if usable(files[kind])), None)
    if image is None:
        logger.warning("hermretro: skin %s skipped: its folder has no usable skin.webp or skin.png", skin_id)
        return None
    data = {}
    if files[".json"].is_file():
        try:
            data = json.loads((folder / "skin.json").read_text(encoding="utf-8"))
        except (OSError, ValueError, RecursionError) as error:
            logger.warning("hermretro: skin %s skipped: its skin.json does not read: %s", skin_id, error)
            return None
    data = data if isinstance(data, dict) else {}
    skin = {"id": skin_id, "name": skin_id.replace("-", " ").title(), **DEFAULTS, "image": image}
    for key in ("name", "edition"):
        if (text := _text(data.get(key))) is not None:
            skin[key] = text
    for key in ("background", "ink"):
        if isinstance(data.get(key), str) and COLOUR.fullmatch(data[key]):
            skin[key] = data[key]
    if isinstance(data.get("order"), int) and not isinstance(data["order"], bool):
        skin["order"] = data["order"]
    return skin


def _user_dir() -> Path:
    return paths.hermretro_home() / "skins"


def user_skins_dir() -> Path:
    folder = _user_dir()
    folder.mkdir(parents=True, exist_ok=True)
    return folder


def _roots() -> tuple[Path, Path]:
    return SKINS_DIR, _user_dir()


def _skin_folder_stamp(folder: Path) -> tuple | None:
    try:
        info = folder.lstat()
    except OSError:
        return None
    if not stat.S_ISDIR(info.st_mode):
        return None
    parts: list[tuple] = [(folder.name, info.st_dev, info.st_ino, info.st_mtime_ns, info.st_ctime_ns)]
    for suffix in (*IMAGE_TYPES, ".json"):
        path = folder / f"skin{suffix}"
        try:
            finfo = path.lstat()
            parts.append(
                (suffix, finfo.st_mode, finfo.st_dev, finfo.st_ino, finfo.st_size, finfo.st_mtime_ns, finfo.st_ctime_ns)
            )
        except OSError:
            parts.append((suffix, None))
    return tuple(parts)


def _roots_stamp(roots: tuple[Path, Path]) -> tuple:
    result = []
    for root in roots:
        try:
            with os.scandir(root) as entries:
                names = sorted(entry.name for entry in entries)
        except OSError:
            result.append((str(root), None))
            continue
        folders = []
        for name in names:
            stamp = _skin_folder_stamp(root / name)
            if stamp is not None:
                folders.append(stamp)
        result.append((str(root), tuple(folders)))
    return tuple(result)


@lru_cache(maxsize=8)
def _cached_skins(roots: tuple[Path, Path], _stamp: tuple) -> tuple[dict, ...]:
    found = {}
    bundled = roots[0]
    for root in roots:
        try:
            for folder in root.iterdir():
                try:
                    if folder.is_dir() and (skin := _read(folder, personal=root != bundled)):
                        found[skin["id"]] = skin
                except OSError as error:
                    logger.warning("hermretro: cannot read skin %s: %s", folder.name, error)
        except FileNotFoundError:
            continue
        except OSError as error:
            logger.warning("hermretro: cannot read skins in %s: %s", root, error)
    return tuple(sorted(found.values(), key=lambda skin: (skin["order"], skin["id"])))


def skins() -> list[dict]:
    """Every usable skin, in order: ``{id, name, edition, background, ink, order, image}``."""
    roots = _roots()
    return [dict(skin) for skin in _cached_skins(roots, _roots_stamp(roots))]


def default_skin() -> str:
    """The skin a player starts in, or "" when there is none."""
    listed = skins()
    return listed[0]["id"] if listed else ""


@lru_cache(maxsize=8)
def _folder_names(root: Path, stamp: tuple) -> frozenset[str]:
    return frozenset(os.listdir(root))


def image_for(skin_id: str) -> Path | None:
    if not SKIN_ID.fullmatch(skin_id):
        return None
    bundled, user = _roots()
    for root, personal in ((user, True), (bundled, False)):
        folder = root / skin_id
        try:
            if personal:
                info = root.stat()
                stamp = (info.st_dev, info.st_ino, info.st_mtime_ns, info.st_ctime_ns)
                if skin_id not in _folder_names(root, stamp):
                    continue
            if folder.is_dir() and (skin := _read(folder, personal=personal)):
                return skin["image"]
        except OSError:
            continue
    return None


def page_skins() -> list[dict]:
    return [{"id": skin["id"], "name": skin["name"], "swatch": skin["background"]} for skin in skins()]


def rail_entries() -> str:
    """The skins as the lines of the engine's ``DEVICE_COLORS`` list (``device-colors.js``), in order."""

    def entry(skin: dict) -> str:
        label = f"{skin['edition']} · {skin['name']}" if skin["edition"] else skin["name"]
        quoted = [
            json.dumps(value, ensure_ascii=False) for value in (skin["id"], label, skin["background"], skin["ink"])
        ]
        return "    {{ id: {}, name: {}, background: {}, ink: {} }},\n".format(*quoted)

    return "".join(entry(skin) for skin in skins())
