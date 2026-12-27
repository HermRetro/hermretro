"""Allocate shared graphic patterns, emit the VRAM loader and draw sprite poses."""

from io import BytesIO

from PIL import Image

from ..compiler.contract import ident, number
from ..compiler.emit import Output, array, module
from .cache import FitCache
from .pixels import COLORS, block, palette, pixels, planar, word


class Art:
    def __init__(self, height):
        self.height = height
        self.palettes = {"default": palette(COLORS)}
        self.bg = [self.palettes["default"]]
        self.obj = []
        self.tiles = [bytes(16)]
        self.static = {self.tiles[0]: 0}
        self.patterns = []
        self.poses = {}
        self.pose_info = {}
        self.tile_names = {}
        self.clips = {}
        self.preview = Image.new("RGB", (160, 144), self.palettes["default"][0])
        self.warnings = []
        self.reports = {}
        self.cache = FitCache()

    def color(self, values, sprite=False):
        bank = self.obj if sprite else self.bg
        colors = (
            self.palettes[values] if isinstance(values, str) and values in self.palettes else palette(values)
        )
        if colors not in bank:
            if len(bank) == 8:
                raise ValueError(
                    f"More than eight {'sprite' if sprite else 'background'} palettes. Share colors."
                )
            bank.append(colors)
        return bank.index(colors)

    def allocate(self, data, *, animated=False):
        """Animation slots never share storage, even with identical initial art."""
        if not animated and data in self.static:
            return self.static[data]
        if len(self.tiles) == 256:
            raise ValueError("Over 256 background tiles. Reuse 8x8 motifs, reduce dithering or use a still.")
        index = len(self.tiles)
        self.tiles.append(data)
        if not animated:
            self.static[data] = index
        return index

    def tile(self, name, rows, colors="default"):
        ident(name)
        index = self.color(colors)
        image = pixels(rows, self.bg[index])
        if len(image) != 8 or len(image[0]) != 8:
            raise ValueError(f"{name}: a terrain tile is 8 by 8")
        data = planar(image)
        self.tile_names[name] = (self.allocate(data), index)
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
                    flipped = [
                        row[::-1] if flags & 32 else row for row in piece[:: (-1 if flags & 64 else 1)]
                    ]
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

    def sheet(self, name, source, *, width=8, height=None, colors="default"):
        number(width, 1, 64, "frame width")
        height = number(height if height is not None else self.height, 1, 64, "frame height")
        image = source if isinstance(source, Image.Image) else Image.open(source)
        if image.width % width or image.height % height:
            raise ValueError(f"{name}: frame size {width}x{height} does not divide the sheet")
        number((image.width // width) * (image.height // height), 1, 255, "sheet frames")
        poses = []
        for y in range(0, image.height, height):
            for x in range(0, image.width, width):
                piece = image.crop((x, y, x + width, y + height))
                poses.append(self.sprite(f"{name}_{len(poses)}", piece, colors))
        return poses

    def swap(self, name, pose, colors):
        """Reuse sprite tiles with another object palette."""
        if ident(name) in self.poses or pose not in self.poses:
            raise ValueError(f"Use a new name and an existing source pose for {name}")
        palette = self.color(colors, True)
        self.poses[name] = [(x, y, t, (flags & ~7) | palette) for x, y, t, flags in self.poses[pose]]
        w, h, pixels, _ = self.pose_info[pose]
        self.pose_info[name] = (w, h, pixels, palette)
        return name

    def stamp(self, name, x, y):
        if name not in self.pose_info:
            return
        _, _, image, p = self.pose_info[name]
        for dy, line in enumerate(image):
            for dx, c in enumerate(line):
                if c and 0 <= x + dx < 160 and 0 <= y + dy < 144:
                    self.preview.putpixel((x + dx, y + dy), self.obj[p][c])

    def labels(self):
        """Name OAM pieces only when a bitmap identifies one pose unambiguously."""
        owners = {}
        for name, parts in self.poses.items():
            for _, _, tile, _ in parts:
                data = self.patterns[tile // (self.height // 8)]
                owners.setdefault(data, set()).add(name)
        return {data.hex(): next(iter(names)) for data, names in owners.items() if len(names) == 1}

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
        header = [
            "void hr_art(void) BANKED;",
            "void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED;",
        ]
        for key, (tile, color) in self.tile_names.items():
            header.extend([f"#define TILE_{key} {tile}", f"#define PAL_{key} {color}"])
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
                loads.append(f"set_{routine}_data(0, {len(data) // 16 % 256}, hr_{routine}_tiles);")
        if self.poses and all(
            len(parts) == 1 and parts[0][:2] == (0, 0) and self.pose_info[name][:2] == (8, self.height)
            for name, parts in self.poses.items()
        ):
            # A one-piece sprite needs no call or switched bank to look up a pose.
            header += [
                "#define HR_SINGLE_POSES 1",
                f"#define HR_POSE_COUNT {len(self.poses)}",
                "extern const uint8_t hr_single[][2];",
            ]
            entries = ", ".join(f"{{{parts[0][2]}, {parts[0][3]}}}" for parts in self.poses.values())
            out.files["art_single.c"] = (
                '#include "art.h"\nconst uint8_t hr_single[][2] = {' + entries + "};\n"
            )
        if self.poses:
            for i, (name, parts) in enumerate(self.poses.items()):
                header.append(f"#define POSE_{name} {i}")
                w, h = self.pose_info[name][:2]
                definitions.append(
                    array(f"parts_{name}", [len(parts), w, h, *(n for part in parts for n in part)])
                )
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
        if "lighting" in plan.packages:
            loads.append("light_dirty = 1;")
        out.header = "\n".join(header)
        definitions.append("void hr_art(void) BANKED {\n    " + "\n    ".join(loads) + "\n}")
        out.files["art_tiles.c"] = module("\n".join(definitions))
        out.before["init"] = "hr_art();"
        return out
