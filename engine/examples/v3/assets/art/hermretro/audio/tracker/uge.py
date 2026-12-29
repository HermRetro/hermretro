"""Decode hUGETracker versions 0–6. Only pattern, instrument and wave data cross into C."""

import struct

from ..instruments import SongError
from .data import Track, Voice, row


class Reader:
    def __init__(self, data):
        self.data = memoryview(data)
        self.at = 0

    def take(self, size):
        start = self.at
        self.at += size
        if self.at > len(self.data):
            raise SongError(f"Truncated UGE at byte {start}")
        return self.data[start : self.at]

    def read(self, layout):
        fmt = struct.Struct("<" + layout)
        return fmt.unpack(self.take(fmt.size))

    def word(self):
        return int.from_bytes(self.take(4), "little")


def instrument(file, version):
    kind = file.word()
    if kind > 2:
        raise SongError(f"Invalid UGE instrument type {kind}")
    file.take(256)  # Pascal string, including its length
    length, timed, volume, direction, step, period, sign, shift, duty, level, wave = file.read("IBBIBIIIBII")
    table = b""
    macro = ()
    if version >= 6:
        narrow, enabled = file.read("IB")
        cells = file.take(64 * 17)
        if enabled:
            data = bytearray()
            for i, (note, jump, effect, param) in enumerate(struct.iter_unpack("<I4xIIB", cells[: 32 * 17])):
                data.extend(row(note, 1 if i == 31 else jump, effect, param, table=True))
            table = bytes(data)
    else:
        (narrow,) = file.read("4xI4x")
        if version >= 4:
            macro = file.read("6b")
    length = length if timed else 0
    gate = 64 if timed else 0
    envelope = min(volume, 15) << 4
    if step and step != 8:
        envelope |= (step & 7) | (0 if direction else 8)
    if kind == 0:
        sweep = ((period & 7) << 4) | (8 if sign and shift else 0) | (shift & 7)
        regs = bytes((sweep, ((duty & 3) << 6) | (length & 63), envelope))
        return kind, Voice(regs, 128 | gate, table), ()
    if kind == 1:
        if wave > 15 or level > 3:
            raise SongError("UGE needs wave index 0–15 and level 0–3")
        regs = bytes((length & 255, level << 5, wave))
        return kind, Voice(regs, 128 | gate, table), ()
    mask = (length & 63) | gate | (128 if narrow else 0)
    return kind, Voice(bytes((envelope,)), mask, table), macro


def legacy_noise(voice, macro, tempo):
    # Old noise macros adjust pitch after the first tick, then hold the final value.
    end = min(tempo, 7)
    data = bytearray()
    for i in range(32):
        note = macro[i - 1] + 36 if 1 <= i <= 6 else 90
        jump = end if i + 1 == end else (1 if i == 31 else 0)
        data.extend(row(note, jump, 0, 0, table=True))
    return Voice(voice.registers, voice.mask, bytes(data))


def read(data):
    file = Reader(data)
    version = file.word()
    if version > 6:
        raise SongError(f"Unsupported UGE version {version}. Export a version 0–6 file.")
    file.take(3 * 256)
    instruments = [instrument(file, version) for _ in range(15 if version < 3 else 45)]
    waves = bytearray()
    for _ in range(16):
        samples = file.take(32)
        if max(samples) > 15:
            raise SongError("UGE wave samples must be four-bit values")
        waves.extend((a << 4) | b for a, b in zip(samples[::2], samples[1::2], strict=True))
        if version < 3:
            file.take(1)
    tempo = file.word()
    if version >= 6:
        file.take(5)  # Tracker preview timer. GB Studio uses the console's 64 Hz music clock.
    voices = ([], [], [])
    for kind, voice, macro in instruments:
        voices[kind].append(legacy_noise(voice, macro, tempo) if macro else voice)
    count = file.word()
    layout = struct.Struct("<ii4xiB" if version >= 6 else "<iiiB")
    if count * 64 * layout.size > len(data) - file.at:
        raise SongError("Truncated UGE pattern table")
    patterns = {}
    for i in range(count):
        key = file.word() if version >= 5 else i
        if version == 5 and key in patterns:
            key = i  # Early v5 writers repeated the ID instead of incrementing it.
        if key in patterns:
            raise SongError(f"Duplicate pattern {key}")
        cells = layout.iter_unpack(file.take(layout.size * 64))
        patterns[key] = b"".join(row(*cell) for cell in cells)
    orders = []
    for _ in range(4):
        count = file.word()
        if not 2 <= count <= 128:
            raise SongError("Use 1–127 pattern orders on each UGE channel")
        orders.append(file.read(f"{count}I")[:-1])  # Each column ends with an extra word.
    # Trailing routine source is deliberately ignored. Cue 6xy dispatches into the game.
    return Track(tempo, tuple(orders), patterns, voices, bytes(waves))
