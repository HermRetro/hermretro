"""Import a tiled picture as a regular room with a separate symbol layer for gameplay."""

from collections.abc import Mapping

from ..compiler.contract import number
from ..world.layout import symbol
from ..world.terrain import mask
from .canvas import Canvas
from .composite import pattern
from .pixels import block, pixels
from .quantize import convert
from .scenery import Scenery


def _cell(game, rows, palette, material):
    tile, flip = pattern(game.art, rows, game.target == "gbc")
    return game.world.picture_tile(tile, palette | flip, material)


def tiles(game, image, colors, material):
    """Slice an exact indexed picture into reusable map rows for layout.stamp."""
    flags = mask(material)
    if isinstance(image, Canvas):
        number(image.width * image.height, 1, 512 * 512, "map stamp pixel count")
        if colors != "default":
            raise ValueError("Set colors on the canvas before slicing it into tiles")
        data = image.picture()
        width = data.image.width // 8
        banks = [game.art.color(bank, owner="picture tiles") for bank in data.palettes]
        cells = [
            _cell(game, rows, banks[group], flags) for rows, group in zip(data.patterns, data.indices, strict=True)
        ]
        return ["".join(cells[i : i + width]) for i in range(0, len(cells), width)]
    rows = pixels(image, game.art.colors(colors))
    width, height = len(rows[0]), len(rows)
    if width % 8 or height % 8 or width * height > 512 * 512:
        raise ValueError("Use 8-pixel multiples up to 262144 pixels per map stamp")
    bank = game.art.color(colors, owner="picture tiles")
    return [
        "".join(_cell(game, block(rows, x, y), bank, flags) for x in range(0, width, 8)) for y in range(0, height, 8)
    ]


def replacements(name, markers, terrain, rules):
    """Only explicit symbols replace the artwork. Other markers describe it."""
    if not isinstance(terrain, (str, list, tuple, set, frozenset)):
        raise ValueError(f"{name}: give terrain as a string of marker symbols")
    selected = {symbol(mark) for mark in terrain}
    if not selected:
        return set()
    if not markers:
        raise ValueError(f"{name}: supply markers for the terrain layer")
    if conflict := selected & rules.keys():
        raise ValueError(f"{name}: put materials for {min(conflict)!r} on g.terrain instead")
    if missing := selected - set("".join(markers)):
        raise ValueError(f"{name}: terrain marker {min(missing)!r} is missing from the overlay")
    return selected


def background(
    game,
    name,
    image,
    *,
    markers=None,
    materials=None,
    terrain="",
    slots=None,
    protect=(),
    dither=False,
    proof=None,
    controller=None,
    local=None,
):
    if local is not None and type(local) is not bool:
        raise ValueError(f"{name}: local must be True, False or None for automatic allocation")
    if isinstance(markers, Mapping) or (materials is not None and not isinstance(materials, Mapping)):
        raise ValueError(
            f"{name}: pass tile rows to markers and assign collision flags by symbol, "
            "e.g. markers=rows, materials={'#':'solid', '=':'ledge'}"
        )
    rules = {symbol(mark): mask(flags) for mark, flags in (materials or {}).items()}
    art = game.art
    available = (7 if local else 8 - len(art.bg)) if game.target == "gbc" else 1
    exact_limit = 1 if game.target == "compatible" else slots
    if slots is None:
        slots = max(1, available)
    number(slots, 1, 8 if game.target == "gbc" else 1, "background palette groups")
    if isinstance(image, Canvas):
        if protect or dither:
            raise ValueError("Canvas indices are exact. Use protect and dither for RGB images.")
        result = image.picture()
        if proof:
            result.image = result.preview
            result.proof(proof)
    else:
        result = convert(image, cache=art.cache, slots=slots, protect=protect, dither=dither, proof=proof)
    width, height = result.image.width // 8, result.image.height // 8
    if markers is not None:
        markers = list(markers)
        if len(markers) != height or any(not isinstance(row, str) or len(row) != width for row in markers):
            raise ValueError(f"{name} needs one marker per tile, {width} columns and {height} rows")
    replace = replacements(name, markers, terrain, rules)
    base = len(art.tiles)
    used = {
        group for i, group in enumerate(result.indices) if not replace or markers[i // width][i % width] not in replace
    }
    if isinstance(image, Canvas) and exact_limit is not None and len(used) > exact_limit:
        raise ValueError(f"{name} uses {len(used)} palette groups. The limit is {exact_limit}. Share canvas colors.")
    palettes = {i: art.colors(result.palettes[i]) for i in sorted(used)}
    if local is None:
        # Leave space for later terrain definitions, animation and a font. Keep
        # small pictures on the cheaper shared path, including legacy recipes.
        distinct = {
            (bytes(p for line in rows for p in line), result.indices[i], rules.get(mark, 0))
            for i, rows in enumerate(result.patterns)
            if (mark := markers[i // width][i % width] if markers else ".") not in replace
        }
        local = (
            len(distinct) + max(len(game.world.terrain), base) > 208 or len(set(art.bg).union(palettes.values())) > 8
        )
    scenery = Scenery(width, height) if local and used else None
    if not scenery:
        palettes = {i: art.color(values, owner=f"background {name}") for i, values in palettes.items()}
    symbols = []
    for i, cell in enumerate(result.patterns):
        mark = markers[i // width][i % width] if markers else "."
        if mark in replace:
            symbols.append(mark)
            if scenery:
                scenery.cells.append(None)
            continue
        colors, flags = palettes[result.indices[i]], rules.get(mark, 0)
        if scenery:
            raw = bytes(p for line in cell for p in line)
            symbols.append(scenery.add(game.world, raw, colors, flags))
        else:
            symbols.append(_cell(game, cell, colors, flags))
    rows = ["".join(symbols[i : i + width]) for i in range(0, len(symbols), width)]
    room = game.room(name, rows, controller=controller)
    if scenery:
        game.world.scenery[name] = scenery
    room.overlay = markers
    art.reports[name] = {**result.report(), "newTiles": len(art.tiles) - base, "cells": len(symbols)}
    if replace:
        art.reports[name].update(terrainCells=sum(c in replace for c in symbols), palettes=len(set(palettes.values())))
    if result.lost:
        art.warnings.append(
            f"{name}: {result.lost} high-contrast edges collapsed. Protect outline colors or increase palette slots."
        )
    return room
