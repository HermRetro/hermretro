from __future__ import annotations

import base64
from functools import lru_cache
import hashlib
import os
import re
import stat
from pathlib import Path

from ... import game
from .. import plan_choices, plan_stages, plan_fields
from ...system.safe_io import atomic_write_bytes, read_nofollow
from . import plan_previews

MAX_IMAGE_BYTES = 512 * 1024
SCREEN = (160, 144)
_COUNTS = {**dict.fromkeys(plan_choices.PICKED, (1, 3)), "levels": (0, 12)}


def card(stage, args: dict, root: Path | None, frames: Path, *, allow_passive=False) -> dict:
    topic = plan_fields.text(args.get("topic"), 60)
    if stage in ("proposal", "compare") and not topic:
        raise plan_stages.StageError("INVALID", "Give this decision a short topic.")
    if stage == "proposal":
        summary = plan_fields.text(args.get("summary"), 400)
        if not summary:
            raise plan_stages.StageError("INVALID", "Describe the proposed change in up to 400 characters.")
        return {"topic": topic, "summary": summary}
    if stage == "presentation":
        groups = {key: _options(key, args.get(key), root, frames) for key in ("title", "cover")}
        card = {key: _keep_options(options, root) for key, options in groups.items()}
        if topic:
            card["topic"] = topic
        return card
    if stage == "brief":
        brief = plan_fields.brief_card(args.get("brief"), allow_passive=allow_passive)
        if "topics" in args["brief"]:
            brief["topics"] = args["brief"]["topics"]
        return brief
    if stage in _COUNTS:
        options = _keep_options(_options(stage, args.get("options"), root, frames), root)
        return {"options": options, **({"topic": topic} if topic else {})}
    if stage == "level":
        level = {"tuning": plan_fields.rows(args.get("tuning") or [], 8, {"name": 30, "value": 30}, "tuning")}
        if topic:
            level["topic"] = topic
        if "levelName" in args:
            level["name"] = plan_fields.text(args["levelName"], 60)
            if not level["name"]:
                raise plan_stages.StageError("INVALID", "Give the playable sample a short name.")
        if "playtest" in args:
            prompts = args["playtest"]
            if not isinstance(prompts, list) or len(prompts) > 5 or not all(plan_fields.text(q, 160) for q in prompts):
                raise plan_stages.StageError("INVALID", "Give up to five playtest questions of 160 characters each.")
            level["playtest"] = [plan_fields.text(q, 160) for q in prompts]
        return level
    return {"topic": topic} if topic else {}


def _recommendations(items, options):
    for item, option in zip(items, options, strict=True):
        if type(item.get("recommended", False)) is not bool:
            raise plan_stages.StageError("INVALID", "Use true to mark a recommendation.")
        if item.get("recommended"):
            option["recommended"] = True
        if "note" in item:
            note = plan_fields.text(item["note"], 120)
            if not note:
                raise plan_stages.StageError("INVALID", "Give each note up to 120 characters.")
            option["note"] = note
    if sum(bool(o.get("recommended")) for o in options) > 1:
        raise plan_stages.StageError("INVALID", "Recommend only one option per choice.")


def _choice(item):
    """The compact wire format and the original structured form share all validation."""
    if not isinstance(item, str):
        return item
    fields = item.split("|", 2)
    if len(fields) not in (2, 3):
        raise plan_stages.StageError("INVALID", "Use Name|effect|candidate.")
    return {"name": fields[0], "note": fields[1], **({"example": fields[2].strip()} if len(fields) == 3 else {})}


def choices(args):
    raw = args.get("choices", [])
    questions = args.get("questions")
    # One comparison is sometimes serialized as one singleton per option.
    if (
        isinstance(questions, list)
        and len(questions) == 1
        and isinstance(raw, list)
        and 2 <= len(raw) <= 3
        and all(isinstance(group, list) and len(group) == 1 for group in raw)
    ):
        args["choices"] = raw = [[group[0] for group in raw]]
    if not isinstance(raw, list) or not isinstance(questions, list) or len(raw) > len(questions):
        raise plan_stages.StageError("INVALID", "Supply choices in question order.")
    result = []
    bases = args.get("bases")
    for i, group in enumerate(raw):
        if not isinstance(group, list) or len(group) > 5:
            raise plan_stages.StageError("INVALID", "Give up to five choices per question.")
        if isinstance(bases, list) and i < len(bases) and bases[i] == "given":
            value = plan_fields.text(group[0], 300) if len(group) == 1 else None
            if not value:
                raise plan_stages.StageError("INVALID", "For given, quote just the player's direction as one string.")
            result.append([{"name": value, "given": True}])
            continue
        items = [_choice(item) for item in group]
        options = plan_fields.rows(items, 5, {"name": 100}, "choices")
        _recommendations(items, options)
        for item, option in zip(items, options, strict=True):
            if "example" in item:
                key = item["example"]
                if not isinstance(key, str) or not 0 < len(key.strip()) <= 4096:
                    raise plan_stages.StageError("INVALID", "Supply a game candidate of up to 4096 characters.")
                option["example"] = key.strip()
            palette = item.get("palette", [])
            if (
                not isinstance(palette, list)
                or len(palette) > 8
                or not all(isinstance(c, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", c) for c in palette)
            ):
                raise plan_stages.StageError("INVALID", "Supply up to eight #RRGGBB colours.")
            if palette:
                option["palette"] = palette
        result.append(options)
    return result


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
    _recommendations(value, found)
    looks = {_look(option["data"]) for option in found}
    if stage in plan_choices.PICKED and len(looks) < len(found):
        raise plan_stages.StageError(
            "INVALID", f"Each {stage} option needs its own picture: two of these look the same."
        )
    return found


def _keep_options(found, root):
    for option in found:
        option["image"] = _kept(option.pop("data"), root)
    return found


def _option(stage: str, item, root: Path, frames: Path) -> dict:
    item = item if isinstance(item, dict) else {}
    name = plan_fields.text(item.get("name"), 40)
    if not name:
        raise plan_stages.StageError("INVALID", "Each option needs a name of up to 40 characters.")
    source = _source(item.get("image"), root, frames)
    if stage == "cover":
        _cover(root, source)
    data = _read(source)
    if data is None:
        raise plan_stages.StageError("INVALID", f"{source} is not a PNG file of up to {MAX_IMAGE_BYTES // 1024} KB.")
    return {"name": name, "note": plan_fields.text(item.get("note"), 120) or "", "data": data}


def _look(data: bytes) -> tuple[int, bytes]:
    try:
        width, pixels = game.game_cover.sample_png(data, SCREEN)
    except game.game_cover.PngError as error:
        raise plan_stages.StageError("INVALID", "Use a readable, non-interlaced game PNG.") from error
    if not any(pixels[3::4]) or pixels == pixels[:4] * (len(pixels) // 4):
        raise plan_stages.StageError("INVALID", "Show visible game artwork in each option.")
    return width, hashlib.sha256(pixels).digest()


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
    cards = {}
    for stage, found in plan["cards"].items():
        if isinstance(found, dict):
            cards[stage] = _saved_card(plan, stage, found) if plan["guided"] else _shown_card(found)
    pending = plan["shown"]
    saved = cards.get(pending)
    if pending:
        cards[pending] = _shown_card(plan["offer"])
    return {
        **shown,
        "sheet": plan["sheet"],
        "decisions": [
            {key: row[key] for key in ("kind", "topic", "value", "by", "subject", "effect") if key in row}
            for row in plan["decisions"]
        ],
        **plan_previews.brief_cover(bound, plan),
        "history": plan["history"],
        "audio": plan["audio"],
        "soundCapture": plan["guided"],
        "ahead": plan["guided"],
        "choices": plan_previews.public(bound, plan["choices"]) if plan["guided"] else plan["choices"],
        "delivered": plan_stages.delivered(bound, plan),
        "cards": cards,
        **({"committed": saved} if plan["guided"] and saved else {}),
        "picked": plan["picked"],
        "tasks": plan["tasks"],
    }


def _saved_card(plan, stage, card):
    """Inactive cards need just the chosen art for the design sheet and the finished game."""
    picks = plan["picked"]
    if stage == "presentation":
        keep = picks.get(stage, {})
    elif stage in plan_choices.PICKED:
        keep = {"options": picks.get(stage)}
    else:
        keep = {}
    saved = {k: v for k, v in card.items() if k not in ("previous", "sounds", "audioRom")}
    for key, index in keep.items():
        if isinstance(card.get(key), list):
            saved[key] = [o if i == index else {"name": o["name"]} for i, o in enumerate(card[key])]
    if stage == "presentation":
        saved = {k: v for k, v in saved.items() if k in keep}
    return _shown_card(saved)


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
