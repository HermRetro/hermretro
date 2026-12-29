"""Compile indexed GB Studio backgrounds and collision planes into editable V3 terrain."""

import re
from dataclasses import dataclass
from io import BytesIO

from PIL import Image

from ...compiler.contract import number

RUN = re.compile(r"([a-fA-F0-9]{2})(?:!|([a-fA-F0-9]{1,6})\+)")
MATERIALS = {0: "", 1: "ledge", 15: "solid", 16: "ladder", 32: "rise", 48: "fall"}
DMG = ["FFFFFF", "AAAAAA", "555555", "000000"]
CONTROLLERS = {
    "TOPDOWN": "grid",
    "ADVENTURE": "topdown",
    "PLATFORM": "platformer",
    "LOGO": "none",
    "SHMUP": "shooter",
    "POINTNCLICK": "pointer",
}


def unpack(data, size):
    if data in ("", None, []):
        return bytes(size)
    if isinstance(data, list) and len(data) == size:
        return bytes(number(value, 0, 255, "cell") for value in data)
    if not isinstance(data, str):
        raise ValueError(f"Expected {size} cells or a compressed 4.x tile plane")
    raw = bytearray()
    position = 0
    while position < len(data):
        run = RUN.match(data, position)
        if not run:
            raise ValueError(f"Malformed tile data at offset {position}")
        count = int(run[2] or "1", 16)
        if not 1 <= count <= size - len(raw):
            raise ValueError(f"Invalid tile run at offset {position} for {size} cells")
        raw.extend(bytes([int(run[1], 16)]) * count)
        position = run.end()
    if len(raw) != size:
        raise ValueError(f"Expected {size} cells, got {len(raw)}")
    return bytes(raw)


def image(catalog, kind, uid):
    if (kind, uid) in catalog.pictures:
        return catalog.pictures[kind, uid]
    try:
        with Image.open(BytesIO(catalog.asset(kind, uid)), formats=("PNG",)) as im:
            if max(im.size) > 4096 or im.width * im.height > 4_194_304:
                raise ValueError("Use a smaller source image")
            catalog.pixel_budget -= im.width * im.height
            if catalog.pixel_budget < 0:
                raise ValueError("Split projects with more than 8 megapixels of active artwork")
            converted = im.convert("RGBA")
            catalog.pictures[kind, uid] = converted
            return converted
    except (OSError, Image.DecompressionBombError) as exc:
        raise ValueError(f"Unreadable {kind} PNG: {exc}") from None


def colors(catalog, scene, slot, *, sprite=False):
    def select(row, key):
        ids = row.get(key, [])
        if not isinstance(ids, list):
            raise ValueError(f"{key} needs a list of palettes")
        return ids[slot] if slot < len(ids) else ""

    local = "spritePaletteIds" if sprite else "paletteIds"
    default = "defaultSpritePaletteIds" if sprite else "defaultBackgroundPaletteIds"
    uid = select(scene, local) or select(catalog.options, default) or "dmg"
    if uid == "dmg" or catalog.options.get("colorMode") == "mono":
        palette = DMG
    else:
        palette = catalog.get("palette", uid).get("colors")
        if (
            not isinstance(palette, list)
            or len(palette) != 4
            or not all(isinstance(c, str) and re.fullmatch(r"#?[a-fA-F0-9]{6}", c) for c in palette)
        ):
            raise ValueError(f"Invalid palette {uid}")
    return tuple(palette[i] for i in ((0, 0, 1, 3) if sprite else range(4)))


class Backgrounds:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.tiles = {}
        self.remaining = 262144
        self.floors = {}

    def room(self, scene):
        catalog = self.catalog
        uid = scene["id"]
        kind = scene.get("type")
        if not isinstance(kind, str) or kind not in CONTROLLERS:
            raise ValueError(f"Unsupported scene type {kind!r}")
        if scene.get("tilesetId"):
            raise ValueError("Replace shared tileset references with a background")
        name = catalog.name("scene", uid)
        width = number(scene.get("width"), 20, 255, "scene width")
        height = number(scene.get("height"), 18, 255, "scene height")
        total = width * height
        self.remaining -= total
        if self.remaining < 0:
            raise ValueError("Split projects larger than 262144 scene cells")
        bg = catalog.get("background", scene.get("backgroundId"))
        picture = image(catalog, "background", bg["id"])
        if picture.size != (width * 8, height * 8):
            raise ValueError(f"Expected {width * 8}x{height * 8} background, got {picture.size}")
        if bg.get("autoColor"):
            raise ValueError("Supply an indexed four-shade background for automatic color art")
        collisions = unpack(scene.get("collisions", ""), total)
        self.floors[uid] = Floor(width, height, collisions)
        attrs = unpack(bg.get("tileColors", ""), total)
        if unknown := sorted(set(collisions) - MATERIALS.keys()):
            raise ValueError(f"Unsupported collision bytes {unknown[:8]}")
        if any(a & 0x78 for a in attrs):
            raise ValueError("Unsupported background tile flags. Use palette indices and priority only.")
        if any(a & 128 for a in attrs) and self.game.target != "gbc":
            raise ValueError("Priority tiles require a color-only target")
        palettes = {i: colors(catalog, scene, i) for i in {a & 7 for a in attrs}}
        indexed = picture.getchannel("G").point(
            [3 if g < 65 else 2 if g < 130 else 1 if g < 205 else 0 for g in range(256)]
        )
        rows = []
        for y in range(height):
            row = []
            for x in range(width):
                i = y * width + x
                tile = indexed.crop((x * 8, y * 8, x * 8 + 8, y * 8 + 8)).tobytes()
                attr = attrs[i]
                mark = self._mark(tile, palettes[attr & 7], MATERIALS[collisions[i]], attr & 128)
                row.append(mark)
            rows.append("".join(row))
        return self.game.room(name, rows, controller=CONTROLLERS[kind])

    def _mark(self, data, palette, material, priority):
        key = data, palette, material, priority
        if key not in self.tiles:
            if len(self.tiles) >= 254:
                raise ValueError("Use at most 254 distinct background tile, material and palette combinations")
            mark = chr(0xE000 + len(self.tiles))
            pattern = ["".join(".123"[c] for c in data[i : i + 8]) for i in range(0, 64, 8)]
            self.game.terrain(mark, pattern, material, colors=palette)
            if priority:
                world = self.game.world
                tile, attributes, flags = world.terrain[mark]
                world.terrain[mark] = (tile, attributes | priority, flags)
            self.tiles[key] = mark
        return self.tiles[key]


@dataclass(frozen=True)
class Floor:
    width: int
    height: int
    cells: bytes

    def clear(self, body, x, y):
        if not (0 <= x <= self.width * 8 - body.width and 0 <= y <= self.height * 8 - body.height):
            return False
        return all(
            self.cells[j * self.width + i] != 15
            for j in range(y // 8, (y + body.height - 1) // 8 + 1)
            for i in range(x // 8, (x + body.width - 1) // 8 + 1)
        )

    def spawn(self, body):
        for y in range(0, self.height * 8, 8):
            for x in range(0, self.width * 8, 8):
                if self.clear(body, x, y):
                    return body.placement(x - body.left, y - body.top)
        raise ValueError("No clear player start in this scene")
