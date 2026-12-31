"""Pack ordered hardware pieces without flattening priority, palettes or overlapping artwork."""

from dataclasses import dataclass, replace

from ..compiler.contract import LIMITS, ident, number
from .pixels import block, pixels, planar

MAX_WIDTH = 8 * LIMITS["scanline"]
MAX_HEIGHT = 64
# The signed background tile area starts at 0x8800 in each VRAM bank.
BANK_TILES = LIMITS["sprite_tiles"]
BANK_FLAG = 8


@dataclass(frozen=True)
class Layer:
    x: int
    y: int
    image: list
    bank: int
    flags: int


def layer(art, name, source, colors, *, x=0, y=0, behind=False, dmg=0):
    if type(behind) is not bool:
        raise ValueError(f"{name}: use behind=True for background priority")
    flags = (128 if behind else 0) | (number(dmg, 0, 1, "DMG object palette") << 4)
    bank = art.color(colors, True, owner=f"sprite {name}")
    return Layer(x, y, pixels(source, art.obj[bank], True), bank, flags)


def recolored(layers, bank):
    return tuple(replace(item, bank=bank) for item in layers)


def read(art, name, size, pieces):
    if not isinstance(size, (tuple, list)) or len(size) != 2:
        raise ValueError(f"{name}: give a (width,height) canvas")
    width = number(size[0], 1, MAX_WIDTH, "sprite width")
    height = number(size[1], 1, MAX_HEIGHT, "sprite height")
    if not isinstance(pieces, (tuple, list)) or not 1 <= len(pieces) <= 40:
        raise ValueError(f"{name}: give 1 to 40 sprite layers, front first")
    layers = []
    for i, piece in enumerate(pieces):
        if (
            not isinstance(piece, dict)
            or "pixels" not in piece
            or piece.keys() - {"x", "y", "pixels", "colors", "behind", "dmg"}
        ):
            raise ValueError(f"{name} layer {i}: use pixels with optional x, y, colors, behind and dmg")
        x = number(piece.get("x", 0), 0, width - 1, "layer x")
        y = number(piece.get("y", 0), 0, height - 1, "layer y")
        item = layer(
            art,
            name,
            piece["pixels"],
            piece.get("colors", "default"),
            x=x,
            y=y,
            behind=piece.get("behind", False),
            dmg=piece.get("dmg", 0),
        )
        if x + len(item.image[0]) > width or y + len(item.image) > height:
            raise ValueError(f"{name} layer {i} exceeds its {width} by {height} canvas")
        layers.append(item)
    return pack(art, name, width, height, tuple(layers))


def parts(art, item):
    image = item.image
    for top in range(0, len(image), art.height):
        for left in range(0, len(image[0]), 8):
            piece = block(image, left, top, art.height)
            original = planar(piece)
            if not any(original):
                continue
            for flip in (0, 32, 64, 96):
                flipped = [row[::-1] if flip & 32 else row for row in piece[:: (-1 if flip & 64 else 1)]]
                pattern = planar(flipped)
                if pattern in art.patterns:
                    break
            else:
                art.patterns.append(original)
                pattern, flip = original, 0
            tile = art.patterns.index(pattern) * (art.height // 8)
            flags = item.bank | item.flags | flip
            # Store the hardware address for all renderers, including weather.
            # The plan checks total capacity against the game's target before emission.
            if tile >= BANK_TILES:
                tile -= BANK_TILES
                flags |= BANK_FLAG
            yield (left + item.x, top + item.y, tile, flags)


def composite(width, height, layers, palettes=None):
    result = [[None if palettes is not None else 0] * width for _ in range(height)]
    for item in reversed(layers):
        for y, line in enumerate(item.image, item.y):
            for x, ink in enumerate(line, item.x):
                if ink:
                    result[y][x] = palettes[item.bank][ink] if palettes is not None else ink
    return result


def pack(art, name, width, height, layers):
    if ident(name) in art.poses:
        raise ValueError(f"Sprite {name} already exists. Choose another pose name.")
    if width > MAX_WIDTH or height > MAX_HEIGHT:
        raise ValueError(f"{name}: use background tiles for pieces larger than {MAX_WIDTH} by {MAX_HEIGHT} pixels")
    packed = [part for item in layers for part in parts(art, item)]
    if len(packed) > 40:
        raise ValueError(f"{name} uses {len(packed)} sprite pieces. Split its body into background tiles.")
    if not packed:
        art.warnings.append(f"{name} is fully transparent")
    art.poses[name] = packed
    art.layers[name] = layers
    art.pose_info[name] = (width, height, composite(width, height, layers), layers[0].bank)
    return name
