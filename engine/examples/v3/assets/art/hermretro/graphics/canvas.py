"""Draw indexed art in pixels at conversion time, with one palette per 8x8 cell."""

from PIL import Image, ImageDraw

from ..compiler.contract import number
from ..interface.text import Typesetter
from .pixels import block
from .quantize import Conversion


def pixel_index(value):
    return number(value, 0, 3, "pixel index")


def point(x, y):
    return number(x, -32768, 32767, "pixel x"), number(y, -32768, 32767, "pixel y")


class Canvas:
    """Indices are exact, including zero. Only a dot in a stamp leaves a pixel unchanged."""

    def __init__(self, game, width, height, colors):
        self.width = number(width, 1, 4096, "canvas width")
        self.height = number(height, 1, 4096, "canvas height")
        number(width * height, 1, 65535 * 64, "canvas pixel count")
        self.game = game
        self._image = Image.new("L", (width, height))
        self._brush = ImageDraw.Draw(self._image)
        self._columns = (width + 7) // 8
        self._inks = [game.art.colors(colors)] * (self._columns * ((height + 7) // 8))

    @property
    def rows(self):
        data = self._image.tobytes()
        return [data[i : i + self.width] for i in range(0, len(data), self.width)]

    def palette(self, colors, *, x=0, y=0, width=None, height=None):
        """Set an aligned rectangle's palette without changing its pixel indices."""
        number(x, 0, self.width - 1, "palette x")
        number(y, 0, self.height - 1, "palette y")
        width = self.width - x if width is None else width
        height = self.height - y if height is None else height
        number(width, 1, self.width - x, "palette width")
        number(height, 1, self.height - y, "palette height")
        if any(n % 8 for n in (x, y, width, height)):
            raise ValueError("Palette rectangles must follow the 8x8 tile grid")
        bank = self.game.art.colors(colors)
        for row in range(y // 8, (y + height) // 8):
            start = row * self._columns + x // 8
            self._inks[start : start + width // 8] = [bank] * (width // 8)
        return self

    def rect(self, x, y, width, height, color, *, outline=False):
        point(x, y)
        number(width, 0, 32767, "rectangle width")
        number(height, 0, 32767, "rectangle height")
        color = pixel_index(color)
        if not width or not height:
            return self
        box = (x, y, x + width - 1, y + height - 1)
        if outline:
            self._brush.rectangle(box, outline=color)
        else:
            self._brush.rectangle(box, fill=color)
        return self

    def pixel(self, x, y, color):
        self._brush.point(point(x, y), fill=pixel_index(color))
        return self

    def line(self, x, y, end_x, end_y, color):
        self._brush.line((point(x, y), point(end_x, end_y)), fill=pixel_index(color))
        return self

    def stamp(self, x, y, rows, *, flip_x=False, flip_y=False):
        """Blit a small pattern. Shorter rows have transparent padding on the right."""
        point(x, y)
        rows = rows.split() if isinstance(rows, str) else rows
        if not isinstance(rows, (tuple, list)) or not rows or not all(isinstance(r, str) for r in rows):
            raise ValueError("Use a stamp of pixel rows with . or 0 through 3")
        width = max(map(len, rows))
        if not width:
            raise ValueError("Use . or 0 through 3 in canvas stamps")
        for j, row in enumerate(rows):
            if invalid := set(row) - set(".0123"):
                raise ValueError(f"Stamp row {j + 1} contains {min(invalid)!r}. Use . or 0 through 3 in canvas stamps")
        for j, row in enumerate(reversed(rows) if flip_y else rows):
            if not 0 <= y + j < self.height:
                continue
            for i, pixel in enumerate(row):
                dest = x + (width - 1 - i if flip_x else i)
                if pixel != "." and 0 <= dest < self.width:
                    self._image.putpixel((dest, y + j), int(pixel))
        return self

    def text(self, x, y, text, color=None, *, ink=None, scale=1, spacing=1, align="left", shadow=None):
        """Use the game's own 5-pixel font for signs, logos and static text."""
        point(x, y)
        number(scale, 1, 16, "text scale")
        number(spacing, 0, 64, "letter spacing")
        if align not in ("left", "center", "right") or not isinstance(text, str) or not text:
            raise ValueError("Give nonempty text and align it left, center or right")
        font = Typesetter(self.game.ui)
        glyphs = [font.glyph(c) for c in text]
        step = 5 * scale + spacing
        width = step * len(text) - spacing
        start = x - {"left": 0, "center": width // 2, "right": width}[align]
        if ink is not None:
            if color is not None:
                raise ValueError("Give text color or ink, not both")
            color = ink
        layers = [(0, pixel_index(3 if color is None else color))]
        if shadow is not None:
            layers.insert(0, (1, pixel_index(shadow)))
        for offset, value in layers:
            for index, glyph in enumerate(glyphs):
                left = start + index * step + offset
                for j, row in enumerate(glyph):
                    for i, bit in enumerate(row):
                        if bit:
                            self.rect(left + i * scale, y + j * scale + offset, scale, scale, value)
        return self

    def picture(self):
        if self.width % 8 or self.height % 8:
            raise ValueError("Backgrounds and map stamps need 8-pixel multiples")
        rows = self.rows
        tiles = [block(rows, x, y) for y in range(0, self.height, 8) for x in range(0, self.width, 8)]
        banks = {bank: i for i, bank in enumerate(dict.fromkeys(self._inks))}
        return Conversion(self._image, tiles, list(banks), [banks[bank] for bank in self._inks], 0, 0)
