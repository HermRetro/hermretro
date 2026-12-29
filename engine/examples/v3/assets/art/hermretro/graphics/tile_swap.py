"""Select an existing background pattern by world tile coordinates."""

from ..compiler.contract import ident, number


def word(value, low, label):
    if isinstance(value, str) and value.strip():
        return value
    return number(value, low, 32767, label)


def replace_tile(game, table, x, y, index, size, columns, frames, cursor):
    symbol = "DATA_" + ident(table)
    if symbol not in game.tables:
        raise ValueError(f"Define {table} with g.data before swapping tiles")
    length = len(game.tables[symbol])
    if length % 16:
        raise ValueError(f"Use whole 16-byte background patterns in {table}")
    if type(size) is not int or size not in (8, 16):
        raise ValueError("Choose size=8 or size=16 for a tile swap")
    stride = 0
    if size == 16:
        stride = number(columns, 2, 512, "columns in the source tileset")
        if length % (stride * 16):
            raise ValueError("Use complete rows of 8px tiles for 16px swaps")
    x = word(x, 0, "tile x")
    y = word(y, 0, "tile y")
    index = word(index, 0, "first pattern")
    frames = word(frames, 1, "frame count")
    if type(frames) is int and type(index) is int:
        last = index + (frames - 1) * (size // 8)
        # Column positions repeat within one row's worth of steps, even on an odd-width sheet.
        if stride and any((index + 2 * i) % stride == stride - 1 for i in range(min(frames, stride))):
            raise ValueError(f"A 16px frame crosses the edge of {table}")
        if last > 32767 or last + (stride + 1 if stride else 0) >= length // 16:
            raise ValueError(f"Frame range exceeds {table}")
    if cursor is None:
        if frames != 1:
            raise ValueError("Give cursor= a game field to step through a tile sequence")
        address = "NULL"
    else:
        if ident(cursor) not in game.fields:
            raise ValueError(f"Declare the tile cursor {cursor} with g.state")
        address = f"&{cursor}"
    game.use("world").use("tile_stream")
    guard = "#define HR_REPLACE_TILES 1"
    if guard not in game.headers:
        game.headers.append(guard)
    return f"hr_swap_at(&{symbol}, ({x}), ({y}), ({index}), {stride}, ({frames}), {address})"
