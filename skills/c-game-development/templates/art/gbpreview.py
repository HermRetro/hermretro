"""Source-art previews and estimates. Check final timing, allocation and priority on the running ROM."""

from .gbart import blank, blit
from .gbexport import c_array
from .gbtiles import palette, tiles


def _size(image):
    width = len(image[0]) if image else 0
    if not width or any(len(row) != width for row in image):
        raise ValueError("Use a nonempty rectangular frame.")
    return width, len(image)


def sheet(frames, columns=4, *, gap=1, ink=0):
    """Arrange frames or rooms in reading order, keeping each upper-left anchor."""
    if not frames or columns < 1 or gap < 0:
        raise ValueError("Supply frames, positive columns and a nonnegative gap.")
    sizes = [_size(frame) for frame in frames]
    w = max(width for width, _ in sizes) + gap
    h = max(height for _, height in sizes) + gap
    columns = min(columns, len(frames))
    rows = (len(frames) + columns - 1) // columns
    image = blank(columns * w - gap, rows * h - gap, ink)
    for i, frame in enumerate(frames):
        blit(image, frame, (i % columns) * w, (i // columns) * h)
    return image


def animation(name, frames, ticks, *, tall=False, clip=False, loop=True):
    """Contiguous 2bpp images. Optionally generate a clip for the editable C animation component."""
    if not frames or len(frames) != len(ticks) or any(type(t) is not int or not 1 <= t <= 255 for t in ticks):
        raise ValueError("Supply one duration of 1–255 updates per frame.")
    if len({_size(frame) for frame in frames}) != 1:
        raise ValueError("Keep frame dimensions constant.")
    data = b"".join(tiles(frame, tall=tall) for frame in frames)
    code = c_array(name + "_tiles", data)
    if not clip:
        return code + c_array(name + "_ticks", ticks)
    if len(frames) > 255:
        raise ValueError("Split clips longer than 255 frames.")
    pairs = ", ".join(f"{{{i},{t}}}" for i, t in enumerate(ticks))
    return (
        '#include "animation.h"\n'
        + code
        + f"const animation_frame_t {name}_frames[] = {{{pairs}}};\n"
        + f"const animation_clip_t {name}_clip = {{{name}_frames, {len(ticks)}, {int(bool(loop))}}};\n"
    )


def compact(palettes):
    """Merge identical hardware palettes, retaining order and the original pixel indices."""
    unique, slots, remap = [], {}, []
    for colors in palettes:
        packed = palette(colors)
        if packed not in slots:
            slots[packed] = len(unique)
            unique.append(list(colors))
        remap.append(slots[packed])
    return unique, remap


def swatches(palettes, size=8):
    """Return a grid and RGB8 swatches at GBC precision, one row per palette."""
    if not palettes or type(size) is not int or size < 1:
        raise ValueError("Supply palettes and positive swatch size.")
    colors = []
    for row in palettes:
        palette(row)
        colors.extend(tuple((c >> 3) * 255 // 31 for c in rgb) for rgb in row)
    pixels = [[(y // size) * 4 + x // size for x in range(4 * size)] for y in range(len(palettes) * size)]
    return pixels, colors


def scene(background, sprites, palettes):
    """Layer (name, x, y, frame, slot) sprites back to front in screen pixels. Index 0 is transparent."""
    pixels, colors = background
    image = [list(row) for row in pixels]
    for row in palettes:
        palette(row)
    for name, x, y, frame, slot in sprites:
        if type(slot) is not int or not 0 <= slot < len(palettes):
            raise ValueError(f"Missing palette {slot} for {name}.")
        _size(frame)
        base = len(colors) + 4 * slot
        if any(type(ink) is not int or not 0 <= ink <= 3 for row in frame for ink in row):
            raise ValueError(f"Use indices 0–3 for {name}.")
        layer = [[base + ink if ink else None for ink in row] for row in frame]
        blit(image, layer, x, y)
    return image, [*colors, *(color for row in palettes for color in row)]


def budget(sprites, *, tall=False, room=None, bg_first=0, sprite_first=0):
    """Estimate full rectangular frames in OAM. X clipping and transparent pixels do not remove slots."""
    if type(sprite_first) is not int or not 0 <= sprite_first <= 255 or (tall and sprite_first % 2):
        raise ValueError("Use sprite tile 0–255, even for tall objects.")
    height = 16 if tall else 8
    rows = [[] for _ in range(144)]
    objects, tile_count, slots = 0, 0, set()
    for name, _, y, frame, slot in sprites:
        w, h = _size(frame)
        if w % 8 or h % height:
            raise ValueError(f"Pad {name} to whole 8x{height} objects.")
        if type(slot) is not int or not 0 <= slot <= 7:
            raise ValueError(f"Use palette 0–7 for {name}.")
        slots.add(slot)
        objects += w // 8 * (h // height)
        tile_count += w // 8 * (h // 8)
        for line in range(max(0, y), min(144, y + h)):
            rows[line].extend([name] * (w // 8))
    line = max(range(144), key=lambda i: len(rows[i]))
    peak = len(rows[line])
    result = {
        "objects": objects,
        "tiles": tile_count,
        "palettes": sorted(slots),
        "peak": peak,
        "line": line if peak else None,
        "actors": list(dict.fromkeys(rows[line])),
        "overflow": sum(len(row) > 10 for row in rows),
        "over40": objects > 40,
        "over256": sprite_first + tile_count > 256,
    }
    if room is not None:
        # Standard GBDK signed background addressing, both sets in one VRAM bank.
        data = room.data(first=bg_first)
        count = len(data["tiles"]) // 16
        left = max(128, bg_first, sprite_first)
        right = min(bg_first + count, sprite_first + tile_count)
        result.update(
            background_tiles=count,
            background_palettes=sorted(set(data["attrs"])),
            overlap=(left, right - 1) if left < right else None,
        )
    return result


def dialogue(text, font, width=160, height=144, *, spacing=0, leading=0):
    """Measure authored lines using character-to-grid glyphs. Keep spaces, line breaks and wording intact."""
    if not font or min(width, height) < 1 or min(spacing, leading) < 0:
        raise ValueError("Supply glyphs, positive bounds and nonnegative text spacing.")
    sizes = {char: _size(bitmap) for char, bitmap in font.items()}
    line_height = max(h for _, h in sizes.values())
    widths = []
    for line in text.split("\n"):
        try:
            widths.append(sum(sizes[c][0] for c in line) + max(0, len(line) - 1) * spacing)
        except KeyError as exc:
            raise ValueError(f"Missing glyph {exc}.") from exc
    total = len(widths) * (line_height + leading) - leading
    return {
        "widths": widths,
        "height": total,
        "wide": [i for i, n in enumerate(widths) if n > width],
        "below": max(0, total - height),
    }


def hud(image, x, y, text, font, *, spacing=0, leading=0, transparent=0):
    """Draw text on a copy. Reject clipping so layout problems are visible before the build."""
    w, h = _size(image)
    fit = dialogue(text, font, w - x, h - y, spacing=spacing, leading=leading)
    if min(x, y) < 0 or fit["wide"] or fit["below"]:
        raise ValueError(f"Text at {(x, y)} would clip: {fit}.")
    output = [list(row) for row in image]
    step = max(map(len, font.values())) + leading
    for j, line in enumerate(text.split("\n")):
        left = x
        for char in line:
            glyph = font[char]
            blit(output, glyph, left, y + j * step, transparent=transparent)
            left += len(glyph[0]) + spacing
    return output
