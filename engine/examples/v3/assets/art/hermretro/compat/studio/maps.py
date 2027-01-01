"""Compile indexed GB Studio backgrounds and collision planes into editable V3 terrain."""

import re
from dataclasses import dataclass
from io import BytesIO

from PIL import Image

from ...compiler.contract import number
from ...graphics.scenery import Scenery
from ...world.terrain import mask

RUN = re.compile(r"([a-fA-F0-9]{2})(?:!|([a-fA-F0-9]{1,6})\+)")
PROPS = ("", "ladder", "rise", "fall", "rise half_low", "fall half_low", "rise half_high", "fall half_high")
FACES = ("ledge", "ceiling", "wall_left", "wall_right")


def collision(value):
    faces = value & 15
    material = "solid" if faces == 15 else " ".join(name for i, name in enumerate(FACES) if faces & (1 << i))
    # Studio's controller uses 0x70 for slopes and ladders. Keep the spare
    # bit available to the game's own logic, independently of those shapes.
    marker = " tagged" if value & 0x80 else ""
    return mask(material + " " + PROPS[(value >> 4) & 7] + marker)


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
    return bytes(raw)


def image(catalog, kind, uid, *, source=None):
    if (kind, uid) in catalog.pictures:
        return catalog.pictures[kind, uid]
    try:
        data = catalog.asset(kind, uid) if source is None else source
        with Image.open(BytesIO(data), formats=("PNG",)) as im:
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


def indices(picture):
    """GB Studio indexes the green channel for backgrounds and monochrome UI."""
    return picture.getchannel("G").point([3 if g < 65 else 2 if g < 130 else 1 if g < 205 else 0 for g in range(256)])


def tileset(catalog, uid):
    catalog.get("tileset", uid)
    source = image(catalog, "tileset", uid)
    if source.width % 8 or source.height % 8:
        raise ValueError(f"Use whole 8px patterns in tileset {uid}")
    return source


def colors(catalog, scene, slot, *, sprite=False):
    return catalog.palettes.bind(scene, slot, sprite)


class Backgrounds:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.remaining = 262144
        self.floors = {}

    def plane(self, kind, resource, field, size):
        data = unpack(resource.get(field, ""), size)
        if len(data) < size:
            path = self.catalog.paths[kind, resource["id"]]
            self.catalog.diag.note(f"{path}: filled {size - len(data)} trailing {field} cells with zero as in Studio.")
            return data.ljust(size, b"\0")
        return data

    def missing(self, scene, width, height):
        """Suggest one existing same-size image. Never choose between alternatives."""
        catalog = self.catalog
        matches = [
            uid
            for uid, row in catalog.by_type["background"].items()
            if (row.get("width"), row.get("height")) == (width, height)
            and catalog.files.get(catalog.paths["background", uid].removesuffix(".gbsres"))
        ]
        if len(matches) == 1:
            catalog.diag.overrides["scene:" + scene["id"]] = {"backgroundId": matches[0]}
        raise ValueError(
            f"Missing background reference. Choose a {width}x{height} tile image from p.ids('background') and override backgroundId."
        )

    def artwork(self, scene, bg, picture, attrs):
        catalog = self.catalog
        uid = bg["id"]
        override = None
        if bg.get("monoOverrideId"):
            path = catalog.paths["background", uid].removesuffix(".png.gbsres") + ".mono.png"
            if path in catalog.files:
                override = image(catalog, "mono", uid, source=catalog.files[path])
                if override.size != picture.size:
                    raise ValueError(f"{path}: the monochrome and color backgrounds must be the same size")
            else:
                catalog.diag.note(f"Missing {path}. Using the original PNG for tile indices.")
        if bg.get("autoColor") and catalog.options.get("colorMode", "mono") != "mono":
            from .auto_colors import extract

            key = "automatic", uid
            if key not in catalog.pictures:
                hint = indices(override) if override is not None else None
                catalog.pictures[key] = extract(catalog, bg, picture, hint)
            palettes, slots, patterns = catalog.pictures[key]
            catalog.palettes.automatic[scene["id"]] = palettes
            return patterns, bytes((v & 0xF8) | s for v, s in zip(attrs, slots, strict=True))
        indexed = indices(override if override is not None else picture)
        return [
            indexed.crop((x, y, x + 8, y + 8)).tobytes()
            for y in range(0, picture.height, 8)
            for x in range(0, picture.width, 8)
        ], attrs

    def room(self, scene):
        catalog = self.catalog
        uid = scene["id"]
        kind = scene.get("type")
        if not isinstance(kind, str) or kind not in CONTROLLERS:
            raise ValueError(f"Unsupported scene type {kind!r}")
        if scene.get("tilesetId"):
            tileset(catalog, scene["tilesetId"])
            catalog.diag.note(
                "V3 repacks shared tilesets per room. Use tile coordinates instead of fixed VRAM indices."
            )
        name = catalog.name("scene", uid)
        width = number(scene.get("width"), 20, 255, "scene width")
        height = number(scene.get("height"), 18, 255, "scene height")
        total = width * height
        self.remaining -= total
        if self.remaining < 0:
            raise ValueError("Split projects larger than 262144 scene cells")
        if scene.get("backgroundId") in ("", None):
            self.missing(scene, width, height)
        bg = catalog.get("background", scene.get("backgroundId"))
        picture = image(catalog, "background", bg["id"])
        if picture.size != (width * 8, height * 8):
            raise ValueError(f"Expected {width * 8}x{height * 8} background, got {picture.size}")
        collisions = self.plane("scene", scene, "collisions", total)
        stationary = all(cell & 15 == 15 for cell in collisions) and catalog.repairs.apply(
            "stationary", catalog.paths["scene", uid]
        )
        self.floors[uid] = Floor(width, height, collisions, stationary)
        attrs = self.plane("background", bg, "tileColors", total)
        if any(a & 8 for a in attrs):
            raise ValueError("V3 allocates VRAM banks. Remove explicit bank 1 flags from tileColors.")
        auto = bg.get("autoTileFlipOverride", catalog.options.get("autoTileFlipEnabled", True))
        if type(auto) is not bool:
            raise ValueError("Use true or false for automatic tile flips")
        # Studio regenerates flip bits when the color-only optimizer runs.
        flip_mask = (
            0 if auto and self.game.target == "gbc" or catalog.options.get("colorMode", "mono") == "mono" else 96
        )
        if any(a & 128 for a in attrs) and self.game.target != "gbc":
            raise ValueError("Priority tiles require a color-only target")
        patterns, attrs = self.artwork(scene, bg, picture, attrs)
        palettes = {i: self.game.art.colors(colors(catalog, scene, i)) for i in {a & 7 for a in attrs}}
        scenery = Scenery(width, height)
        flags = {c: collision(c) for c in set(collisions)}
        rows = []
        for y in range(height):
            row = []
            for x in range(width):
                i = y * width + x
                tile = patterns[i]
                attr = attrs[i]
                mark = scenery.add(
                    self.game.world, tile, palettes[attr & 7], flags[collisions[i]], attr & 128, flip=attr & flip_mask
                )
                row.append(mark)
            rows.append("".join(row))
        self.game.world.scenery[name] = scenery
        return self.game.room(name, rows, controller="none" if stationary else CONTROLLERS[kind])


@dataclass(frozen=True)
class Floor:
    width: int
    height: int
    cells: bytes
    stationary: bool

    def clear(self, body, x, y):
        if not (0 <= x <= self.width * 8 - body.width and 0 <= y <= self.height * 8 - body.height):
            return False
        return self.stationary or all(
            self.cells[j * self.width + i] & 15 != 15
            for j in range(y // 8, (y + body.height - 1) // 8 + 1)
            for i in range(x // 8, (x + body.width - 1) // 8 + 1)
        )

    def nearest(self, body, start_x, start_y):
        """Find the nearest legal settings tile using the actual collision box."""
        candidates = (
            ((x - start_x) ** 2 + (y - start_y) ** 2, y, x)
            for y in range(self.height)
            for x in range(self.width)
            if self.clear(body, x * 8 + body.left, y * 8 + body.top)
        )
        match = min(candidates, default=None)
        return {} if match is None else {"startX": match[2], "startY": match[1]}

    def spawn(self, body):
        for y in range(0, self.height * 8, 8):
            for x in range(0, self.width * 8, 8):
                if self.clear(body, x, y):
                    return body.placement(x - body.left, y - body.top)
        raise ValueError("No clear player start in this scene")
