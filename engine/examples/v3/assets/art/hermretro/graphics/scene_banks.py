"""Pack scene-specific VRAM and share identical uploads and map pages across rooms."""

from pathlib import Path

from ..compiler.data import compile_data
from ..compiler.emit import array, module
from .pixels import word
from .scenery import LOCAL, TilePool


def upload(out, index, first, tiles, start, colors):
    """One bank per distinct upload, at most 8 KiB of tile data plus palettes."""
    name = f"hr_scenery_{index}"
    signature = f"void {name}(void) BANKED"
    out.header += f"\n{signature};\n"
    data, calls = [], []
    if tiles:
        data.append(array("patterns", b"".join(tiles), private=True))
        count = min(256 - first, len(tiles))
        if count:
            calls.append(f"set_bkg_data({first}, {count}, patterns);")
        if count < len(tiles):
            calls += [
                "VBK_REG = VBK_ATTRIBUTES;",
                f"set_bkg_data(0, {(len(tiles) - count) % 256}, patterns + {count * 16});",
                "VBK_REG = VBK_TILES;",
            ]
    if colors:
        data.append(array("inks", [word(c) for p in colors for c in p], "uint16_t", private=True))
        calls.append(f"hr_apply_palette({start}, {len(colors)}, inks);")
    out.files[f"game_scenery_{index}.c"] = module(
        "\n".join(data) + f"\n{signature} {{\n    " + "\n    ".join(calls) + "\n}"
    )
    return f"{name}();"


def compile_banks(game, plan, out):
    world, art = game.world, game.art
    if not world.scenery:
        compile_data(game, plan, out)
        return
    out.header += f"""
#define HR_SCENERY {LOCAL}
void hr_load_scenery(void) BANKED;
void hr_scenery_strip(uint16_t x, uint16_t y, uint8_t column, uint8_t count,
                      uint8_t *tiles, uint8_t *attributes) NONBANKED;
"""
    tables, images, cases = {}, {}, []
    peak_tiles = peak_colors = 0
    restore_default = False
    for i, room in enumerate(world.rooms):
        name = room.name
        if name not in world.scenery:
            continue
        scenery = world.scenery[name]
        pool = TilePool(game, name, scenery)
        plane = pool.pack(scenery)
        scenery.plane = plane
        symbol = f"hr_scenery_map_{i}"
        tables[name] = ("room art", symbol, plane)
        colors = tuple(pool.palettes[pool.first_palette :])
        tiles = tuple(pool.tiles)
        detail = art.reports.setdefault(name, {})
        detail.update(
            local=True,
            newTiles=len(tiles),
            palettes=len(pool.colors),
            cells=len(scenery.cells),
            bank1=max(0, pool.first + len(tiles) - 256),
        )
        scenery.budget(world.costs[name], pool)
        peak_tiles = max(peak_tiles, len(tiles))
        peak_colors = max(peak_colors, len(pool.palettes) - len(art.bg))
        restore_default |= not pool.first_palette
        if colors:
            game.lighting.backgrounds[i] = tuple(pool.palettes)
        key = tiles, pool.first_palette, colors
        if key not in images:
            plan.charge("room art", "rom", len(tiles) * 16 + len(colors) * 8)
            images[key] = upload(out, len(images), pool.first, tiles, pool.first_palette, colors)
        cases.append(f"case {i}: DISPLAY_OFF; hr_scene_map = &{symbol};\n        {images[key]} break;")
    plan.charge("room art", "tiles", peak_tiles)
    plan.charge("room art", "palettes", peak_colors)
    plan.charge("room art", "wram", 2)
    reset = ""
    if restore_default:
        default = array("hr_clear_color", [word(c) for c in art.bg[0]], "uint16_t", private=True)
        reset = default + "    hr_apply_palette(0, 1, hr_clear_color);\n"
        plan.charge("room art", "rom", 8)
    out.files["game_scenery.c"] = module(
        """
const hr_data_t *hr_scene_map;
void hr_load_scenery(void) BANKED {
"""
        + reset
        + """
    switch (stage) {
    """
        + "\n    ".join(cases)
        + """
    default: hr_scene_map = NULL; break;
    }
#ifdef HR_USE_lighting
    light_dirty = 1;
#endif
}
"""
    )
    out.files["game_scenery_strip.c"] = Path(__file__).with_name("scene_strip.c").read_text()
    compile_data(game, plan, out, tables.values())
    # Charge shared pages to their first consumer, just like the terrain regions.
    for name, (_, symbol, _) in tables.items():
        data = plan.data[symbol]
        size = data["uniqueBytes"] + data["indexBytes"]
        world.costs[name]["artBytes"] = size
        world.costs[name]["mapBytes"] += size
        world.size += size
