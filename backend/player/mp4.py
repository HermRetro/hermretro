"""Makes an ordinary MP4 of a recording as Chromium writes it: a header, then a fragment every second or so. Played as
it is written, macOS lets sound and picture drift apart by seconds a minute.

No sample moves. A full index goes after the fragments, then the start of the header becomes the start of one media box
that covers them all. A temporary record after the index lets a retry repeat even a partly written header.
"""

from __future__ import annotations

import os
import struct
from itertools import groupby

NOT_A_KEY_FRAME = 0x10000
FROM_FRAGMENT_WITH_FLAGS = 0x20020
FIRST_FLAGS = 0x4
OFFSET_LENGTHS_SIZES = 0x301
NOTHING = 0xFFFFFFFF
NORMAL_SPEED = 0x10000
PENDING = struct.Struct(">8sQQ")


class Unsupported(ValueError):
    """Laid out in a way Chromium does not write. The file is left as it was."""


def _file_box(stream, at: int, end: int) -> tuple[bytes, int, int] | None:
    """The name, body and end of the box at ``at``. None when the file ends before the box does."""
    stream.seek(at)
    size, name = struct.unpack(">I4s", stream.read(8).ljust(8, b"\0"))
    body = at + 8
    if size == 1:
        size, body = struct.unpack(">Q", stream.read(8).ljust(8, b"\0"))[0], at + 16
    return (name, body, at + size) if body <= at + size <= end else None


def _boxes(data: bytes):
    at = 0
    while at < len(data):
        size, name = struct.unpack_from(">I4s", data, at)
        if not 8 <= size <= len(data) - at:
            raise Unsupported("A box ends outside the one it is in.")
        yield name, data[at + 8 : at + size]
        at += size


def _box(name: bytes, *parts: bytes) -> bytes:
    body = b"".join(parts)
    return struct.pack(">I4s", len(body) + 8, name) + body


def _table(name: bytes, rows: list[tuple[int, ...]], *before: int) -> bytes:
    numbers = [number for row in rows for number in row]
    return _box(name, struct.pack(f">{len(before) + 2 + len(numbers)}I", 0, *before, len(rows), *numbers))


def _changed(name: bytes, body: bytes, changes: dict) -> bytes:
    return _box(name, *(changes[part](data) if part in changes else _box(part, data) for part, data in _boxes(body)))


def _timed(name: bytes, body: bytes, at: int, length: int) -> bytes:
    if body[:1] != b"\x01" or len(body) < at + 8:
        raise Unsupported("A header has no 64-bit duration.")
    return _box(name, body[:at], struct.pack(">Q", length), body[at + 8 :])


def _fragment(data: bytes):
    for part, body in _boxes(data):
        if part == b"traf":
            fields = list(_boxes(body))
            if sum(name == b"trun" for name, _ in fields) != 1:
                raise Unsupported("Expected one sample run per track fragment.")
            yield dict(fields)


class _Track:
    def __init__(self, trak: bytes):
        parts = dict(_boxes(trak))
        self.edited = b"edts" in parts
        media = dict(_boxes(parts[b"mdia"]))
        self.trak = trak
        self.number = struct.unpack_from(">I", parts[b"tkhd"], 20)[0]
        self.timescale = struct.unpack_from(">I", media[b"mdhd"], 20)[0]
        self.video = media[b"hdlr"][8:12] == b"vide"
        self.lengths, self.sizes, self.keys, self.chunks = [], [], [], []
        self.start = self.end = 0

    @property
    def starts_at(self) -> float:
        return self.start / self.timescale

    def add(self, fragment: int, parts: dict[bytes, bytes], media_start: int, media_end: int) -> None:
        layout, _, flags = struct.unpack(">3I", parts[b"tfhd"])
        listed, count, offset = struct.unpack_from(">IIi", parts[b"trun"])
        first = listed & FIRST_FLAGS
        if (
            layout != FROM_FRAGMENT_WITH_FLAGS
            or listed & 0xFFFFFF ^ first != OFFSET_LENGTHS_SIZES
            or parts[b"tfdt"][:1] != b"\x01"
            or len(parts[b"trun"]) != 12 + first + count * 8
        ):
            raise Unsupported("A fragment is described another way.")
        if not count:
            # Chromium uses time zero for an empty run, even in the middle of a recording.
            return
        samples = struct.unpack_from(f">{2 * count}I", parts[b"trun"], 12 + first)
        start = fragment + offset
        if start < media_start or start + sum(samples[1::2]) > media_end:
            raise Unsupported("Samples fall outside the following media box.")
        if first:
            flags = struct.unpack_from(">I", parts[b"trun"], 12)[0]
        if not flags & NOT_A_KEY_FRAME:
            self.keys.append((len(self.sizes) + 1,))
        self._reach(struct.unpack_from(">Q", parts[b"tfdt"], 4)[0])
        self.lengths += samples[::2]
        self.sizes += samples[1::2]
        self.end += sum(samples[::2])
        self.chunks.append((start, count))

    def _reach(self, at: int) -> None:
        """Chromium guesses how long the last sample of a fragment lasts. It lasts until the next fragment."""
        if self.lengths:
            self.lengths[-1] += at - self.end
            if self.lengths[-1] < 0:
                raise Unsupported("A fragment starts before the previous sample.")
        else:
            self.start = at
        self.end = at

    def finish(self) -> None:
        """The last fragment has no next start. Use the preceding sample's duration."""
        self.lengths[-1:] = self.lengths[-2:-1] or self.lengths[-1:]
        self.length = sum(self.lengths)

    def indexed(self, clock: int, start_at: float, last_seconds: int | None) -> tuple[int, bytes]:
        """How long the track lasts by the file's ``clock``, and its header with every sample listed."""
        wait = self.starts_at - start_at
        skipped = max(0, round(-wait * self.timescale))
        delay = max(0, round(wait * clock))
        played = round((self.length - skipped) / self.timescale * clock)
        if last_seconds is not None:
            played = min(played, last_seconds * clock - delay)
            if played <= 0:
                return 0, b""
        edits = [(played, skipped, NORMAL_SPEED)]
        if delay:
            edits.insert(0, (delay, NOTHING, NORMAL_SPEED))
        lasting = sum(edit[0] for edit in edits)
        runs, chunk = [], 1
        for count, same in groupby(count for _, count in self.chunks):
            runs.append((chunk, count, 1))
            chunk += len(list(same))
        tables = [
            _table(b"stts", [(len(list(same)), length) for length, same in groupby(self.lengths)]),
            _table(b"stss", self.keys) if self.video else b"",
            _table(b"stsc", runs),
            _table(b"stsz", [(size,) for size in self.sizes], 0),
            _table(b"stco", [(offset,) for offset, _ in self.chunks]),
        ]

        def samples(body):
            return _box(b"stbl", _box(b"stsd", dict(_boxes(body))[b"stsd"]), *tables)

        def media(body):
            return _changed(
                b"mdia",
                body,
                {
                    b"mdhd": lambda data: _timed(b"mdhd", data, 24, self.length),
                    b"minf": lambda data: _changed(b"minf", data, {b"stbl": samples}),
                },
            )

        def header(body):
            return _timed(b"tkhd", body, 28, lasting) + _box(b"edts", _table(b"elst", edits))

        return lasting, _changed(b"trak", self.trak, {b"tkhd": header, b"mdia": media})


def _index(movie: bytes, tracks: list[_Track], last_seconds: int | None, sound_delay: float) -> bytes:
    clock = struct.unpack_from(">I", movie, 20)[0]
    if not tracks or not clock or not all(track.timescale for track in tracks):
        raise Unsupported("No timed samples.")
    for track in tracks:
        track.finish()
    picture = next((track for track in tracks if track.video), tracks[0])
    picture_at = picture.starts_at
    if last_seconds is not None:
        # Start both tracks at the same instant, keeping the key frame needed to decode the first visible picture.
        picture_at += max(0, picture.length / picture.timescale - last_seconds)
    # A delayed sound starts playback that much earlier in its source, also at a replay cutoff.
    sound_at = picture_at - sound_delay if picture.video else picture_at
    indexed = [track.indexed(clock, picture_at if track.video else sound_at, last_seconds) for track in tracks]
    return _box(b"moov", _timed(b"mvhd", movie, 24, max(lasting for lasting, _ in indexed)), *(t for _, t in indexed))


def _write(stream, data: bytes) -> None:
    if stream.write(data) != len(data):
        raise OSError("Could not write the whole MP4 index.")
    stream.flush()


def _commit(stream, header: int, end: int, size: int) -> None:
    stream.seek(header)
    _write(stream, struct.pack(">I4sQ", 1, b"mdat", end - header))
    stream.truncate(size)


def _resume(stream, size: int) -> bool:
    """Only a complete index, between the original media and our pending record, can replace a damaged header."""
    final = size - PENDING.size
    if final < 0:
        return False
    stream.seek(final)
    marker, header, end = PENDING.unpack(stream.read(PENDING.size))
    if marker != b"hr-index" or not 0 < header < end < final or end - header < 16:
        return False
    first = _file_box(stream, 0, header)
    if not first or first[0] != b"ftyp" or first[2] != header:
        return False
    if _file_box(stream, end, final) != (b"moov", end + 8, final):
        return False
    _commit(stream, header, end, final)
    return True


def make_ordinary(stream, *, last_seconds: int | None = None, sound_delay: float = 0, reserve_growth=None) -> bool:
    """Keep whole fragments and optionally play only the last seconds. Return whether there is anything to play.
    ``sound_delay`` shifts playback of the sound by that many seconds. An ordinary MP4 stays as it is."""
    size = stream.seek(0, os.SEEK_END)
    if _resume(stream, size):
        return True
    at = header = end = 0
    movie, tracks = None, {}
    try:
        while box := _file_box(stream, at, size):
            name, body, after = box
            stream.seek(body)
            if name == b"moov" and movie is None:
                parts = list(_boxes(stream.read(after - body)))
                if b"mvex" not in dict(parts):
                    return True
                header, movie = at, dict(parts)[b"mvhd"]
                tracks = {track.number: track for track in (_Track(data) for part, data in parts if part == b"trak")}
            elif name == b"moof":
                fragment = _fragment(stream.read(after - body))
                media = _file_box(stream, after, size)
                if media is None:
                    break
                if media[0] != b"mdat":
                    raise Unsupported("A fragment has no media box.")
                for parts in fragment:
                    tracks[struct.unpack_from(">I", parts[b"tfhd"], 4)[0]].add(at, parts, media[1], media[2])
                after = end = media[2]
            at = after
        recorded = [track for track in tracks.values() if track.sizes]
        if not recorded:
            return False
        if any(track.edited for track in tracks.values()):
            raise Unsupported("The track already has an edit list.")
        index = _index(movie, recorded, last_seconds, sound_delay)
    except (KeyError, struct.error) as error:
        raise Unsupported("A part is missing or too large.") from error
    growth = end + len(index) + PENDING.size - size
    if reserve_growth is not None and growth > 0:
        reserve_growth(growth)
    stream.truncate(end)
    stream.seek(end)
    _write(stream, index + PENDING.pack(b"hr-index", header, end))
    _commit(stream, header, end, end + len(index))
    return True
