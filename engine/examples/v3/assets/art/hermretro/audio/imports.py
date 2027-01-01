"""Bounded reads and conversion into the same banked streams as authored effects."""

from dataclasses import dataclass
from pathlib import Path
import zlib

from ..compiler.contract import number
from . import effects
from .encoding import tokens
from .instruments import PARTS, SongError
from .streams import Track, period
from .vgm import read_vgm

MAX_BYTES = 256 * 1024
MAX_FRAMES = 3600


@dataclass(frozen=True)
class Group:
    parts: dict
    frames: int
    rank: int
    origin: str
    stereo: bool = False
    layers: dict | None = None

    def vary(self, words, priority):
        if self.layers is None:
            raise SongError("Vary an authored effect. Imported register streams have no editable steps.")
        layers = {part: effects.vary(steps, words) for part, steps in self.layers.items()}
        return _compose(layers, self.rank if priority is None else priority)


def _compose(layers, rank):
    parts = {}
    frames = 0
    for part, steps in layers.items():
        block, end = effects.render(part, steps)
        parts[part] = block
        frames = max(frames, end)
    return Group(parts, frames, rank, "layers", layers=layers)


def layered(patterns, rank):
    number(rank, 0, 255, "priority")
    if not patterns or any(part not in PARTS for part in patterns):
        raise SongError("Use one to four effect layers keyed by p1, p2, w or n")
    layers = {}
    for part, text in patterns.items():
        if not isinstance(text, str):
            raise SongError(f"{part}: give a sound effect pattern")
        table = {}
        effects.effect(table, f"layer {part} = {text}")
        layers[part] = table["layer"][1]
    return _compose(layers, rank)


class Frames:
    """Keep effect writes separate by voice. Only a channel's own pan bits may change."""

    def __init__(self):
        self.parts = {}
        self.pan = {}
        self.stereo = False

    def add(self, part, frame, writes):
        if frame < 0 or frame > MAX_FRAMES:
            raise SongError("Trim the effect to 3600 frames or less")
        if part not in self.parts:
            self.parts[part] = Track(PARTS[part])
            if frame:
                self.parts[part].off(0)
        self.parts[part].put(frame, writes)

    def route(self, part, frame, speakers):
        mask = 1 << PARTS[part]
        both = mask | (mask << 4)
        value = speakers & both
        if self.pan.get(part, both) != value:
            self.stereo = True
            self.add(part, frame, ("pan", mask, value))
            self.pan[part] = value

    def finish(self, end, rank, origin):
        if not self.parts or end <= 0:
            raise SongError("Empty sound effect")
        if end > MAX_FRAMES:
            raise SongError("Trim the effect to 3600 frames or less")
        parts = {}
        for part, track in self.parts.items():
            self.route(part, end, 255)
            if part == "p1":
                track.put(end, {0: 0, 2: 8, 4: 128})
            else:
                track.off(end)
            parts[part] = tokens(track.w, 0, end + 1)
        return Group(parts, end, rank, origin, self.stereo)


def _hammer(data, slot, frames):
    if len(data) < 0x4000:
        raise SongError("Truncated FX Hammer bank")
    number(slot, 0, 59, "FX Hammer slot")
    mask = data[0x300 + slot]
    if not mask:
        raise SongError(f"Empty FX Hammer slot {slot}")
    # GB Studio's FX Hammer player counts four VBlanks per tick. Six
    # periods in its legacy table round down relative to equal temperament.
    tuning = {1: -1, 2: -1, 7: -1, 9: -2, 24: -1, 61: -1}
    offset = 0x400 + slot * 256
    frame = 0
    for row in range(32):
        start = offset + row * 8
        duration, pan, env, duty, note, noise, level, shift = data[start : start + 8]
        if not duration:
            break
        where = f"FX Hammer slot {slot}, row {row}"
        if (pan and not mask & 0xF0) or (noise and not mask & 0x0F):
            raise SongError(f"{where}: channel missing from the bank header")
        if pan & ~0x22 or noise & ~0x88:
            raise SongError(f"{where}: invalid stereo routing")
        if mask & 0xF0:
            frames.route("p2", frame, pan or 0x22)
        if mask & 0x0F:
            frames.route("n", frame, noise or 0x88)
        if pan:
            n = (note - 0x40) // 2
            if not 0 <= n < 72:
                raise SongError(f"{where}: pulse pitch outside the 72-note range")
            freq = period(36 + n, False) + tuning.get(n, 0)
            frames.add("p2", frame, {1: duty, 2: env, 3: freq & 255, 4: 128 | (freq >> 8)})
        if noise:
            frames.add("n", frame, {1: 0x2A, 2: level, 3: shift, 4: 128})
        frame += 4 * duration
    return frame


def _data(source):
    if isinstance(source, bytes):
        data = source
    else:
        with Path(source).open("rb") as stream:
            data = stream.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise SongError("Effects take up to 256 KiB")
    if data.startswith(b"\x1f\x8b"):
        decoder = zlib.decompressobj(16 + zlib.MAX_WBITS)
        try:
            data = decoder.decompress(data, MAX_BYTES + 1)
        except zlib.error as error:
            raise SongError("Damaged VGZ data") from error
        if not decoder.eof or decoder.unused_data or len(data) > MAX_BYTES:
            raise SongError("Use one complete VGZ stream up to 256 KiB decoded")
    return data


def read_effect(source, slot, rank):
    number(rank, 0, 255, "priority")
    frames = Frames()
    try:
        data = _data(source)
        if data[9:18] == b"FX HAMMER":
            return frames.finish(_hammer(data, slot, frames), rank, "fxhammer")
        if slot is not None:
            raise SongError("Specify a slot only for FX Hammer")
        if data.startswith(b"Vgm "):
            return frames.finish(read_vgm(data, frames, MAX_FRAMES), rank, "vgm")
        raise SongError("Use a Game Boy VGM/VGZ or an FX Hammer bank with slot=0..59")
    except (ValueError, OSError) as error:
        label = "Effect" if isinstance(source, bytes) else source
        raise SongError(f"{label}: {error}") from error
