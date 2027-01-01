"""Make edge variants from a base pattern. North, east, south and west are bits 0..3."""

from ..compiler.contract import number
from ..graphics.pixels import pixels


def connected(world, mark, pattern, material="", colors="default", *, edge=3):
    number(edge, 0, 3, "outline color")
    art = world.game.art
    template = pixels(pattern, art.bg[art.color(colors, owner=f"connected terrain {mark}")])
    if len(template) != 8 or len(template[0]) != 8:
        raise ValueError("Use an 8 by 8 tile as the base for connected terrain")
    variants = {}
    for bits in range(15):
        tile = [row.copy() for row in template]
        for i in range(8):
            if not bits & 1:
                tile[0][i] = edge
            if not bits & 2:
                tile[i][7] = edge
            if not bits & 4:
                tile[7][i] = edge
            if not bits & 8:
                tile[i][0] = edge
        variants[bits] = tile
    world.define(mark, template, material, colors, variants=variants)
