"""Allocate shared graphic patterns, emit the VRAM loader and draw sprite poses."""

from io import BytesIO

from PIL import Image

from ..compiler.contract import ident, number
from ..compiler.emit import Output, array, module
from .aseprite import Aseprite
from .cache import FitCache
from . import metasprites
from .pixels import COLORS, palette, pixels, planar, word
from .poses import emit_poses
from .recolor import Changes, monochrome
from .sheets import Sheet


class Art:
    def __init__(self, height):
        self.height = height
        self.palettes = {"default": palette(COLORS)}
        self.changes = Changes()
        self.monochrome = None
        self.bg = [self.palettes["default"]]
        self.default_used = False
        self.obj = []
        self.tiles = [bytes(16)]
        self._text_blank = None
        self.static = {self.tiles[0]: 0}
        self.patterns = []
        self.poses = {}
        self.pose_info = {}
        self.layers = {}
        self.swaps = {}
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

    def palette_budget(self, palettes=(), *, sprite=False):
        """Count current and proposed slots without allocating them. The first excess index is zero-based."""
        if type(sprite) is not bool or isinstance(palettes, (str, bytes)):
            raise ValueError("Pass a list of palettes and sprite=True for sprite slots")
        bank = self.obj if sprite else self.bg
        slots = set(bank)
        first = None
        for index, values in enumerate(palettes):
            slots.add(self.colors(values))
            if first is None and len(slots) > 8:
                first = index
        return {"used": len(bank), "required": len(slots), "free": max(0, 8 - len(slots)), "first_overflow": first}

    def color(self, values, sprite=False, *, owner="art"):
        bank = self.obj if sprite else self.bg
        colors = self.colors(values)
        if colors not in bank:
            if len(bank) == 8:
                kind = "sprite" if sprite else "background"
                names = [name for name, inks in self.palettes.items() if inks in bank]
                hint = "Reuse an existing set of four colors."
                if names:
                    hint = f"Reuse a palette such as {', '.join(names[:3])}."
                elif sprite:
                    # Transparent ink does not affect sprite pixels. Even so, sharing a slot would
                    # couple later color changes, so leave the choice with the author.
                    def distance(row):
                        return sum(
                            (a - b) ** 2
                            for ink in range(1, 4)
                            for a, b in zip(colors[ink], row[ink], strict=True)
                        )

                    closest = min(bank, key=distance)
                    inks = " ".join(bytes(rgb).hex() for rgb in closest)
                    hint = f'To share slot {bank.index(closest)}, try "{inks}". Check g.art.palette_budget(sprite=True).'
                if owner == "HUD" and names:
                    hint = f'The HUD shares the background bank. Try g.ui.style(palette="{names[0]}").'
                raise ValueError(f"More than eight {kind} palettes at {owner}. {hint}")
            bank.append(colors)
        index = bank.index(colors)
        if not sprite and not index:
            self.default_used = True
        return index

    def text_blank(self):
        """One nonzero tile ID for an intentional blank, shared across all text layers."""
        if self._text_blank is None:
            self._text_blank = self.allocate(bytes(16), animated=True)
        return self._text_blank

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
        index = self.color(colors, owner=f"tile {name}")
        image = pixels(rows, self.bg[index])
        if len(image) != 8 or len(image[0]) != 8:
            raise ValueError(f"{name}: a terrain tile is 8 by 8")
        data = planar(image)
        self.tile_names[name] = (self.allocate(data), index)
        return name

    def sprite(self, name, rows, colors="default", *, behind=False, dmg=0):
        item = metasprites.layer(self, name, rows, colors, behind=behind, dmg=dmg)
        return metasprites.pack(self, name, len(item.image[0]), len(item.image), (item,))

    def metasprite(self, name, size, pieces):
        """Compose a pose from front-to-back layers with independent colors and priority."""
        return metasprites.read(self, name, size, pieces)

    def picture(self, name):
        w, h, _, _ = self.pose_info[name]
        return metasprites.composite(w, h, self.layers[name], self.obj)

    def sheet(self, name, source, *, width=8, height=None, colors="default", frames=None, lazy=False):
        """Use lazy=True to pack only frames indexed by the recipe. Names keep source indices."""
        if type(lazy) is not bool or (lazy and frames is not None):
            raise ValueError("Use lazy=True to index a sheet on demand or frames=[...] for a fixed list")
        sheet = Sheet(self, name, source, width, height, colors)
        return sheet if lazy else sheet.select(frames)

    def aseprite(self, name, source, *, image=None, colors="default"):
        """Import an Aseprite JSON export. Read poses by index or pass **atlas.clip(tag) to actor.animation."""
        return Aseprite(self, name, source, image, colors)

    def swap(self, name, pose, colors):
        """Reuse sprite tiles with another object palette."""
        if ident(name) in self.poses or pose not in self.poses:
            raise ValueError(f"Use a new name and an existing source pose for {name}")
        palette = self.color(colors, True, owner=f"swap {name}")
        self.poses[name] = [(x, y, t, (flags & ~7) | palette) for x, y, t, flags in self.poses[pose]]
        w, h, pixels, _ = self.pose_info[pose]
        self.pose_info[name] = (w, h, pixels, palette)
        self.layers[name] = metasprites.recolored(self.layers[pose], palette)
        self.swaps[name] = pose
        return name

    def stamp(self, name, x, y):
        if name not in self.pose_info:
            return
        for dy, line in enumerate(self.picture(name)):
            for dx, color in enumerate(line):
                if color is not None and 0 <= x + dx < 160 and 0 <= y + dy < 144:
                    self.preview.putpixel((x + dx, y + dy), color)

    def labels(self):
        """Name OAM pieces only when a bitmap identifies one pose unambiguously."""
        owners = {}
        for name, parts in self.poses.items():
            for _, _, tile, flags in parts:
                if flags & metasprites.BANK_FLAG:
                    tile += metasprites.BANK_TILES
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
        monochrome(self.monochrome, plan, header, loads)
        for bank, offset in ((self.bg, 0), (self.obj, 8)):
            if bank:
                name = f"pal_{offset}"
                definitions.append(array(name, [word(c) for p in bank for c in p], "uint16_t"))
                loads.append(f"hr_apply_palette({offset}, {len(bank)}, {name});")
        for tiles, routine in ((self.tiles, "bkg"), (self.patterns, "sprite")):
            if tiles:
                data = b"".join(tiles)
                definitions.append(array(f"hr_{routine}_tiles", data))
                count = len(data) // 16
                first = min(count, metasprites.BANK_TILES) if routine == "sprite" else count
                loads.append(f"set_{routine}_data(0, {first % 256}, hr_{routine}_tiles);")
                if count > first:
                    loads += [
                        "VBK_REG = VBK_ATTRIBUTES;",
                        f"set_sprite_data(0, {count - first}, hr_sprite_tiles + {first * 16});",
                        "VBK_REG = VBK_TILES;",
                    ]
        emit_poses(self, out, header, definitions, plan)
        if "lighting" in plan.packages:
            loads.append("light_dirty = 1;")
        out.header = "\n".join(header)
        definitions.append("void hr_art(void) BANKED {\n    " + "\n    ".join(loads) + "\n}")
        out.files["art_tiles.c"] = module("\n".join(definitions))
        self.changes.compile(out, plan)
        out.before["init"] = "hr_art();"
        return out
