"""Indexed pixel art, PNGs, palette assignment and clipped multi-piece poses."""

from io import BytesIO
from pathlib import Path
from PIL import Image

from .code import Output, module
from .plugins import ident, number

COLORS = "10182e 346483 79ccad ffe7aa"


def palette(value):
    colors = value.split() if isinstance(value, str) else value
    if not 1 <= len(colors) <= 4:
        raise ValueError("A palette holds 1 to 4 RRGGBB colors")
    result = []
    for color in colors:
        if isinstance(color, str):
            color = color.lstrip("#")
            if len(color) != 6:
                raise ValueError("Use six hex digits per color")
            color = bytes.fromhex(color)
        if len(color) != 3:
            raise ValueError("Use RGB triples")
        result.append(tuple(color))
    return tuple(result + [result[-1]] * (4 - len(result)))


def word(rgb):
    return sum((v >> 3) << (i * 5) for i, v in enumerate(rgb))


def pixels(value, colors, sprite=False):
    if isinstance(value, Path | Image.Image) or (isinstance(value, str) and value.lower().endswith(".png")):
        im = value if isinstance(value, Image.Image) else Image.open(value)
        if im.width > 4096 or im.height > 4096:
            raise ValueError("Use PNGs up to 4096 pixels on each side")
        im = im.convert("RGBA")
        table = {}
        for pixel in im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata():
            if pixel not in table:
                distance = lambda i: sum((pixel[j] - colors[i][j]) ** 2 for j in range(3))
                table[pixel] = 0 if sprite and pixel[3] < 128 else min(range(int(sprite), 4), key=distance)
        return [[table[im.getpixel((x, y))] for x in range(im.width)] for y in range(im.height)]
    rows = value.split() if isinstance(value, str) else value
    if not rows or not rows[0] or any(len(row) != len(rows[0]) for row in rows):
        raise ValueError("Use equal-length pixel rows")
    try:
        result = [[0 if c == "." else int(c) for c in row] for row in rows]
    except ValueError as exc:
        raise ValueError("Use . or 0 through 3 for pixels") from exc
    if any(not 0 <= c <= 3 for row in result for c in row):
        raise ValueError("Pixel index outside 0..3")
    return result


def planar(rows):
    return bytes(sum(((pixel >> plane) & 1) << (7 - x) for x, pixel in enumerate(row))
                 for row in rows for plane in (0, 1))


def array(name, values, kind="uint8_t"):
    data = list(values) or [0]
    lines = [", ".join(map(str, data[i:i + 24])) for i in range(0, len(data), 24)]
    return f"const {kind} {name}[] = {{\n    " + ",\n    ".join(lines) + "\n};\n"


def block(rows, x, y, height=8):
    return [list(row[x:x + 8]) + [0] * (8 - len(row[x:x + 8])) for row in rows[y:y + height]] + [
        [0] * 8 for _ in range(height - len(rows[y:y + height]))
    ]


class Art:
    def __init__(self, height):
        self.height = height
        self.palettes = {"default": palette(COLORS)}
        self.bg = [self.palettes["default"]]
        self.obj = []
        self.tiles = [bytes(16)]
        self.patterns = []
        self.poses = {}
        self.pose_info = {}
        self.tile_names = {}
        self.clips = {}
        self.preview = Image.new("RGB", (160, 144), self.palettes["default"][0])
        self.warnings = []

    def color(self, values, sprite=False):
        bank = self.obj if sprite else self.bg
        colors = self.palettes[values] if isinstance(values, str) and values in self.palettes else palette(values)
        if colors not in bank:
            if len(bank) == 8:
                raise ValueError(f"More than eight {'sprite' if sprite else 'background'} palettes. Share colors.")
            bank.append(colors)
        return bank.index(colors)

    def tile(self, name, rows, colors="default"):
        ident(name)
        index = self.color(colors)
        image = pixels(rows, self.bg[index])
        if len(image) != 8 or len(image[0]) != 8:
            raise ValueError(f"{name}: a terrain tile is 8 by 8")
        data = planar(image)
        if data not in self.tiles:
            self.tiles.append(data)
        self.tile_names[name] = (self.tiles.index(data), index)
        return name

    def sprite(self, name, rows, colors="default"):
        ident(name)
        p = self.color(colors, True)
        image = pixels(rows, self.obj[p], True)
        w, h = len(image[0]), len(image)
        if w > 64 or h > 64:
            raise ValueError(f"{name}: use background tiles for pieces larger than 64 pixels")
        parts = []
        for top in range(0, h, self.height):
            for left in range(0, w, 8):
                piece = block(image, left, top, self.height)
                original = planar(piece)
                if not any(original):
                    continue
                for flags in (0, 32, 64, 96):
                    flipped = [row[::-1] if flags & 32 else row for row in piece[::(-1 if flags & 64 else 1)]]
                    pattern = planar(flipped)
                    if pattern in self.patterns:
                        break
                else:
                    self.patterns.append(original)
                    pattern, flags = original, 0
                parts.append((left, top, self.patterns.index(pattern) * (self.height // 8), p | flags))
        if len(parts) > 40:
            raise ValueError(f"{name} uses {len(parts)} sprite pieces. Split its body into background tiles.")
        if not parts:
            self.warnings.append(f"{name} is fully transparent")
        self.poses[name] = parts
        self.pose_info[name] = (w, h, image, p)
        return name

    def stamp(self, name, x, y):
        if name not in self.pose_info:
            return
        _, _, image, p = self.pose_info[name]
        for dy, line in enumerate(image):
            for dx, c in enumerate(line):
                if c and 0 <= x + dx < 160 and 0 <= y + dy < 144:
                    self.preview.putpixel((x + dx, y + dy), self.obj[p][c])

    def png(self):
        buf = BytesIO()
        self.preview.save(buf, "PNG")
        return buf.getvalue()

    def compile(self, plan):
        out = Output()
        number(len(self.poses), 0, 255, "pose count")
        plan.charge("art", "tiles", len(self.tiles))
        plan.charge("art", "sprite_tiles", len(self.patterns) * self.height // 8)
        plan.charge("art", "palettes", len(self.bg))
        plan.charge("art", "sprite_palettes", len(self.obj))
        # With signed tile indices 128..255 share memory with sprite tiles 128..255.
        definitions = []
        header = ["void hr_art(void) BANKED;", "void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED;"]
        loads = []
        for bank, offset in ((self.bg, 0), (self.obj, 8)):
            if bank:
                name = f"pal_{offset}"
                definitions.append(array(name, [word(c) for p in bank for c in p], "uint16_t"))
                loads.append(f"hr_palette({offset}, {len(bank)}, {name});")
        for tiles, routine in ((self.tiles, "bkg"), (self.patterns, "sprite")):
            if tiles:
                data = b"".join(tiles)
                definitions.append(array(f"hr_{routine}_tiles", data))
                loads.append(f"set_{routine}_data(0, {len(data)//16 % 256}, hr_{routine}_tiles);")
        if self.poses:
            for i, (name, parts) in enumerate(self.poses.items()):
                header.append(f"#define POSE_{name} {i}")
                w, h = self.pose_info[name][:2]
                definitions.append(array(f"parts_{name}", [len(parts), w, h, *(n for part in parts for n in part)]))
            refs = ", ".join("parts_" + name for name in self.poses)
            definitions.append(f"static const uint8_t *const hr_poses[] = {{ {refs} }};")
            definitions.append(f"""
void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED {{
    const uint8_t *p;
    uint8_t n, w, h;
    if (pose >= {len(self.poses)}) return;
    p = hr_poses[pose];
    n = *p++; w = *p++; h = *p++;
    for (; n; --n, p += 4) {{
        int16_t dx = (flip & S_FLIPX) ? (int16_t)w - 8 - p[0] : p[0];
        int16_t dy = (flip & S_FLIPY) ? (int16_t)h - {self.height} - p[1] : p[1];
        hr_sprite(x + dx, y + dy, p[2], p[3] ^ flip);
    }}
}}
""")
        out.header = "\n".join(header)
        definitions.append("void hr_art(void) BANKED {\n    " + "\n    ".join(loads) + "\n}")
        out.files["art_tiles.c"] = module("\n".join(definitions))
        out.before["init"] = "hr_art();"
        return out
