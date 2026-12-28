"""Short, isolated captures of the selected game. Recording never touches the active player or its saves."""

from __future__ import annotations

import base64
import hashlib
import re
import subprocess
import threading
import zlib
from collections import OrderedDict
from contextlib import contextmanager
from pathlib import Path

from ... import game, library
from ...hermes import host
from .. import pipeline, tuning
from ..plan_fields import StageError
from . import plan_audio
from .draft_art import Picture, invalid

_FRAME = 160 * 144 * 4
_STEP = 5  # 12 native pictures per second
_CACHE = OrderedDict()
_LOCK = threading.Lock()


def _hash(data):
    return hashlib.sha256(data).hexdigest()


def _current(root, bound):
    if not root:
        raise invalid("Play needs a built game. Offer the brief or an original draft first.")
    build = bound.get("lastBuild")
    if not isinstance(build, dict) or not build.get("sources"):
        raise invalid("Build the current sources before capturing play.")
    state = pipeline.rom_state(root, build)
    if state["problem"]:
        raise invalid("Build the current sources before capturing play.")
    return state


def _window(spec):
    match = re.fullmatch(r"(?:play|tune):([0-9]{1,4}):([0-9]{1,3})", spec)
    if match:
        start, frames = map(int, match.groups())
        if start <= 1800 and (frames == 1 or 10 <= frames <= 150):
            return start, frames
    raise ValueError("Use play:start:frames from boot. Start at 0–1800, capture 1 still or 10–150 frames.")


def _source(root, engine, name):
    path = root / tuning.source(name)
    if not library.workspace.allowed(root, engine, str(path), write=True):
        raise ValueError("Use this game's editable source.")
    return path, library.read_source(path)


def _variants(bound, rom, changes):
    request = {
        "op": "guided_variants",
        "profile": host.profile_identity(),
        "stored": bound["session"]["storedId"],
        "review": bound["stages"].get("review", 0),
        "rom": rom,
        "file": changes[0]["file"],
        "original": changes[0]["original"],
        "settings": [entry["settings"] for entry in changes],
    }
    try:
        with host.ensure_broker() as broker:
            response = broker.request(request)
    except (host.BrokerUnavailable, OSError) as error:
        raise invalid("Cannot build the alternative settings right now.") from error
    if not response.get("ok"):
        raise invalid((response.get("denied") or {}).get("message", "The draft build failed."))
    return [base64.b64decode(value, validate=True) for value in response["roms"]]


def _route(start, common, candidate):
    parts = candidate.split()
    if parts and parts[0].startswith("@"):
        marker = parts.pop(0)[1:]
        if not re.fullmatch(r"[0-9]{1,4}", marker) or int(marker) > 1800:
            raise ValueError("Choose a moment from @0 to @1800.")
        start = int(marker)
    return {"input": plan_audio.controls(" ".join([*common, *parts])), "start": start}


def _record(rom, inputs, frames):
    if not game.cartridge.check_bytes(rom)["ok"] or game.cartridge.configuration(rom)["problem"]:
        raise invalid("The candidate is not a playable cartridge.")
    takes = [{**route, "frames": frames, "step": _STEP} for route in inputs]
    count = (frames + _STEP - 1) // _STEP
    size = _FRAME * count
    raw = plan_audio.capture(rom, takes, size * len(takes))
    return [
        Picture(160, 144, raw[i : i + size], count, 12 if count > 1 else 0).check() for i in range(0, len(raw), size)
    ]


def _capture(root, frames, base, values, bound, state, proofs, inputs):
    # A retry can reuse even the alternative builds. Keep only bounded, compressed frames.
    keys = [(root, state["sha256"], bound["lastBuild"]["sources"], base, value) for value in values]
    with _LOCK:
        cached = [_CACHE.get(key) for key in keys]
    pictures = [Picture(160, 144, zlib.decompress(c[0]), c[1], c[2]) if c else None for c in cached]
    missing = [i for i, item in enumerate(cached) if not item]
    same = [i for i in missing if "settings" not in proofs[i] or proofs[i]["original"] == proofs[i]["result"]]
    if same:
        data = library.read_source(Path(state["path"]), game.cartridge.MAX_ROM_BYTES)
        if _hash(data) != state["sha256"]:
            raise invalid("The build changed before the preview.")
        samples = _record(data, [inputs[i] for i in same], frames)
        for index, sample in zip(same, samples, strict=True):
            pictures[index] = sample
    changes = [i for i in missing if i not in same]
    if changes:
        roms = _variants(bound, state["sha256"], [proofs[i] for i in changes])
        for index, rom in zip(changes, roms, strict=True):
            pictures[index] = _record(rom, [inputs[index]], frames)[0]
    for index in missing:
        clip = pictures[index]
        data = zlib.compress(clip.pixels, 1)
        if len(data) <= 512 << 10:
            with _LOCK:
                _CACHE[keys[index]] = (data, clip.frames, clip.fps)
                while len(_CACHE) > 24:
                    _CACHE.popitem(last=False)
    return pictures


def prepare(root, engine, base, values, bound, problems, question):
    """Check every recipe before running any emulator or building variants."""
    state = _current(root, bound)
    proofs = [{"rom": state["sha256"], "sources": bound["lastBuild"]["sources"]} for _ in values]
    inputs = []
    try:
        spec, *args = base.split()
        start, frames = _window(spec)
        tune = spec.startswith("tune:")
        if tune:
            if len(args) < 2:
                raise ValueError("Use tune:start:frames src/file.h NAME,NAME buttons, and one value list per option.")
            name, names, *route = args
            _, data = _source(root, engine, name)
            inputs = [_route(start, route, "")] * len(values)
        for index, (value, proof) in enumerate(zip(values, proofs, strict=True), 1):
            with problems.at(question, index):
                if not value:
                    raise invalid("Supply a real game candidate in Name|effect|candidate.")
                try:
                    if tune:
                        settings = tuning.settings(names, value)
                        result = tuning.adjust(data, settings)
                        proof.update(file=name, original=_hash(data), settings=settings, result=_hash(result))
                    else:
                        inputs.append(_route(start, args, value))
                except ValueError as error:
                    raise invalid(str(error)) from error
    except (ValueError, OSError) as error:
        raise invalid(f"Cannot compare these settings. {error}") from error

    def capture():
        try:
            pictures = _capture(root, frames, base, values, bound, state, proofs, inputs)
        except (ValueError, OSError, subprocess.TimeoutExpired) as error:
            raise invalid(f"Cannot compare these settings. {error}") from error
        if _current(root, bound) != state:
            raise invalid("The game changed while recording. Capture its current build.")
        return pictures

    return capture, proofs


@contextmanager
def apply(root, engine, plays, bound):
    """Validate the whole batch before the first write. Roll back if accepting the decision fails."""
    try:
        sha = _current(root, bound)["sha256"]
        updates = {}
        for proof in plays:
            if sha != proof["rom"] or bound["lastBuild"]["sources"] != proof["sources"]:
                raise ValueError
            if "settings" in proof:
                path, data = _source(root, engine, proof["file"])
                updated = tuning.adjust(data, proof["settings"])
                if _hash(data) != proof["original"] or _hash(updated) != proof["result"]:
                    raise ValueError
                if path in updates:
                    updated = tuning.adjust(updates[path][1], proof["settings"])
                updates[path] = (data, updated)
    except (OSError, ValueError, StageError) as error:
        raise StageError("STALE", "The game changed. Ask for new gameplay choices.") from error
    applied = []
    try:
        for path, (data, updated) in updates.items():
            if updated != data:
                try:
                    library.write_source(path, updated, hashlib.sha256(data).digest())
                except (OSError, ValueError) as error:
                    raise StageError("STALE", "The game changed. Ask for new gameplay choices.") from error
                applied.append(path)
        yield
    except Exception:
        for path in reversed(applied):
            data, updated = updates[path]
            library.write_source(path, data, hashlib.sha256(updated).digest())
        raise
