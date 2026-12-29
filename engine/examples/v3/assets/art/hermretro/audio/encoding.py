"""Encode, compress and share repeated bars of register writes."""

import re

from .instruments import WAVES, SongError


def tokens(writes, f0, f1):
    """The stream's bytes for the frames f0 up to f1; a wave load is ("wave", name)."""
    out = []

    def wait(n):
        while n > 0:
            k = min(n, 128)
            out.append(k - 1)
            n -= k

    fs = sorted(f for f in writes if f0 <= f < f1)
    if not fs or fs[0] > f0:
        wait((fs[0] if fs else f1) - f0)
    for i, f in enumerate(fs):
        gap = (fs[i + 1] if i + 1 < len(fs) else f1) - f
        items = []
        for w in writes[f]:
            if isinstance(w, tuple):
                items.append(w)
            elif items and isinstance(items[-1], dict) and 2 not in w:
                items[-1] = {**items[-1], **w}
            else:
                items.append(dict(w))
        if len([x for x in items if isinstance(x, dict)]) > 1:
            items = [x for x in items if isinstance(x, tuple)] + [items[-1]]
        for j, w in enumerate(items):
            if isinstance(w, tuple):
                out.append(w)
                continue
            g = gap if j == len(items) - 1 and gap <= 3 else 0
            out.append(0x80 | g << 5 | sum(1 << r for r in w))
            out += [w[r] for r in sorted(w)]
        if gap > 3 or isinstance(items[-1], tuple):
            wait(gap)
    return tuple(out)


class Output:
    """Assembles streams, sharing every bar that comes twice."""

    def __init__(self, name):
        self.name, self.waves, self.main, self.size = name, {}, [], 0

    def stream(self, label, bars, loop=None):
        self.main.append((label, bars, loop))

    def text(self):
        count = {}
        for _, bars, _ in self.main:
            for b in bars:
                count[b] = count.get(b, 0) + 1
        ids = {
            b: f"{self.name}_b{i}"
            for i, b in enumerate(b for b, n in count.items() if n > 1 and self.bytes(b) * (n - 1) > 3 * n + 1)
        }
        out = []
        size = 0

        def emit(b):
            nonlocal size
            row = []
            for t in b:
                if isinstance(t, tuple) and t[0] == "pan":
                    # Wave addresses are in 4000-7fff. Bit 15 distinguishes
                    # a channel-local change to NR51 from an address.
                    _, mask, value = t
                    row.extend((0xE0, value, 0x80 | mask))
                    if len(row) >= 32:
                        out.append("    .db " + ",".join(map(str, row)))
                        row = []
                    continue
                if isinstance(t, tuple):
                    if row:
                        out.append("    .db " + ",".join(map(str, row)))
                        row = []
                    self.waves.setdefault(t[1], f"{self.name}_w{len(self.waves)}")
                    out.append(f"    .db 0xE0\n    .dw {self.waves[t[1]]}")
                else:
                    row.append(t)
                    if len(row) == 32:
                        out.append("    .db " + ",".join(map(str, row)))
                        row = []
            if row:
                out.append("    .db " + ",".join(map(str, row)))
            size += self.bytes(b)

        for label, bars, loop in self.main:
            out.append(f"{label}::")
            for i, b in enumerate(bars):
                if i == loop:
                    out.append(f"{label}_loop:")
                if b in ids:
                    out.append(f"    .db 0xA0\n    .dw {ids[b]}")
                    size += 3
                else:
                    emit(b)
            if loop is None:
                out.append("    .db 0x80")
                size += 1
            else:
                out.append(f"    .db 0xC0\n    .dw {label}_loop")
                size += 3
        for b, label in ids.items():
            out.append(f"{label}:")
            emit(b)
            out.append("    .db 0x80")
            size += 1
        for w, label in self.waves.items():
            h = WAVES.get(w, w)
            if not re.fullmatch(r"[0-9a-f]{32}", h):
                raise SongError(f"wave '{w}': a name ({' '.join(WAVES)}) or 32 hex digits")
            out.append(f"{label}:\n    .db " + ",".join(f"0x{h[i : i + 2]}" for i in range(0, 32, 2)))
            size += 16
        if size > 16384:
            raise SongError(f"{self.name} takes {size} bytes. Split the score or repeat bars to fit one bank.")
        self.size = size
        return "\n".join(out)

    @staticmethod
    def bytes(b):
        return sum(3 if isinstance(t, tuple) else 1 for t in b)
