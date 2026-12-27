"""Import a tiled picture as a regular room with a separate symbol layer for gameplay."""

from ..compiler.contract import number
from ..world.maps import mask
from .pixels import planar
from .quantize import convert


def pattern(art, pixels, mirror):
    for flags in (0, 32, 64, 96) if mirror else (0,):
        rows = pixels[::-1] if flags & 64 else pixels
        encoded = planar([line[::-1] for line in rows] if flags & 32 else rows)
        if encoded in art.tiles:
            return art.tiles.index(encoded), flags
    if len(art.tiles) >= 256:
        raise ValueError(
            "Background exceeds 256 unique tiles. Repeat 8x8 motifs, reduce dithering or use g.illustration for a still."
        )
    art.tiles.append(planar(pixels))
    return len(art.tiles) - 1, 0


def background(
    game,
    name,
    image,
    *,
    markers=None,
    materials=None,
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
    result = convert(image, slots=slots, protect=protect, dither=dither, proof=proof)
    width, height = result.image.width // 8, result.image.height // 8
    if markers is not None:
        markers = list(markers)
        if len(markers) != height or any(not isinstance(row, str) or len(row) != width for row in markers):
            raise ValueError(f"{name} needs one marker per tile, {width} columns and {height} rows")
    rules = {mark: mask(flags) for mark, flags in (materials or {}).items()}
    base = len(art.tiles)
    palettes = [art.color(value) for value in result.palettes]
    if len(art.bg) > 8:
        raise ValueError(f"{name}: choose fewer palettes or reuse existing ones. {available} still free.")
    forms = {record: mark for mark, record in game.world.terrain.items() if ord(mark) >= 0xE000}
    symbols = []
    for i, pixels in enumerate(result.patterns):
        tile, flip = pattern(art, pixels, game.target == "gbc")
        mark = markers[i // width][i % width] if markers else "."
        terrain = (tile, palettes[result.indices[i]] | flip, rules.get(mark, 0))
        if terrain not in forms:
            key = chr(0xE000 + len(forms))
            if key in game.world.terrain:
                raise ValueError("Private-use map symbols are reserved for picture tiles")
            forms[terrain] = key
            game.world.terrain[key] = terrain
        symbols.append(forms[terrain])
    rows = ["".join(symbols[i : i + width]) for i in range(0, len(symbols), width)]
    room = game.room(name, rows, controller=controller)
    room.overlay = markers
    art.reports[name] = {**result.report(), "newTiles": len(art.tiles) - base, "cells": len(symbols)}
    if result.lost:
        art.warnings.append(
            f"{name}: {result.lost} high-contrast edges collapsed. Protect outline colors or increase palette slots."
        )
    return room
