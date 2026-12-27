"""Guided candidate media. Only the active Desktop decision gets pixels. A pick keeps the original bytes."""

from __future__ import annotations

import base64
import hashlib
import re
from contextlib import contextmanager, nullcontext
from pathlib import Path

from ... import game, library
from ...system import engines
from ..plan_fields import StageError
from . import draft_art, game_clips

_ABSENT = "This example changed. Request fresh choices."


def _hash(data):
    return hashlib.sha256(data).hexdigest()


def _cache_path(root, key):
    if not root or not re.fullmatch("[0-9a-f]{64}", key):
        raise StageError("STALE", _ABSENT)
    return root / game.game_card.RECORD_DIR / "plan" / (key + ".png")


def _bytes(root, preview):
    try:
        key = preview["digest"]
        if "line" in preview:
            data = preview["line"].encode()
        elif "draft" in preview:
            data = base64.b64decode(preview["draft"], validate=True)
        else:
            data = library.read_source(_cache_path(root, key), draft_art.MAX_BYTES)
        if _hash(data) == key:
            return data
    except (OSError, ValueError, TypeError, KeyError):
        pass
    raise StageError("STALE", _ABSENT)


def _snapshot(root, key, data):
    path = _cache_path(root, key)
    try:
        try:
            library.write_source(path, data)
        except FileExistsError:
            if library.read_source(path, draft_art.MAX_BYTES) != data:
                raise draft_art.invalid("The saved picture changed. Prepare a fresh example.")
    except (OSError, ValueError) as error:
        raise draft_art.invalid("Could not save the preview inside this game.") from error


def _keep(root, picture, snapshots):
    data = picture.check().png()
    key = _hash(data)
    preview = {"digest": key, "width": picture.width, "height": picture.height}
    if picture.frames > 1:
        preview.update(frames=picture.frames, fps=picture.fps)
    if root is None:
        # Small, indexed drafts belong to this pending chat. Cancelling it leaves no folder.
        if len(data) > 16384:
            raise draft_art.invalid("Use a smaller initial draft or approve the brief first.")
        preview["draft"] = base64.b64encode(data).decode("ascii")
    else:
        snapshots[key] = data
    return preview


def _line(value, item):
    line = value.replace("\r\n", "\n")
    visible = " ".join(line.split()).casefold()
    if (
        len(line) > 180
        or not visible
        or any(ord(c) < 32 and c != "\n" for c in line)
        or visible in (item["name"].casefold(), item["note"].casefold())
    ):
        raise draft_art.invalid("Give the actual words to appear in the game, distinct from the label and effect.")
    return {"line": line, "digest": _hash(line.encode())}


def prepare(root, engine, bases, groups, bound):
    if bound.get("projectRoot") != (str(root) if root else None) or engines.recorded(bound) != engine:
        raise StageError("WRONG_STAGE", "The game changed. Reopen its current decision.")
    if bases is None:
        bases = [""] * len(groups)
    if (
        not isinstance(bases, list)
        or len(bases) != len(groups)
        or any(not isinstance(base, str) or len(base) > 4096 for base in bases)
    ):
        raise draft_art.invalid("Use one base per question. Use an empty string for separate game PNGs.")
    snapshots = {}
    settings = set()
    for base, group in zip(bases, groups, strict=True):
        values = [item.pop("example", "") for item in group]
        if not all(values):
            raise draft_art.invalid(
                "Use Name|effect|candidate for every option. Supply actual game art, lines or play. "
                "If it needs a project, show the brief first."
            )
        if base == "lines":
            previews = [_line(value, item) for value, item in zip(values, group, strict=True)]
        elif base.startswith("tiles:"):
            pictures = draft_art.layouts(root, engine, base, values)
            previews = [
                {**_keep(root, picture, snapshots), "tiles": f"{base} | {value}"}
                for picture, value in zip(pictures, values, strict=True)
            ]
        elif base.startswith(("play:", "tune:")):
            pictures, proof = game_clips.render(root, engine, base, values, bound)
            if "settings" in proof[0]:
                keys = {(proof[0]["file"], name) for name in proof[0]["settings"]}
                if keys & settings:
                    raise draft_art.invalid("Offer each setting once. Related settings can share one tune question.")
                settings.update(keys)
            previews = [
                {**_keep(root, picture, snapshots), "play": evidence}
                for picture, evidence in zip(pictures, proof, strict=True)
            ]
        else:
            previews = [_keep(root, picture, snapshots) for picture in draft_art.pictures(root, engine, base, values)]
        if len({p["digest"] for p in previews}) != len(previews):
            raise draft_art.invalid("The examples look identical. Change the candidates or the capture window.")
        for item, preview in zip(group, previews, strict=True):
            item["preview"] = preview
    for key, data in snapshots.items():
        _snapshot(root, key, data)


def _option(root, item, last):
    result = {key: item[key] for key in ("name", "note", "recommended") if key in item}
    preview = item.get("preview")
    if not preview:  # An open question from an older Desktop stays answerable, without stock art.
        return result
    play = preview.get("play")
    if play and (
        play["rom"] != last.get("sha256") or play["sources"] != last.get("sources") or last.get("ok") is False
    ):
        return {**result, "unavailable": True}
    try:
        data = _bytes(root, preview)
    except StageError:
        return {**result, "unavailable": True}
    if "line" in preview:
        return {**result, "line": preview["line"]}
    return {
        **result,
        **{key: preview[key] for key in ("width", "height", "frames", "fps") if key in preview},
        "image": "data:image/png;base64," + base64.b64encode(data).decode("ascii"),
    }


def public(bound, groups):
    root = Path(bound["projectRoot"]) if bound.get("projectRoot") else None
    return [[_option(root, item, bound.get("lastBuild") or {}) for item in group] for group in groups]


def _asset(preview):
    suffix = ".txt" if "line" in preview else ".png"
    return "art/guided/" + preview["digest"][:16] + suffix


def _publish(root, engine, preview):
    data = _bytes(root, preview)
    target = root / _asset(preview)
    if not library.workspace.allowed(root, engine, str(target), write=True):
        raise StageError("STALE", "The chosen artwork needs an editable game folder.")
    try:
        try:
            library.write_source(target, data)
            return target, data
        except FileExistsError:
            if library.read_source(target, draft_art.MAX_BYTES) != data:
                raise StageError("STALE", "The approved file was edited. Keep it and request new choices.")
    except (OSError, ValueError) as error:
        raise StageError("STALE", "Could not keep the chosen file inside this game.") from error


def keep_drafts(bound, plan):
    """On creation, archive the comparisons privately. Only chosen files go into editable art."""
    root = Path(bound["projectRoot"])
    changed = False
    for decision in plan["decisions"]:
        for option in decision.get("options", []):
            preview = option.get("preview")
            if not preview or "play" in preview:
                continue
            if "draft" in preview:
                _snapshot(root, preview["digest"], _bytes(root, preview))
                del preview["draft"]
                changed = True
            if decision.get("asset") == _asset(preview):
                _publish(root, engines.recorded(bound), preview)
    return changed


@contextmanager
def select(bound, plan, answers):
    root = Path(bound["projectRoot"]) if bound.get("projectRoot") else None
    engine = engines.recorded(bound)
    records = plan["decisions"][-len(answers) :]
    plays = []
    assets = []
    for record, index in zip(records, answers, strict=True):
        if type(index) is not int:
            continue
        preview = record["options"][index].get("preview")
        if not preview:
            continue
        if "play" in preview:
            _bytes(root, preview)
            play = preview["play"]
            plays.append(play)
            if "settings" in play:
                record["tuned"] = play["file"] + " " + ", ".join(f"{k}={v}" for k, v in play["settings"].items())
            continue
        assets.append(preview)
        record["asset"] = _asset(preview)
        if "tiles" in preview:
            record["layout"] = preview["tiles"]
        elif "frames" in preview:
            record["layout"] = (
                f"{preview['frames']} vertical frames, {preview['width']}×{preview['height']} at {preview['fps']} fps"
            )
    created = []
    with game_clips.apply(root, engine, plays, bound) if plays else nullcontext():
        try:
            for preview in assets:
                if root and (new := _publish(root, engine, preview)):
                    created.append(new)
            yield
        except Exception:
            for path, data in reversed(created):
                library.remove_source(path, data)
            raise
