"""Generate range-checked requests to the optional banked graphics reader."""

from ..compiler.contract import ident, number


def source(game, name, offset, size, *, aligned=False):
    symbol = "DATA_" + ident(name)
    if symbol not in game.tables:
        raise ValueError(f"Define {name} with g.data before uploading it")
    if size > len(game.tables[symbol]):
        raise ValueError(f"{name} needs at least {size} bytes for this upload")
    if isinstance(offset, str):
        if not offset.strip():
            raise ValueError("Give a byte offset or a C expression")
    else:
        number(offset, 0, len(game.tables[symbol]) - size, f"{name} byte offset")
        if aligned and offset % 16:
            raise ValueError("Start each tile upload at a multiple of 16 bytes")
        offset = f"{offset}UL"
    game.use("tile_stream")
    return f"&{symbol}, ({offset})"


def upload(game, table, first, count, offset, sprites, immediate, bank):
    number(count, 1, 255, "tile count")
    number(first, 0, 256 - count, "first tile")
    number(bank, 0, 1 if game.target == "gbc" else 0, "VRAM bank")
    if not isinstance(sprites, bool) or not isinstance(immediate, bool):
        raise ValueError("Use True or False for sprites and immediate")
    at = source(game, table, offset, count * 16, aligned=True)
    flags = ["HR_TILE_SPRITES" if sprites else "HR_TILE_BACKGROUND"]
    if immediate:
        flags.append("HR_TILE_NOW")
    if bank:
        flags.append("HR_TILE_BANK1")
    return f"hr_load_tiles({at}, {first}, {count}, {' | '.join(flags)})"


def upload_map(game, table, x, y, width, height, offset, window, attributes):
    number(width, 1, 32, "map width")
    number(height, 1, 32, "map height")
    number(x, 0, 32 - width, "map x")
    number(y, 0, 32 - height, "map y")
    if not isinstance(window, bool) or not isinstance(attributes, bool):
        raise ValueError("Use True or False for window and attributes")
    if attributes and game.target != "gbc":
        raise ValueError("Color map attributes need a color cartridge")
    at = source(game, table, offset, width * height)
    flags = "HR_MAP_WINDOW" if window else "HR_MAP_BACKGROUND"
    if attributes:
        flags += " | HR_MAP_ATTRIBUTES"
    return f"hr_load_map({at}, {x}, {y}, {width}, {height}, {flags})"
