"""Optional drawing helpers. All return ordinary Pillow images except ramps and noise."""

import itertools
import math
import random

from PIL import Image

from font import HUD
from palette import rgb


def pixels(image):
    """Pillow 12.1 and newer use get_flattened_data for the same pixel order."""
    if hasattr(image, "get_flattened_data"):
        return image.get_flattened_data()
    return image.getdata()


def ramp(base, n=4, span=0.5, cool=(40, 30, 110), warm=(255, 244, 190)):
    """n tones around a colour: shadows lean to `cool`, lights to `warm`."""
    if n < 2:
        raise ValueError("Use at least two tones")
    base, out = rgb(base), []
    for i in range(n):
        k = 2 * i / (n - 1) - 1
        to, a = (warm if k > 0 else cool), abs(k) * span
        out.append(rgb(tuple(int(v + (t - v) * a) for v, t in zip(base, to, strict=True))))
    return out


# ---- pictures
def rows(text, colors, mirror=False):
    """A drawing in characters. `colors` maps each to a colour; any other character is clear. mirror: only the left half is written."""
    lines = [line + line[::-1] if mirror else line for line in text.split()]
    if not lines:
        raise ValueError("Give rows at least one line")
    im = Image.new("RGBA", (max(map(len, lines)), len(lines)))
    for y, line in enumerate(lines):
        for x, c in enumerate(line):
            if c in colors:
                im.putpixel((x, y), (*rgb(colors[c]), 255))
    return im


def outline(im, color):
    """The same drawing with a line of `color` around it, on the clear pixels beside it."""
    im = im.convert("RGBA")
    out, ink = im.copy(), (*rgb(color), 255)
    for x, y in itertools.product(range(im.width), range(im.height)):
        if im.getpixel((x, y))[3] < 128 and any(
            im.getpixel((a, b))[3] > 127
            for a, b in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1))
            if 0 <= a < im.width and 0 <= b < im.height
        ):
            out.putpixel((x, y), ink)
    return out


def step(im, legs=4):
    """The same drawing with its lowest rows mirrored: the other foot of a walk seen from the front or the back."""
    out, feet = im.copy(), im.crop((0, im.height - legs, im.width, im.height))
    out.paste(feet.transpose(Image.Transpose.FLIP_LEFT_RIGHT), (0, im.height - legs))
    return out


def logo(text, colors=("f8f0b0", "f8b030", "e05820"), edge="180c30", size=3, drop=2, bob=(0,), slant=0):
    """Big lettering, lit from the top, with an outline and a drop shadow. bob moves the letters up and down in turn."""
    up, wide = max(bob), 5 * size + max(2, size)
    ink = {}
    for i, letter in enumerate(text):
        g = (list(HUD.get(letter) or HUD.get(letter.upper()) or [0]) + [0] * 7)[:7]
        on = lambda a, b, g=g: 0 <= a < 5 and 0 <= b < 7 and g[b] >> (4 - a) & 1
        for y, x in itertools.product(range(7 * size), range(5 * size)):
            a, b, u, v = (
                x // size,
                y // size,
                x % size * 2 // max(1, size - 1) - 1,
                y % size * 2 // max(1, size - 1) - 1,
            )
            side, over = on(a + u, b), on(a, b + v)
            if on(a, b) and (side or over or not (u and v)) or not on(a, b) and u and v and side and over:
                ink[2 + i * wide + x + slant * (7 * size - y) // (7 * size), 2 + up - bob[i % len(bob)] + y] = (
                    y * len(colors) // (7 * size)
                )
    w, h = max(x for x, _ in ink) + 3, max(y for _, y in ink) + 3 + drop
    im = Image.new("RGBA", (w, h))
    for (x, y), a, b in itertools.product(ink, (-1, 0, 1), range(-1, 2 + drop)):
        im.putpixel((x + a, y + b), (*rgb(edge), 255))
    for at, tone in ink.items():
        im.putpixel(at, (*rgb(colors[tone]), 255))
    return im


def noise(seed=1, size=8):
    """f(x, y) in 0-1: smooth hills, the same again every `size` units. noise()(x / 8, y / 8) is seamless over 64 pixels."""
    r = random.Random(seed)
    t = [[r.random() for _ in range(size)] for _ in range(size)]

    def f(x, y):
        i, j = math.floor(x), math.floor(y)
        u, v = (k * k * (3 - 2 * k) for k in (x - i, y - j))
        g = lambda a, b: t[b % size][a % size]
        return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v

    return f


def bricks(w, h, colors, long=16, high=8, seed=1):
    """Laid bricks, seamless, from four colours: joint, shade, face, light. Planks: long=32, high=8. Slabs: 16, 16."""
    r, im, c = random.Random(seed), Image.new("RGB", (w, h)), [rgb(q) for q in colors]
    worn = {(r.randrange(w), r.randrange(h)) for _ in range(w * h // 24)}
    for y, x in itertools.product(range(h), range(w)):
        row, b = y // high, y % high
        a = (x + row % 2 * (long // 2)) % long
        im.putpixel(
            (x, y),
            c[0]
            if b == high - 1 or a == long - 1
            else c[3]
            if b == 0 or a == 0
            else c[1]
            if b == high - 2 or (x, y) in worn
            else c[2],
        )
    return im


BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


def tones(w, h, value, colors, dither=0.6):
    """A picture from value(x, y) in 0-1, dark to light, dithered between the colours."""
    im, n = Image.new("RGB", (w, h)), len(colors)
    for y in range(h):
        for x in range(w):
            v = value(x, y) * n + ((BAYER[y & 3][x & 3] + 0.5) / 16 - 0.5) * dither
            im.putpixel((x, y), rgb(colors[max(0, min(n - 1, int(v)))]))
    return im


def stones(w, h, n, colors, seed=1, crack=1.2):
    """Lit pebbles, seamless in both directions."""
    r = random.Random(seed)
    at = [((i % 3 + r.random()) * w / 3, (i + r.random()) * h / n, r.uniform(-0.12, 0.12)) for i in range(n)]

    def value(x, y):
        near = sorted(
            (
                math.hypot((x - a + w / 2) % w - w / 2, (y - b + h / 2) % h - h / 2),
                (x - a + w / 2) % w - w / 2,
                (y - b + h / 2) % h - h / 2,
                t,
            )
            for a, b, t in at
        )
        return (
            0 if near[1][0] - near[0][0] < crack else 0.6 - (near[0][1] * 0.5 + near[0][2] * 0.9) / 12 + near[0][3]
        )

    return tones(w, h, value, colors, 0.5)


def ground(im, grid, letters, fill, cap=None, edge=None, drip=5):
    """Paints the 16 x 16 cells of `grid` that hold one of `letters`: fill, dark rims, and a cap on open tops."""
    px, solid = im.load(), [[c in letters for c in r] for r in grid]
    h, w = len(grid), len(grid[0])
    on = lambda x, y: solid[y][x] if 0 <= y < h and 0 <= x < w else True
    f, edge = (
        fill.load(),
        edge or min((fill.getpixel((x, y)) for x in range(fill.width) for y in range(fill.height)), key=sum),
    )
    c = cap and cap.load()
    for r, k in itertools.product(range(h), range(w)):
        if not solid[r][k]:
            continue
        up, down, left, right = (on(k + a, r + b) for a, b in ((0, -1), (0, 1), (-1, 0), (1, 0)))
        for y, x in itertools.product(range(16), range(16)):
            X, Y = k * 16 + x, r * 16 + y
            dark = not left and x == 0 or not right and x == 15 or not down and y == 15
            px[X, Y] = edge if dark else f[X % fill.width, Y % fill.height]
            if c and not up and y < drip + (X * 7 % 5 - 2 if X % 3 else 1):
                px[X, Y] = c[X % cap.width, y]
