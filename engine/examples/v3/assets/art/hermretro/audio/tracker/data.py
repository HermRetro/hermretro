"""Bank-local data for the four hardware lanes. Each row is three hUGEDriver bytes."""

from dataclasses import dataclass

from ..instruments import SongError


@dataclass(frozen=True)
class Voice:
    registers: bytes
    mask: int
    table: bytes = b""


@dataclass(frozen=True)
class Track:
    tempo: int
    orders: tuple
    patterns: dict
    voices: tuple
    waves: bytes
    warnings: tuple = ()

    def check(self):
        count = len(self.orders[0])
        if not 1 <= count <= 127 or any(len(channel) != count for channel in self.orders):
            raise SongError("Use 1–127 pattern orders of equal length on all four channels")
        if not 1 <= self.tempo <= 255:
            raise SongError("Use 1–255 ticks per row")
        for key in {key for channel in self.orders for key in channel}:
            if key not in self.patterns:
                raise SongError(f"Order refers to missing pattern {key}")
            check_jumps(self.patterns[key], count)
        for group in self.voices:
            if len(group) > 15:
                raise SongError("Use up to 15 instruments per type")
            for voice in group:
                check_jumps(voice.table, count)


def check_jumps(data, count):
    # B and D take one-based destinations. Zero leaves the usual advance in place.
    for i in range(0, len(data), 3):
        effect, target = data[i + 1] & 15, data[i + 2]
        if effect == 11 and target > count:
            raise SongError(f"Position jump {target} is outside the {count} orders")
        if effect == 13 and target > 64:
            raise SongError(f"Pattern break {target} is outside the 64 rows")


def row(note, instrument, effect, param, *, table=False):
    if note != 90 and not 0 <= note < 72:
        raise SongError(f"Invalid tracker note {note}")
    if not 0 <= instrument <= (31 if table else 15):
        raise SongError(f"Invalid {'table jump' if table else 'instrument'} {instrument}")
    if not 0 <= effect <= 15:
        raise SongError(f"Invalid tracker effect {effect}")
    return bytes((note | ((instrument & 16) << 3), ((instrument & 15) << 4) | effect, param))
