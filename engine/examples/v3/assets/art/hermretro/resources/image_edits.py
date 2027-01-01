"""Update named graphics without overwriting deduplicated tiles owned by another asset."""

from ..graphics import metasprites
from ..graphics.pixels import palette, pixels, planar


def recolor(game, changes):
    # Resolve every source before changing a bank, so A and B can swap.
    art = game.art
    replacements = {}
    for name, edit in changes.items():
        before = art.palettes[name]
        others = [k for k, colors in art.palettes.items() if colors == before and k != name]
        if others:
            raise ValueError(f"palette:{name} shares colors with {others}. Change the named sprite or tile instead")
        replacements[before] = palette(edit["colors"])
    for bank in (art.bg, art.obj):
        for index, colors in enumerate(bank):
            bank[index] = replacements.get(colors, colors)
    for name in changes:
        art.palettes[name] = replacements[art.palettes[name]]
    if replacements:
        for scenery in game.world.scenery.values():
            scenery.recolor(replacements)


def replace_tile(game, name, changes):
    art, world = game.art, game.world
    old, group = art.tile_names[name]
    source = art.tiles[old]
    if art.static.get(source) != old:
        raise ValueError(f"tile:{name}: edit animated frames at their source")
    colors = changes.get("colors", art.bg[group])
    bank = art.color(colors, owner="tile " + name)
    tile = old
    if "pixels" in changes:
        rows = pixels(changes["pixels"], art.bg[bank])
        if len(rows) != 8 or len(rows[0]) != 8:
            raise ValueError(f"tile:{name} needs 8 by 8 pixels")
        data = planar(rows)
        shared = any(key != name and slot == old for key, (slot, _) in art.tile_names.items())
        if not old or shared or data in art.static or world.uses_picture_tile(old):
            tile = art.allocate(data)
        else:
            # Keep single-owner replacements in place, even with all 256 slots occupied.
            del art.static[source]
            art.tiles[old] = data
            art.static[data] = old
    art.tile_names[name] = (tile, bank)
    world.replace_tile(name, tile, bank)


def repack(art, changes):
    # Sprite patterns are packed per pose, sharing flips. Rebuild the whole
    # pattern set to reclaim unused slots and preserve the order of pose IDs.
    original, layers = art.pose_info, art.layers
    art.poses = {}
    art.patterns = []
    art.pose_info = {}
    art.layers = {}
    art.warnings = [warning for warning in art.warnings if not warning.endswith(" is fully transparent")]
    for name, (w, h, _, bank) in original.items():
        edits = changes.get(name, {})
        colors = edits.get("colors", art.obj[bank])
        if "pieces" in edits:
            if len(edits) != 1:
                raise ValueError(f"sprite:{name}: give colors and pixels inside each piece")
            art.swaps.pop(name, None)
            art.metasprite(name, (w, h), edits["pieces"])
        elif name in art.swaps and "pixels" not in edits:
            art.swap(name, art.swaps[name], colors)
        elif "pixels" in edits:
            art.swaps.pop(name, None)
            if len(layers[name]) > 1:
                raise ValueError(f"sprite:{name}: edit pieces to preserve the individual layers")
            flags = layers[name][0].flags
            art.sprite(name, edits["pixels"], colors, behind=bool(flags & 128), dmg=(flags >> 4) & 1)
        else:
            parts = layers[name]
            if "colors" in edits:
                parts = metasprites.recolored(parts, art.color(colors, True, owner=f"sprite {name}"))
            metasprites.pack(art, name, w, h, parts)
