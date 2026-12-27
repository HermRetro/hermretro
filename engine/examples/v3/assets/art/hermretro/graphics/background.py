"""Import a tiled picture as a regular room with a separate symbol layer for gameplay."""

from ..compiler.contract import number
from ..world.layout import symbol
from ..world.maps import mask
from .pixels import planar
from .quantize import convert


def pattern(art, pixels, mirror):
    for flags in (0, 32, 64, 96) if mirror else (0,):
        rows = pixels[::-1] if flags & 64 else pixels
        encoded = planar([line[::-1] for line in rows] if flags & 32 else rows)
        if encoded in art.static:
            return art.static[encoded], flags
    return art.allocate(planar(pixels)), 0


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
):
    art = game.art
    available = 8 - len(art.bg) if game.target == "gbc" else 1
    if slots is None:
        slots = max(1, available)
    number(slots, 1, 8 if game.target == "gbc" else 1, "background palette groups")
    result = convert(image, cache=art.cache, slots=slots, protect=protect, dither=dither, proof=proof)
    width, height = result.image.width // 8, result.image.height // 8
    if markers is not None:
        markers = list(markers)
        if len(markers) != height or any(not isinstance(row, str) or len(row) != width for row in markers):
            raise ValueError(f"{name} needs one marker per tile, {width} columns and {height} rows")
    rules = {mark: mask(flags) for mark, flags in (materials or {}).items()}
    replace = replacements(name, markers, terrain, rules)
    base = len(art.tiles)
    used = {
        group
        for i, group in enumerate(result.indices)
        if not replace or markers[i // width][i % width] not in replace
    }
    palettes = {i: art.color(result.palettes[i]) for i in sorted(used)}
    forms = {record: mark for mark, record in game.world.terrain.items() if ord(mark) >= 0xE000}
    symbols = []
    for i, pixels in enumerate(result.patterns):
        mark = markers[i // width][i % width] if markers else "."
        if mark in replace:
            symbols.append(mark)
            continue
        tile, flip = pattern(art, pixels, game.target == "gbc")
        record = (tile, palettes[result.indices[i]] | flip, rules.get(mark, 0))
        if record not in forms:
            key = chr(0xE000 + len(forms))
            if key in game.world.terrain:
                raise ValueError("Private-use map symbols are reserved for picture tiles")
            forms[record] = key
            game.world.terrain[key] = record
        symbols.append(forms[record])
    rows = ["".join(symbols[i : i + width]) for i in range(0, len(symbols), width)]
    room = game.room(name, rows, controller=controller)
    room.overlay = markers
    art.reports[name] = {**result.report(), "newTiles": len(art.tiles) - base, "cells": len(symbols)}
    if replace:
        art.reports[name].update(
            terrainCells=sum(c in replace for c in symbols), palettes=len(set(palettes.values()))
        )
    if result.lost:
        art.warnings.append(
            f"{name}: {result.lost} high-contrast edges collapsed. Protect outline colors or increase palette slots."
        )
    return room
