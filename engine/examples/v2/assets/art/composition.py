"""Paint on a pixel grid. Every result is an ordinary Pillow image."""

import math
from functools import lru_cache
from random import Random

from PIL import Image, ImageDraw, ImageOps

from draw import outline, rows
from font import HUD
from palette import rgb


def _inks(colors):
    return tuple(map(rgb, colors.split() if isinstance(colors, str) else colors))


def motif(pattern, colors, mirror=False, *, scale=1, edge=None):
    """1–9 and a–z select colours. Other marks are clear. A dict chooses your own marks."""
    if not isinstance(colors, dict):
        colors = dict(zip("123456789abcdefghijklmnopqrstuvwxyz", _inks(colors), strict=False))
    if type(scale) is not int or not 1 <= scale <= 16:
        raise ValueError("Use a pixel scale of 1–16")
    image = rows(pattern, colors, mirror)
    if scale > 1:
        image = image.resize((image.width * scale, image.height * scale), Image.Resampling.NEAREST)
    if edge is not None:
        image = outline(ImageOps.expand(image, 1), edge)
    return image


def _image(part):
    return part.image if isinstance(part, Paint) else part


def _variant(part, flip=False, mirror=False, recolor=None):
    image = _image(part)
    if flip:
        image = ImageOps.mirror(image)
    if mirror:
        image = ImageOps.flip(image)
    if recolor:
        swaps = {rgb(a): rgb(b) for a, b in recolor.items()}
        image = image.convert("RGBA")
        data = image.get_flattened_data() if hasattr(image, "get_flattened_data") else image.getdata()

        @lru_cache(maxsize=256)
        def swap(c):
            return (*swaps.get(rgb(c), c[:3]), c[3])

        image.putdata(list(map(swap, data)))
    return image


def poses(base, keys, *, size=None):
    """Keep a fixed canvas and anchor while moving, flipping, recolouring or replacing parts."""
    if not keys:
        raise ValueError("Give poses at least one key")
    w, h = size or _image(base).size
    frames = []
    for key in keys:
        unknown = key.keys() - {"part", "x", "y", "flip", "mirror", "recolor", "layers"}
        if unknown:
            raise ValueError(f"Unknown pose properties: {sorted(unknown)}")
        part = _variant(
            key.get("part", base), key.get("flip", False), key.get("mirror", False), key.get("recolor")
        ).convert("RGBA")
        pos = (w - part.width) // 2 + key.get("x", 0), (h - part.height) // 2 + key.get("y", 0)
        im = Image.new("RGBA", (w, h))
        im.alpha_composite(part, pos)
        for image, x, y in key.get("layers", ()):
            im.alpha_composite(_image(image).convert("RGBA"), (x, y))
        frames.append(im)
    return frames


class Paint:
    """Coordinates include both ends. A colour can be a zero-based ink number or any kit colour."""

    def __init__(self, w, h, colors, *, seed=0, fill=0):
        self.inks = _inks(colors)
        self.rng = Random(seed)
        self.image = Image.new("RGBA", (w, h)) if fill is None else Image.new("RGB", (w, h), self.ink(fill))
        self.pen = ImageDraw.Draw(self.image)

    def ink(self, c):
        if type(c) is int:
            if 0 <= c < len(self.inks):
                return self.inks[c]
            raise ValueError(f"Ink {c} outside 0..{len(self.inks) - 1}")
        return rgb(c)

    def box(self, x, y, right, bottom, c):
        self.pen.rectangle((x, y, right, bottom), self.ink(c))
        return self

    def line(self, points, c, width=1):
        self.pen.line(points, self.ink(c), width=width)
        return self

    def oval(self, x, y, right, bottom, c):
        self.pen.ellipse((x, y, right, bottom), self.ink(c))
        return self

    def poly(self, points, c):
        self.pen.polygon(points, self.ink(c))
        return self

    def star(self, x, y, radius, points, c):
        if not 2 <= points <= 64:
            raise ValueError("A star has 2–64 points")
        dots = []
        for i in range(points * 2):
            r = radius if i % 2 == 0 else radius / 2
            a = math.pi * i / points
            dots.append((x + round(r * math.sin(a)), y - round(r * math.cos(a))))
        return self.poly(dots, c)

    def panel(self, rect, colors):
        """Concentric strokes with a solid centre."""
        x, y, r, b = rect
        for i, c in enumerate(colors):
            self.box(x + i, y + i, r - i, b - i, c)
        return self

    def sky(self, colors, y=0, bottom=None):
        """Even horizontal bands, with exact endpoints."""
        bottom = self.image.height - 1 if bottom is None else bottom
        if not colors or bottom - y + 1 < len(colors):
            raise ValueError("Allow at least one row per colour")
        for i, c in enumerate(colors):
            start = y + (bottom - y + 1) * i // len(colors)
            end = y + (bottom - y + 1) * (i + 1) // len(colors)
            self.box(0, start, self.image.width - 1, end - 1, c)
        return self

    def scatter(self, count, rect, c, size=(1, 1)):
        x, y, r, b = rect
        w, h = size
        for _ in range(count):
            u = self.rng.randint(x, r)
            v = self.rng.randint(y, b)
            self.box(u, v, u + w - 1, v + h - 1, c)
        return self

    def light(self, x, y, radius, colors, *, solid=0):
        """Dither a radial glow or shadow through a palette map. Preserve transparency."""
        if not 0 <= solid <= radius or radius < 1:
            raise ValueError("Choose a positive radius and an inner radius from zero to radius")
        swaps = {self.ink(a): self.ink(b) for a, b in colors.items()}
        dots = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))
        pixels = self.image.load()
        outer = radius * radius
        fade = outer - solid * solid
        for v in range(max(0, y - radius), min(self.image.height, y + radius + 1)):
            for u in range(max(0, x - radius), min(self.image.width, x + radius + 1)):
                d = (x - u) ** 2 + (y - v) ** 2
                if d <= outer and (outer - d) * 16 >= fade * dots[v % 4][u % 4]:
                    color = pixels[u, v]
                    if color[:3] in swaps:
                        pixels[u, v] = swaps[color[:3]] + color[3:]
        return self

    def place(self, part, x, y, *, flip=False, mirror=False, recolor=None, mask=None):
        """Stamp a layer. A mask further limits its visible pixels."""
        src = _variant(part, flip, mirror, recolor).convert("RGBA")
        if mask is not None:
            src.putalpha(Image.composite(src.getchannel("A"), Image.new("L", src.size), mask.convert("L")))
        if self.image.mode == "RGBA":
            self.image.alpha_composite(src, (x, y))
        else:
            self.image.paste(src, (x, y), src)
        return self

    def repeat(self, part, positions, **options):
        """Supply coordinates in any order. A function of (index,x,y) may choose each part."""
        for i, (x, y) in enumerate(positions):
            self.place(part(i, x, y) if callable(part) else part, x, y, **options)
        return self

    def reflect(self, line, colors=None, *, ripple=0):
        """Reflect the rows just above line into the rows below it, with wrapping horizontal offsets."""
        w, h = self.image.size
        depth = min(line, h - line)
        if depth < 1 or ripple < 0:
            raise ValueError("Choose a line inside the picture and nonnegative ripple")
        swaps = {self.ink(a): self.ink(b) for a, b in (colors or {}).items()}
        water = _variant(self.image.crop((0, line - depth, w, line)), mirror=True, recolor=swaps)
        for i in range(depth):
            d = self.rng.randint(-ripple, ripple) % w if ripple else 0
            self.image.paste(water.crop((0, i, w, i + 1)), (d, line + i))
            if d:
                self.image.paste(water.crop((w - d, i, w, i + 1)), (0, line + i))
        return self

    def label(self, x, y, text, c, *, anchor="left", scale=1, shadow=None):
        """Print using the same pixel alphabet as the runtime."""
        if anchor not in ("left", "center", "right") or scale < 1:
            raise ValueError("Use left, center or right and a positive label scale")
        width = (6 * len(text) - 1) * scale
        x -= {"left": 0, "center": width // 2, "right": width}[anchor]
        if shadow is not None:
            self.label(x + scale, y + scale, text, shadow, scale=scale)
        for char in text:
            glyph = HUD.get(char, HUD.get(char.upper()))
            if glyph is None and char != " ":
                raise ValueError(f"No HUD glyph for {char!r}")
            for j, bits in enumerate(glyph or ()):
                for k in range(5):
                    if bits & (16 >> k):
                        u, v = x + k * scale, y + j * scale
                        self.box(u, v, u + scale - 1, v + scale - 1, c)
            x += 6 * scale
        return self
