"""Build editable C tracks for sound.h. Composition and timing belong to the game."""

import re

PITCHES = ("C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B")
NOTES = {f"{pitch}{octave}": 1 + index + (octave - 3) * 12
         for octave in range(3, 8) for index, pitch in enumerate(PITCHES)}
NOISE = {"L": 1, "M": 2, "H": 3}
DEFAULTS = (0x92, 0x62, 0x20, 0x91)


def track(channel, notes, *, beat=8, instrument=None, loop=True, transpose=0):
    """Whitespace separates events. A suffix like :6 sets an absolute duration in frames."""
    if type(channel) is not int or not 0 <= channel <= 3:
        raise ValueError("Channels 0,1 pulse, 2 wave, 3 noise")
    if instrument is None:
        instrument = DEFAULTS[channel]
    if type(instrument) is not int or not 0 <= instrument <= 255:
        raise ValueError("Instrument must fit a byte")
    if channel == 2 and instrument not in (32, 64, 96):
        raise ValueError("Wave level must be 0x20, 0x40 or 0x60")
    if type(transpose) is not int or (channel == 3 and transpose):
        raise ValueError("Transpose pitched channels by whole semitones")
    if not isinstance(notes, str) or not notes.strip() or type(beat) is not int or not 1 <= beat <= 255:
        raise ValueError("Supply notes and a default duration of 1–255 frames")
    data = bytearray([instrument])
    for event in notes.upper().split():
        token, sep, length = event.partition(":")
        frames = int(length) if sep and length.isdecimal() else (0 if sep else beat)
        note = 0 if token == "-" else (NOISE if channel == 3 else NOTES).get(token)
        if note is None or not 1 <= frames <= 255:
            raise ValueError(f"Invalid event {event} for channel {channel}")
        if note:
            note += transpose
            if not 1 <= note <= 60:
                raise ValueError("Pitch outside C3–B7")
        data.extend((note, frames))
    data.append(0xFE if loop else 0xFF)
    return bytes(data)


def _array(name, data):
    if not re.fullmatch(r"[a-zA-Z_][a-zA-Z_0-9]*", name):
        raise ValueError("Use a C identifier")
    lines = [", ".join(map(str, data[i:i + 16])) for i in range(0, len(data), 16)]
    return "const uint8_t " + name + "[] = {\n    " + ",\n    ".join(lines) + "\n};\n"


def song(name, parts, *, beat=8, instruments=None, loop=True):
    """Return C definitions. Omit any channel to leave it free for effects."""
    if not parts or not set(instruments or {}) <= set(parts):
        raise ValueError("Supply at least one channel and use its number for its instrument")
    code = ['#include "sound.h"\n']
    voices = ["0"] * 4
    for channel, notes in parts.items():
        data = track(channel, notes, beat=beat, instrument=(instruments or {}).get(channel), loop=loop)
        voices[channel] = f"{name}_ch{channel}"
        code.append("static " + _array(voices[channel], data))
    return "".join(code) + "const uint8_t *const " + name + "[4] = {" + ", ".join(voices) + "};\n"


def effect(name, channel, notes, *, beat=3, instrument=None):
    return '#include "sound.h"\n' + _array(name, track(channel, notes, beat=beat, instrument=instrument, loop=False))
