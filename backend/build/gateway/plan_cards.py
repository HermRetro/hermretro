from __future__ import annotations

import base64
from functools import lru_cache
import hashlib
import os
import re
import stat
from pathlib import Path

from ... import game
from .. import plan_stages
from ...system.safe_io import atomic_write_bytes, read_nofollow

MAX_IMAGE_BYTES = 512 * 1024
SCREEN = (160, 144)
_COUNTS = {"style": (3, 3), "title": (3, 3), "cover": (3, 3), "levels": (0, 12)}


def card(stage, args: dict, root: Path | None, frames: Path) -> dict:
    if stage == "art":
        return {"sounds": _sounds(args)}
    if stage == "presentation":
        groups = {key: _options(key, args.get(key), root, frames) for key in ("title", "cover")}
        return {key: _keep_options(options, root) for key, options in groups.items()}
    if stage == "brief":
        return plan_stages.brief_card(args.get("brief"))
    if stage in _COUNTS:
        return {"options": _keep_options(_options(stage, args.get("options"), root, frames), root)}
    if stage == "level":
        level = {"tuning": plan_stages.rows(args.get("tuning") or [], 8, {"name": 30, "value": 30}, "tuning")}
        if "levelName" in args:
            level["name"] = plan_stages.text(args["levelName"], 60)
            if not level["name"]:
                raise plan_stages.StageError("INVALID", "Give the first level a short name.")
        if "playtest" in args:
            prompts = args["playtest"]
            if not isinstance(prompts, list) or len(prompts) > 5 or not all(plan_stages.text(q, 160) for q in prompts):
                raise plan_stages.StageError("INVALID", "Give up to five playtest questions of 160 characters each.")
            level["playtest"] = [plan_stages.text(q, 160) for q in prompts]
        return level
    return {}


def choices(args):
    raw = args.get("choices", [])
    questions = args.get("questions")
    if not isinstance(raw, list) or not isinstance(questions, list) or len(raw) > len(questions):
        raise plan_stages.StageError("INVALID", "Supply choices in question order.")
    result = []
    for group in raw:
        if not isinstance(group, list) or len(group) > 5:
            raise plan_stages.StageError("INVALID", "Give up to five choices per question.")
        options = plan_stages.rows(group, 5, {"name": 100}, "choices")
        for item, option in zip(group, options, strict=True):
            palette = item.get("palette", [])
            if (
                not isinstance(palette, list)
                or len(palette) > 8
                or not all(isinstance(c, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", c) for c in palette)
            ):
                raise plan_stages.StageError("INVALID", "Supply up to eight #RRGGBB colours.")
            option["palette"] = palette
        result.append(options)
    return result


def _sounds(args):
    groups = {}
    for key in ("music", "effects"):
        raw = args.get(key, [])
        rows = plan_stages.rows(raw, 32, {"name": 40, "notes": 512}, key)
        for source, row in zip(raw, rows, strict=True):
            if "scene" in source:
                row["scene"] = plan_stages.text(source["scene"], 40)
                if not row["scene"]:
                    raise plan_stages.StageError("INVALID", "Give the sound a short scene or event.")
            ticks = source.get("ticksPerRow", 8)
            notes = row["notes"].split()
            if (
                type(ticks) is not int
                or not 1 <= ticks <= 20
                or not notes
                or len(notes) > 64
                or not all(re.fullmatch(r"(?:[A-G]#?[2-7]|-):(?:[1-9]|1[0-6])", note) for note in notes)
                or sum(int(note.split(":")[1]) for note in notes) * ticks > 3600
            ):
                raise plan_stages.StageError(
                    "INVALID", "Use up to 64 notes like C4:2 D#4:1 -:4 and at most 60 seconds."
                )
            row["notes"] = " ".join(notes)
            row["ticksPerRow"] = ticks
        if rows:
            groups[key] = rows
    return groups


def _options(stage: str, value, root: Path | None, frames: Path) -> list[dict]:
    least, most = _COUNTS[stage]
    if not isinstance(value, list) or not least <= len(value) <= most:
        if stage == "levels":
            raise plan_stages.StageError(
                "INVALID", f"Pass a list of up to {most} maps in options. For a single level, pass options: []."
            )
        count = f"{least}" if least == most else f"{least} to {most}"
        raise plan_stages.StageError("INVALID", f"The {stage} review takes {count} options.")
    if value and root is None:
        raise plan_stages.StageError("INVALID", "Pictures are reviewed once the project exists.")
    found = [_option(stage, item, root, frames) for item in value]
    if stage in plan_stages.PICKED and len({_look(option["data"]) for option in found}) < len(found):
        raise plan_stages.StageError(
            "INVALID", f"Each {stage} option needs its own picture: two of these look the same."
        )
    return found


def _keep_options(found, root):
    return [{"name": o["name"], "note": o["note"], "image": _kept(o["data"], root)} for o in found]


def _option(stage: str, item, root: Path, frames: Path) -> dict:
    item = item if isinstance(item, dict) else {}
    name = plan_stages.text(item.get("name"), 40)
    if not name:
        raise plan_stages.StageError("INVALID", "Each option needs a name of up to 40 characters.")
    source = _source(item.get("image"), root, frames)
    if stage == "cover":
        _cover(root, source)
    data = _read(source)
    if data is None:
        raise plan_stages.StageError("INVALID", f"{source} is not a PNG file of up to {MAX_IMAGE_BYTES // 1024} KB.")
    return {"name": name, "note": plan_stages.text(item.get("note"), 120) or "", "data": data}


def _look(data: bytes) -> str:
    try:
        width, height, pixels = game.game_cover.decode_png(data)
    except game.game_cover.PngError:
        return hashlib.sha256(data).hexdigest()
    step = width // SCREEN[0] if (width % SCREEN[0], height % SCREEN[1]) == (0, 0) else 1
    step = step if height // SCREEN[1] == step else 1
    seen = [pixels[y * width + x] for y in range(0, height, step) for x in range(0, width, step)]
    return hashlib.sha256(repr((width // step, seen)).encode()).hexdigest()


def _cover(root: Path, source: Path) -> None:
    checked = game.game_cover.check_cover(source)
    if not checked["ok"]:
        raise plan_stages.StageError("INVALID", checked["problem"])
    copied = game.game_cover.copied_asset(root, source)
    if copied:
        raise plan_stages.StageError(
            "INVALID", f"{source.name} is an unchanged copy of {copied}. Draw cover art for it."
        )


def _source(value, root: Path | None, frames: Path) -> Path:
    named = value.removeprefix("MEDIA:").strip() if isinstance(value, str) else ""
    path = Path(named) if named else None
    if path is not None and not path.is_absolute():
        path = root / path if root else None
    path = path.resolve() if path else None
    homes = [home.resolve() for home in (root, frames) if home]
    inside = path is not None and any(path.is_relative_to(home) for home in homes)
    if not inside or path.suffix.lower() != ".png" or not path.is_file():
        raise plan_stages.StageError(
            "INVALID", "Each option's image is a PNG file in the project or one a tool result saved."
        )
    return path


def _kept(data: bytes, root: Path) -> str:
    folder = root / game.game_card.RECORD_DIR / "plan"
    folder.mkdir(parents=True, exist_ok=True)
    if folder.resolve() != root.resolve() / game.game_card.RECORD_DIR / "plan":
        raise plan_stages.StageError("INVALID", "This project's record folder is not inside it.")
    path = folder / f"{hashlib.sha256(data).hexdigest()}.png"
    if _snapshot(path) is None:
        atomic_write_bytes(path, data, create_parent=False)
    return str(path)


def _read(path) -> bytes | None:
    try:
        data, _ = read_nofollow(Path(path), max_bytes=MAX_IMAGE_BYTES)
    except (OSError, TypeError, ValueError):
        return None
    return data if data else None


def _snapshot(path) -> bytes | None:
    data = _read(path)
    return data if data and hashlib.sha256(data).hexdigest() == Path(path).stem else None


def detail(bound) -> dict | None:
    shown = plan_stages.public(bound)
    if shown is None:
        return None
    plan = plan_stages.state(bound)
    cards = {stage: _shown_card(found) for stage, found in plan["cards"].items() if isinstance(found, dict)}
    return {
        **shown,
        "sheet": plan["sheet"],
        "audio": plan["audio"],
        "choices": plan["choices"],
        "delivered": plan_stages.delivered(bound, plan),
        "cards": cards,
        "picked": plan["picked"],
        "tasks": plan["tasks"],
    }


def _shown_card(found: dict) -> dict:
    return {
        **found,
        **(
            {"previous": {**found["previous"], "image": _data_url(found["previous"].get("image"))}}
            if isinstance(found.get("previous"), dict)
            else {}
        ),
        **{
            key: [{**option, "image": _data_url(option.get("image"))} for option in found[key]]
            for key in ("options", "title", "cover")
            if isinstance(found.get(key), list)
        },
    }


@lru_cache(maxsize=64)
def _cached_data_url(path_str: str, _stamp: tuple[int, int, int, int, int]) -> str | None:
    data = _snapshot(path_str)
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii") if data else None


def _data_url(path) -> str | None:
    if not isinstance(path, (str, os.PathLike)) or not path:
        return None
    try:
        info = os.lstat(path)
    except OSError:
        return None
    if not stat.S_ISREG(info.st_mode) or info.st_size > MAX_IMAGE_BYTES:
        return None
    return _cached_data_url(
        os.fspath(path), (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)
    )
