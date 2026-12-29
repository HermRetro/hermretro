"""Immutable cartridge tables. Share identical pages across game and plugin data."""

from itertools import chain
from pathlib import Path

from ..graphics.codec import verify_tiles
from .contract import SPEC, ident
from .emit import array

PAGE_BITS = 13
PAGE_SIZE = 1 << PAGE_BITS
INDEX_LIMIT = 4096


def table(name, values):
    if isinstance(values, (list, tuple)):
        if any(type(value) is not int or not 0 <= value <= 255 for value in values):
            raise ValueError(f"{name}: use integers from 0 to 255 for cartridge data")
        values = bytes(values)
    if not isinstance(values, (bytes, bytearray)) or not values:
        raise ValueError(f"{name}: provide nonempty bytes or a list of byte values")
    if len(values) > SPEC["files"]["bytes"]:
        raise ValueError(f"{name}: use at most 2 MiB per table")
    return bytes(values)


def entries(game, plan):
    for name, values in game.tables.items():
        yield "game data", name, values
    for package in plan.packages.values():
        for name, source in package.meta.get("data", {}).items():
            if isinstance(source, str):
                source = (package.folder / source).read_bytes()
            yield package.name, package.prefix + name, table(name, source)


def register_table(game, name, values, check_tiles, tile_height):
    symbol = "DATA_" + ident(name)
    if symbol in game.tables:
        raise ValueError(f"Table {name} is already defined")
    data = table(name, values)
    if check_tiles is not None:
        verify_tiles(name, data, check_tiles, tile_height)
    elif tile_height != 8:
        raise ValueError(f"{name}: give check_tiles with tile_height or omit both for raw data")
    game.tables[symbol] = data
    return symbol


def compile_data(game, plan, out, internal=()):
    pages = {}
    index = []
    fixed = 0
    public = list(entries(game, plan))
    if not public and "tile_stream" in plan.packages:
        raise ValueError("tile_stream needs g.data or a plugin with data tables")
    for owner, symbol, values in chain(public, internal):
        chunks = []
        unique = 0
        for start in range(0, len(values), PAGE_SIZE):
            block = values[start : start + PAGE_SIZE]
            label = pages.get(block)
            if label is None:
                index_number = len(pages)
                label = f"hr_page_{index_number}"
                pages[block] = label
                unique += len(block)
                out.files[f"game_data_{index_number}.c"] = (
                    f"#pragma bank 255\n#include <gb/gb.h>\nBANKREF({label})\n" + array(label, block)
                )
                index.append(f"BANKREF_EXTERN({label})\nextern const uint8_t {label}[];")
            chunks.append(f"{{BANK({label}), {label}}}")
        overhead = 4 + 3 * len(chunks)
        fixed += overhead
        if fixed > INDEX_LIMIT:
            raise ValueError(f"{symbol}: data index over 4 KiB in fixed ROM. Combine small tables or trim data.")
        plan.charge(owner, "rom", unique + overhead)
        plan.data[symbol] = dict(bytes=len(values), pages=len(chunks), uniqueBytes=unique, indexBytes=overhead)
        index.append(f"const hr_data_t {symbol} = {{{len(values)}UL, {{\n" + ",\n".join(chunks) + "\n}};")
    if not index:
        return
    out.header += f"\n#define HR_PAGE_BITS {PAGE_BITS}\n"
    out.public("game_data.h", Path(__file__).with_suffix(".h").read_text())
    out.header += "".join(f"extern const hr_data_t {symbol};\n" for symbol in plan.data)
    out.files["game_data_index.c"] = '#include "game_runtime.h"\n' + "\n".join(index) + "\n"
    out.files["game_data_reader.c"] = Path(__file__).with_suffix(".c").read_text()
