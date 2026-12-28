"""Compose a game-specific screen from a small palette, original shapes and earlier picks.

Scenes are bounded drawing data. No file access, model calls, scripts or executable markup.
The page places type separately so changing the name does not require new drawings.
"""

from __future__ import annotations

import math
from dataclasses import dataclass, replace

from . import draft_art

W, H = 160, 144
_USAGE = "scene:RGB,RGB,… [shared drawing]. Separate commands with ;. See game-planning references/review-tools.md."


@dataclass
class _Budget:
    commands: int = 96
    stamp_pixels: int = W * H * 4


def _number(raw, low=-160, high=320):
    if len(raw) <= 4 and raw.removeprefix("-").isdecimal():
        n = int(raw)
        if low <= n <= high:
            return n
    raise draft_art.invalid(f"Use a scene coordinate or size in {low}–{high}.")


def _color(palette, key):
    if len(key) == 1 and key.lower() in "0123456789abcdef" and int(key, 16) < len(palette):
        return palette[int(key, 16)]
    raise draft_art.invalid("Use a scene palette index from 0 to " + f"{len(palette) - 1:x}.")


def _fill(pixels, x, y, width, height, color):
    left, right = max(0, x), min(W, x + width)
    if left >= right:
        return
    row = color * (right - left)
    for top in range(max(y, 0), min(y + height, H)):
        start = 4 * (W * top + left)
        pixels[start : start + len(row)] = row


def _line(pixels, x, y, end_x, end_y, color):
    dx, dy = end_x - x, end_y - y
    length = max(1, abs(dx), abs(dy))
    for i in range(length + 1):
        px, py = x + round(dx * i / length), y + round(dy * i / length)
        if 0 <= px < W and 0 <= py < H:
            pos = (py * W + px) * 4
            pixels[pos : pos + 4] = color


def _stamp(pixels, x, y, scale, sprite):
    # An earlier full screen is a common shared background. Copy opaque screens in one pass.
    if (x, y, scale, sprite.width, sprite.height) == (0, 0, 1, W, H) and sprite.pixels[3::4] == b"\xff" * (W * H):
        pixels[:] = sprite.pixels
        return
    for v in range(max(0, -y // scale), min(sprite.height, (H - y + scale - 1) // scale)):
        for u in range(max(0, -x // scale), min(sprite.width, (W - x + scale - 1) // scale)):
            pos = (v * sprite.width + u) * 4
            color = sprite.pixels[pos : pos + 4]
            if color[3]:
                _fill(pixels, x + u * scale, y + v * scale, scale, scale, color)


def _draw(pixels, commands, palette, picked, budget):
    labels = []
    for command in commands.split(";"):
        fields = command.strip().split(maxsplit=5)
        if not fields:
            continue
        budget.commands -= 1
        if budget.commands < 0:
            raise draft_art.invalid("Use at most 96 drawing commands per option including shared layers.")
        kind, *args = fields
        if len(args) < 4:
            raise draft_art.invalid(_USAGE)
        x, y = map(_number, args[:2])
        if kind == "b" and len(args) == 5:
            _fill(pixels, x, y, _number(args[2], 0), _number(args[3], 0), _color(palette, args[4]))
        elif kind == "o" and len(args) == 4:
            radius, color = _number(args[2], 1, 160), _color(palette, args[3])
            for h in range(-radius, radius + 1):
                w = math.isqrt(radius**2 - h**2)
                _fill(pixels, x - w, y + h, 2 * w + 1, 1, color)
        elif kind == "l" and len(args) == 5:
            _line(pixels, x, y, _number(args[2]), _number(args[3]), _color(palette, args[4]))
        elif kind == "p":
            scale = _number(args[2], 1, 32)
            source = " ".join(args[3:])
            sprite = picked(source[1:]) if source.startswith("@") else draft_art.indexed(source, palette)
            budget.stamp_pixels -= sprite.width * sprite.height
            if budget.stamp_pixels < 0:
                raise draft_art.invalid("Use fewer or smaller stamps.")
            _stamp(pixels, x, y, scale, sprite)
        elif kind == "t" and len(args) == 5:
            label = " ".join(args[4].split())
            if not (0 < x < W and 0 < y < H and 0 < len(label) <= 60 and len(labels) < 8):
                raise draft_art.invalid("Center up to eight short labels inside the screen.")
            labels.append(
                {
                    "text": label,
                    "x": x,
                    "y": y,
                    # Small integer scales refer to the native 8px type. Keep explicit pixel sizes exact.
                    "size": int(args[2]) * 8 if args[2] in ("1", "2", "3", "4") else _number(args[2], 6, 36),
                    "color": "#" + _color(palette, args[3])[:3].hex(),
                }
            )
        else:
            raise draft_art.invalid(_USAGE)
    return labels


def renderer(base, picked):
    parts = base[6:].split(maxsplit=1)
    if not parts:
        raise draft_art.invalid(_USAGE)
    colors, shared = parts[0], parts[1] if len(parts) > 1 else ""
    palette = draft_art.colors(colors)
    shared_budget = _Budget()
    background = bytearray(palette[0] * (W * H))
    common = _draw(background, shared, palette, picked, shared_budget)

    def draw(candidate):
        budget = replace(shared_budget)
        layers = candidate.split("~")
        if len(layers) > 8:
            raise draft_art.invalid("Use at most eight frames in a scene.")
        labels = common.copy()
        frames = []
        for index, layer in enumerate(layers):
            frame = background.copy()
            extra = _draw(frame, layer, palette, picked, budget)
            if len(common) + len(extra) > 8:
                raise draft_art.invalid("Keep up to eight labels per frame including shared labels.")
            if len(layers) > 1:
                for label in extra:
                    label["frame"] = index
            labels.extend(extra)
            frames.append(frame)
        return draft_art.Picture(W, H, b"".join(frames), len(frames), 5 if len(frames) > 1 else 0), labels

    return draw
