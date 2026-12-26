"""A recording laid out as Chromium 152 writes it, and a reader of ordinary MP4s."""

import struct
from itertools import pairwise
from types import SimpleNamespace

PICTURE_CLOCK, SOUND_CLOCK = 30_000, 48_000
GUESSED_PICTURE, GUESSED_SOUND = 999, 1008
KEY_FRAME, NO_KEY_FRAME = 0x2000000, 0x1010000


def box(name, *parts):
    body = b"".join(parts)
    return struct.pack(">I4s", 8 + len(body), name) + body


def numbers(*values):
    return struct.pack(f">{len(values)}I", *values)


def _trak(number, handler, clock, media_header, entry):
    empty = [box(name, numbers(0, 0)) for name in (b"stsc", b"stts")]
    tables = [*empty, box(b"stsz", numbers(0, 0, 0)), box(b"stco", numbers(0, 0)), box(b"stsd", numbers(0, 1), entry)]
    return box(
        b"trak",
        box(b"tkhd", struct.pack(">IQQIIQ60x", 0x01000003, 0, 0, number, 0, 0)),
        box(
            b"mdia",
            box(b"mdhd", struct.pack(">IQQIQ4x", 0x01000000, 0, 0, clock, 0)),
            box(b"hdlr", struct.pack(">II4s12xx", 0, 0, handler)),
            box(b"minf", media_header, box(b"dinf"), box(b"stbl", *tables)),
        ),
    )


HEADER = box(b"ftyp", b"isom", numbers(512), b"isomiso6iso2avc1mp41") + box(
    b"moov",
    box(b"mvhd", struct.pack(">IQQIQ80x", 0x01000000, 0, 0, 1000, 0)),
    _trak(1, b"vide", PICTURE_CLOCK, box(b"vmhd", numbers(1, 0, 0)), box(b"avc1", b"picture")),
    _trak(
        2,
        b"soun",
        SOUND_CLOCK,
        box(b"smhd", numbers(0, 0)),
        box(b"Opus", bytes(28), box(b"dOps", struct.pack(">BBHIhB", 0, 2, 3840, SOUND_CLOCK, 0, 0))),
    ),
    box(b"mvex", box(b"trex", numbers(0, 1, 1, 0, 0, 0)), box(b"trex", numbers(0, 2, 1, 0, 0, 0))),
)


def fragment(pictures, sounds, *, listed=0x305, first=KEY_FRAME, runs_per_picture=1):
    """``pictures`` and ``sounds``: the time of the first sample, then each sample's length and bytes."""

    def runs(offset):
        yield box(
            b"traf",
            box(b"tfhd", numbers(0x20020, 1, NO_KEY_FRAME)),
            box(b"tfdt", struct.pack(">IQ", 0x01000000, pictures[0])),
            box(b"trun", numbers(0x01000000 | listed, len(pictures) - 1, offset, first), _listed(pictures))
            * runs_per_picture,
        )
        if sounds:
            yield box(
                b"traf",
                box(b"tfhd", numbers(0x20020, 2, KEY_FRAME)),
                box(b"tfdt", struct.pack(">IQ", 0x01000000, sounds[0])),
                box(b"trun", numbers(0x01000301, len(sounds) - 1, offset + _size(pictures)), _listed(sounds)),
            )

    size = len(box(b"moof", box(b"mfhd", numbers(0, 1)), *runs(0)))
    moof = box(b"moof", box(b"mfhd", numbers(0, 1)), *runs(size + 8))
    return moof + box(b"mdat", *(data for _, data in [*pictures[1:], *sounds[1:]]))


def _size(samples):
    return sum(len(data) for _, data in samples[1:])


def _listed(samples):
    return b"".join(numbers(length, len(data)) for length, data in samples[1:])


def recording(fragments, *, start=0.0, sound_after=0.0):
    """Three pictures and two sounds a fragment, 500 and 2880 ticks apart, the last of each with a guessed length."""
    data = HEADER
    for n in range(fragments):
        first, heard = round(start * PICTURE_CLOCK) + 1500 * n, round((start + sound_after) * SOUND_CLOCK) + 5760 * n
        pictures = [(500, b"picture %d a" % n), (500, b"picture %d bc" % n), (GUESSED_PICTURE, b"picture %d def" % n)]
        data += fragment([first, *pictures], [heard, (2880, b"sound %d a" % n), (GUESSED_SOUND, b"sound %d bc" % n)])
    return data


def _children(data, at=0, end=None):
    found = {}
    end = len(data) if end is None else end
    while at < end:
        size, name = struct.unpack_from(">I4s", data, at)
        body = at + 8
        if size == 1:
            size, body = struct.unpack_from(">Q", data, body)[0], at + 16
        assert body - at <= size <= end - at, f"{name} does not fit"
        found.setdefault(name.decode(), []).append((body, at + size))
        at += size
    return found


def _rows(data, place, width, skip=0):
    count = struct.unpack_from(">I", data, place[0] + 4 + skip)[0]
    values = struct.unpack_from(f">{count * width}I", data, place[0] + 8 + skip)
    assert place[0] + 8 + skip + 4 * count * width == place[1], "the table and its count disagree"
    return [values[i : i + width] for i in range(0, len(values), width)]


def read(data):
    """The tracks of an ordinary MP4: its kind, how long it lasts, and each sample's time, bytes and whether playing can
    start there."""
    top = _children(data)
    assert list(top) == ["ftyp", "mdat", "moov"], list(top)
    movie = _children(data, *top["moov"][0])
    clock, lasting = struct.unpack_from(">IQ", data, movie["mvhd"][0][0] + 20)
    tracks = []
    for trak in movie["trak"]:
        track = _children(data, *trak)
        media = _children(data, *track["mdia"][0])
        info = _children(data, *media["minf"][0])
        table = {name: places[0] for name, places in _children(data, *info["stbl"][0]).items()}
        timescale, length = struct.unpack_from(">IQ", data, media["mdhd"][0][0] + 20)
        *waits, (played, skipped, speed) = _rows(data, _children(data, *track["edts"][0])["elst"][0], 3)
        assert speed == 0x10000 and all(wait[1:] == (0xFFFFFFFF, 0x10000) for wait in waits)
        time = sum(wait[0] for wait in waits) / clock - skipped / timescale
        sizes = [size for (size,) in _rows(data, table["stsz"], 1, skip=4)]
        lengths = [length for count, length in _rows(data, table["stts"], 2) for _ in range(count)]
        assert len(sizes) == len(lengths) and sum(lengths) == length
        chunks = [offset for (offset,) in _rows(data, table["stco"], 1)]
        runs = [*_rows(data, table["stsc"], 3), (len(chunks) + 1, 0, 1)]
        per_chunk = [count for (first, count, _), (after, _, _) in pairwise(runs) for _ in range(first, after)]
        starts = {n for (n,) in _rows(data, table["stss"], 1)} if "stss" in table else None
        samples = []
        for offset, count in zip(chunks, per_chunk, strict=True):
            for _ in range(count):
                size = sizes[len(samples)]
                key = starts is None or len(samples) + 1 in starts
                samples.append((round(time, 4), data[offset : offset + size], key))
                time += lengths[len(samples) - 1] / timescale
                offset += size
        assert len(samples) == len(sizes)
        kind = data[media["hdlr"][0][0] + 8 : media["hdlr"][0][0] + 12].decode()
        header = struct.unpack_from(">Q", data, track["tkhd"][0][0] + 28)[0]
        assert header == sum(wait[0] for wait in waits) + played
        tracks.append(SimpleNamespace(kind=kind, lasts=header / clock, samples=samples))
    assert lasting / clock == max(track.lasts for track in tracks)
    return tracks
