"""Translate the built-in sound event and selected data-only effect resources."""

from io import BytesIO
from pathlib import PurePosixPath

from ...audio.imports import Frames
from ...compiler.contract import number
from .catalog import string, symbol
from .values import literal

RANKS = {"low": 1, "medium": 2, "high": 3}


def _basic(kind, args, priority):
    length = literal(args.get("duration", 0.5), fraction=True)
    if not 0 < length <= 60:
        raise ValueError("Use a sound duration from one frame up to 60 seconds")
    duration = max(1, int(60 * length + 0.5))
    frames = Frames()
    if kind == "tone":
        freq = number(args.get("frequency", 200), 1, 65535, "frequency")
        period = min(2047, max(0, round(2048 - 131072 / freq)))
        frames.add("p1", 0, {0: 0, 1: 1, 2: 240, 3: period & 255, 4: 128 | (period >> 8)})
    else:
        pitch = number(args.get("pitch", 4), 1, 8, "pitch") if kind == "beep" else None
        frames.add("n", 0, {1: 1, 2: 0xF2, 3: 0x28 | (8 - pitch) if pitch else 0x13, 4: 0xC0 if pitch else 0x80})
    return frames.finish(duration, priority, kind)


class SoundEvents:
    def __init__(self, catalog, audio):
        self.catalog = catalog
        self.audio = audio
        self.loaded = {}

    def play(self, args):
        name, length = self.effect(args)
        steps = [("do", self.audio.effect(name))]
        if length and args.get("wait"):
            steps.append(("wait", length))
        return steps

    def voice(self, ui, args):
        if not args.get("type") or args["type"] == "none":
            return ui.voice()
        name, _ = self.effect(args)
        return ui.voice(name)

    def effect(self, args):
        if "soundId" in args and "type" not in args:
            self.catalog.diag.note("Sound events without type use beep. Put the source effect ID in type to select it.")
        kind = string(args.get("type", "beep"), "sound")
        priority = string(args.get("priority", "medium"), "priority")
        if priority not in RANKS:
            raise ValueError("Use low, medium or high sound priority")
        rank = RANKS[priority]
        if kind in ("beep", "tone", "crash"):
            group = _basic(kind, args, rank)
            key = (kind, rank, group.frames, tuple(group.parts.values()))
            name = symbol("sound", key, kind)
            if key not in self.loaded:
                self.audio.register_effect(name, group)
                self.loaded[key] = name
            return self.loaded[key], group.frames
        row = self.catalog.get("sound", kind)
        path = self.catalog.paths["sound", kind].removesuffix(".gbsres")
        suffix = PurePosixPath(path).suffix.lower()
        if suffix not in (".wav", ".sav", ".vgm", ".vgz") or not self.catalog.files.get(path):
            raise ValueError(f"Missing sound file beside {path}.gbsres")
        slot = number(args.get("effect", 0), 0, 59, "effect number") if suffix == ".sav" else None
        key = (kind, rank, slot)
        if key not in self.loaded:
            if len(self.loaded) >= 255:
                raise ValueError("Keep at most 255 distinct sound definitions")
            data = self.catalog.files[path]
            name = symbol("sound", key, row.get("name") or "effect")
            if suffix == ".wav":
                self.audio.sample(name, BytesIO(data), priority=rank)
            else:
                self.audio.load_effect(name, data, slot=slot, priority=rank)
            self.loaded[key] = name
        return self.loaded[key], None
