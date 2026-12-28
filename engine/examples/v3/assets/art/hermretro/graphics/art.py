"""Allocate shared graphic patterns, emit the VRAM loader and draw sprite poses."""

from io import BytesIO

from PIL import Image

from ..compiler.contract import ident, number
from ..compiler.emit import Output, array, module
from .cache import FitCache
from .pixels import COLORS, block, palette, pixels, planar, word
from .poses import emit_poses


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
        self.draws = set()
        self.tile_names = {}
        self.clips = {}
        self.preview = Image.new("RGB", (160, 144), self.palettes["default"][0])
        self.warnings = []
        self.reports = {}
        self.cache = FitCache()

    def colors(self, values):
        if isinstance(values, str) and values in self.palettes:
            return self.palettes[values]
        return palette(values)

    def color(self, values, sprite=False):
        bank = self.obj if sprite else self.bg
        colors = self.colors(values)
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
        if ident(name) in self.poses:
            raise ValueError(f"Sprite {name} already exists. Choose another pose name.")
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

    def sheet(self, name, source, *, width=8, height=None, colors="default", frames=None):
        """Select zero-based frames in reading order. Pose names keep the original frame number."""
        number(width, 1, 64, "frame width")
        height = number(height if height is not None else self.height, 1, 64, "frame height")
        image = source if isinstance(source, Image.Image) else Image.open(source)
        if image.width > 4096 or image.height > 4096:
            raise ValueError(f"{name}: use a sprite sheet up to 4096 pixels per side")
        if image.width % width or image.height % height:
            raise ValueError(f"{name}: frame size {width}x{height} does not divide the sheet")
        columns = image.width // width
        total = columns * (image.height // height)
        if frames is None:
            if total > 255:
                raise ValueError(f"{name} has {total} sheet frames. Pick up to 255 with frames=[0,2,...]")
            frames = range(total)
        if not isinstance(frames, (list, tuple, range)):
            raise ValueError("Choose sheet frames with a list of zero-based frame numbers")
        number(len(frames), 1, 255, "selected sheet frames")
        for frame in frames:
            number(frame, 0, total - 1, f"{name} sheet frame")
        if len(set(frames)) < len(frames):
            raise ValueError("Select each frame once and repeat the pose in your animation")
        poses = []
        for frame in frames:
            x, y = frame % columns * width, frame // columns * height
            piece = image.crop((x, y, x + width, y + height))
            poses.append(self.sprite(f"{name}_{frame}", piece, colors))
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
        if missing := self.draws - self.poses.keys():
            raise ValueError(f"Define {sorted(missing)} with g.sprite before drawing")
        number(len(self.poses), 0, 255, "pose count")
        plan.charge("art", "tiles", len(self.tiles))
        plan.charge("art", "sprite_tiles", len(self.patterns) * self.height // 8)
        plan.charge("art", "palettes", len(self.bg))
        plan.charge("art", "sprite_palettes", len(self.obj))
        patterns = len(self.tiles) * 16 + sum(map(len, self.patterns))
        plan.charge("art", "rom", patterns + (len(self.bg) + len(self.obj)) * 8)
        # With signed tile indices 128..255 share memory with sprite tiles 128..255.
        definitions = []
        header = [
            "void hr_art(void) BANKED;",
            "void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED;",
        ]
        palette_fn = "hrp_palettes_set" if "palettes" in plan.packages else "hr_palette"
        if "transition" in plan.packages:
            palette_fn = "hrp_transition_palette"
        header.append(f"#define hr_apply_palette {palette_fn}")
        for key, (tile, color) in self.tile_names.items():
            header.extend([f"#define TILE_{key} {tile}", f"#define PAL_{key} {color}"])
        loads = []
        for bank, offset in ((self.bg, 0), (self.obj, 8)):
            if bank:
                name = f"pal_{offset}"
                definitions.append(array(name, [word(c) for p in bank for c in p], "uint16_t"))
                loads.append(f"hr_apply_palette({offset}, {len(bank)}, {name});")
        for tiles, routine in ((self.tiles, "bkg"), (self.patterns, "sprite")):
            if tiles:
                data = b"".join(tiles)
                definitions.append(array(f"hr_{routine}_tiles", data))
                loads.append(f"set_{routine}_data(0, {len(data) // 16 % 256}, hr_{routine}_tiles);")
        emit_poses(self, out, header, definitions, plan)
        if "lighting" in plan.packages:
            loads.append("light_dirty = 1;")
        out.header = "\n".join(header)
        definitions.append("void hr_art(void) BANKED {\n    " + "\n    ".join(loads) + "\n}")
        out.files["art_tiles.c"] = module("\n".join(definitions))
        out.before["init"] = "hr_art();"
        return out
