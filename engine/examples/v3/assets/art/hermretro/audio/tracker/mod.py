"""Translate a four-channel Game Boy ProTracker module into the common cartridge format."""

from dataclasses import dataclass

from ..instruments import SongError
from . import gbt
from .data import Track, row

SIGNATURES = {b"M.K.", b"M!K!", b"4CHN", b"FLT4"}


@dataclass
class Cell:
    note: int
    slot: int
    effect: int
    param: int

    def encode(self):
        return row(self.note, self.slot, self.effect, self.param)


def effect(code, value, omitted):
    if code in (11, 13):
        if code == 13 and value > 63 and value <= 0x63 and (value & 15) <= 9:
            # In particular, a BCD jump to row 63 must not index beyond the pattern.
            value = (value >> 4) * 10 + (value & 15)
        if value >= (64 if code == 13 else 127):
            raise SongError("MOD position or row jump exceeds cartridge bounds")
        return code, value + 1
    if code == 12:
        return (12, min(value, 64) * 15 // 64) if value else (14, 0)
    if code == 14 and value >> 4 in (12, 13):
        return (14 if value >> 4 == 12 else 7), value & 15
    if code in (5, 6, 7, 8, 9, 14):
        omitted.add(f"{code:X}")
        return 0, 0
    return code, value


def cell(raw, lane, omitted):
    high, low, op, value = raw
    period = (high & 15) * 256 + low
    slot = (high & 0xF0) | (op >> 4)
    if slot > 31:
        raise SongError("MOD instrument index exceeds 31")
    code, param = effect(op & 15, value, omitted)
    if lane == 3:
        return Cell(gbt.drum(period, slot), 2 if slot else 0, code, param)
    return Cell(gbt.NOTES.get(period, 0) if period else 90, min(slot, 15), code, param)


def scale(speed, convert, bpm=125):
    factor = 150 if convert else 125
    return (2 * speed * factor + bpm) // (2 * bpm)


def positions(order, patterns):
    """Walk playback order once. A repeated order/row pair completes a loop."""
    position = index = 0
    visited = set()
    adjusted = set()
    while position < len(order) and (position, index) not in visited:
        visited.add((position, index))
        where = order[position], index
        cells = patterns[order[position]][index]
        yield cells, where not in adjusted
        adjusted.add(where)
        target, step = position, index + 1
        for item in cells:
            if item.effect == 11:
                target, step = item.param - 1, 0
            elif item.effect == 13:
                target = position + 1
                step = min((item.param >> 4) * 10 + (item.param & 15), 63) - 1
        if step >= 64:
            target += 1
            step = 0
        position, index = target, step


def correct(order, patterns, convert):
    # A pattern may play more than once, with a different preceding instrument
    # and speed. Scale each stored effect once and carry live state on every visit.
    base, bpm = 6, 125
    speed = scale(base, convert)
    notes, slots, pitches = [24] * 4, [1] * 4, [0] * 4
    for cells, first in positions(order, patterns):
        for i, item in enumerate(cells):
            if item.effect == 15:
                if first:
                    if item.param >= 32:
                        bpm = item.param
                    else:
                        base = item.param
                    item.param = scale(base, convert, bpm)
                speed = item.param
            if item.effect == 12:
                item.slot = item.slot or slots[i]
                if item.note == 90:
                    item.note = notes[i]
            if item.note != 90:
                notes[i] = item.note
                pitches[i] = gbt.FREQUENCIES[item.note]
            if item.slot:
                slots[i] = item.slot
        ticks = max(1, speed - 1)
        for i, item in enumerate(cells):
            if item.effect not in (1, 2):
                continue
            delta = 1 if item.effect == 1 else -1
            if first:
                room = (2047 - pitches[i]) if delta > 0 else pitches[i]
                step = scale(item.param, convert)
                if step * ticks >= room:
                    step = max(0, room // ticks)
                    if not step:
                        item.effect = 0
                item.param = min(255, step)
            pitches[i] += delta * ticks * item.param


def read(data, convert=True):
    if len(data) < 1084 or data[1080:1084] not in SIGNATURES:
        raise SongError("Use a four-channel MOD with 31 instrument slots")
    length = data[950]
    if not 1 <= length <= 127:
        raise SongError("Use 1–127 orders for MOD playback on cartridge")
    order = data[952 : 952 + length]
    if 1084 + 1024 * (max(order) + 1) > len(data):
        raise SongError("Truncated MOD pattern table")
    patterns = {}
    omitted = set()
    for key in sorted(set(order)):
        rows = []
        for i in range(64):
            offset = 1084 + 1024 * key + 16 * i
            rows.append(
                [cell(data[at : at + 4], lane, omitted) for lane, at in enumerate(range(offset, offset + 16, 4))]
            )
        patterns[key] = rows
    correct(order, patterns, convert)
    blocks = {
        (key, lane): b"".join(cells[lane].encode() for cells in rows)
        for key, rows in patterns.items()
        for lane in range(4)
    }
    orders = tuple(tuple((key, lane) for key in order) for lane in range(4))
    warnings = ["MOD uses Game Boy instruments. Sample PCM is not loaded."]
    if omitted:
        warnings.append("Ignored unsupported MOD effects: " + ", ".join(sorted(omitted)))
    return Track(scale(6, convert), orders, blocks, gbt.instruments(), gbt.WAVES, tuple(warnings))
