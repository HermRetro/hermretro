"""Compare exact paths in a project map's pixel coordinates."""

import re
from itertools import pairwise

from . import draft_art

_INK = bytes.fromhex("101d32ff")
_LINE = bytes.fromhex("fff1b8ff")
_START = bytes.fromhex("55ffc6ff")
_END = bytes.fromhex("ff885eff")


def renderer(root, engine, path):
    source = draft_art.project_picture(root, engine, path).check()
    w, h = source.width, source.height

    def draw(value):
        fields = value.split()
        if not 2 <= len(fields) <= 64 or any(not re.fullmatch(r"[0-9]{1,4},[0-9]{1,4}", f) for f in fields):
            raise draft_art.invalid("Use 2–64 map points in pixels, e.g. 8,20 60,36 88,8.")
        points = [tuple(map(int, f.split(","))) for f in fields]
        if any(x >= w or y >= h for x, y in points) or len(set(points)) < 2:
            raise draft_art.invalid(f"Use distinct points inside this {w}×{h} map.")
        pixels = bytearray(source.pixels)

        def dot(x, y, r, ink):
            for j in range(max(0, y - r), min(h, y + r + 1)):
                for i in range(max(0, x - r), min(w, x + r + 1)):
                    if (i - x) ** 2 + (j - y) ** 2 <= r * r:
                        pos = (j * w + i) * 4
                        pixels[pos : pos + 4] = ink

        for (x, y), (u, v) in pairwise(points):
            steps = max(1, abs(u - x), abs(v - y))
            for i in range(0, steps, 3):
                px, py = x + round(i * (u - x) / steps), y + round(i * (v - y) / steps)
                dot(px, py, 1, _INK)
                dot(px, py, 0, _LINE)
        for i, (x, y) in enumerate(points):
            dot(x, y, 3, _INK)
            dot(x, y, 2, _START if i == 0 else _END if i == len(points) - 1 else _LINE)
        return draft_art.Picture(w, h, bytes(pixels)), {"map": path, "width": w, "height": h, "points": points}

    return draw
