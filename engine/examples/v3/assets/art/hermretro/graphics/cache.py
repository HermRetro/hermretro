"""Disposable palette fits. All sizes and offsets are bounded by the source image."""

import stat
from hashlib import sha256
from pathlib import Path
from struct import Struct

STORE = Path("scratch/v3-fits")
LIMIT = 16
REPORT = Struct("<IHB")  # collapsed edges, worst error, palette count
DIGEST = sha256().digest_size
HEADER = DIGEST + REPORT.size


def fingerprint(image, options):
    digest = sha256(repr((image.size, options)).encode("ascii"))
    for filename in ("cache.py", "quantize.py", "indexed.py", "pixels.py"):
        digest.update(Path(__file__).with_name(filename).read_bytes())
    digest.update(image.tobytes())
    return digest.digest()


def directory(*, create=False):
    for path in (STORE.parent, STORE):
        if create:
            path.mkdir(exist_ok=True)
        if not stat.S_ISDIR(path.lstat().st_mode):
            return False
    return True


def regular(path):
    info = path.lstat()
    return stat.S_ISREG(info.st_mode) and info.st_nlink == 1


def pack(key, result):
    patterns, palettes, groups, lost, error = result
    ink = bytes(value for palette in palettes for color in palette for value in color)
    pixels = bytes(value for tile in patterns for row in tile for value in row)
    body = REPORT.pack(lost, error, len(palettes)) + ink + bytes(groups) + pixels
    return sha256(key + body).digest() + body


def read(path, key, image, slots, bands):
    """Accept flat bytes only. Bad, old or truncated entries are cache misses."""
    cols, rows = image.width // 8, image.height // 8
    cells = cols * rows
    maximum = slots * rows if bands else slots
    limit = HEADER + maximum * 12 + 65 * cells
    try:
        if not directory() or not regular(path):
            return None
        with path.open("rb") as handle:
            data = handle.read(limit + 1)
    except OSError:
        return None
    if len(data) < HEADER or len(data) > limit:
        return None
    if sha256(key + data[DIGEST:]).digest() != data[:DIGEST]:
        return None
    lost, error, count = REPORT.unpack_from(data, DIGEST)
    if not 1 <= count <= maximum or (bands and count != maximum) or lost > 128 * cells or error > 510:
        return None
    base = HEADER + 12 * count
    if len(data) != base + 65 * cells:
        return None
    groups = list(data[base : base + cells])
    pixels = data[base + cells :]
    if max(pixels) > 3 or max(groups) >= count:
        return None
    if bands and any(group // slots != i // cols for i, group in enumerate(groups)):
        return None
    colors = [tuple(data[i : i + 3]) for i in range(HEADER, base, 3)]
    palettes = [tuple(colors[i : i + 4]) for i in range(0, len(colors), 4)]
    lines = [list(pixels[i : i + 8]) for i in range(0, len(pixels), 8)]
    patterns = [lines[i : i + 8] for i in range(0, len(lines), 8)]
    return patterns, palettes, groups, lost, error


class FitCache:
    """One position per import in the recipe. Write only after a successful build."""

    def __init__(self):
        self.position = 0
        self.pending = {}

    def fit(self, solve, image, slots, required, dither, bands):
        args = (slots, required, dither, bands)
        if self.position >= LIMIT:
            return solve(image, *args)
        path = STORE / f"{self.position:02}.fit"
        self.position += 1
        key = fingerprint(image, args)
        result = read(path, key, image, slots, bands)
        if result is None:
            result = solve(image, *args)
            self.pending[path] = pack(key, result)
        return result

    def publish(self):
        for path, data in self.pending.items():
            try:
                if directory(create=True) and (not path.exists() and not path.is_symlink() or regular(path)):
                    path.write_bytes(data)
            except OSError:
                # Read-only scratch space cannot stop a conversion.
                continue
