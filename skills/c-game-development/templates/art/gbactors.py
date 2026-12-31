"""Pack 8×8 or 8×16 GBC objects alongside a two-bank background."""

from dataclasses import dataclass

from .gbart import grid
from .gbatlas import TileIndex
from .gbexport import c_array
from .gbtiles import dimensions, tiles


@dataclass(frozen=True)
class Poses:
    banks: tuple
    frames: tuple
    height: int = 8

    @property
    def counts(self):
        """GBDK loads 16-byte tiles, including both halves of a tall object."""
        return tuple(len(data) // 16 for data in self.banks)

    @property
    def slots(self):
        return max(map(len, self.frames))

    def header(self, name):
        """Include once after gb/gb.h. Reserve slots consecutive OAM entries per instance."""
        data = ""
        load = [f"void load_{name}(void) {{", "    uint8_t saved = VBK_REG & 1;"]
        for bank, raw in enumerate(self.banks):
            if raw:
                key = f"{name}_tiles{bank}"
                data += c_array(key, raw)
                load.append(f"    VBK_REG = {bank};")
                load.append(f"    set_sprite_data(0, {self.counts[bank]}, {key});")
        load.extend(["    VBK_REG = saved;", "}", ""])
        # Use offsets so a single large pose never pads every smaller one.
        records = bytearray()
        offsets = []
        for frame in self.frames:
            offsets.append(str(len(records)))
            records.append(len(frame))
            for part in frame:
                records.extend(part)
        data += c_array(name + "_parts", records)
        data += f"const uint16_t {name}_offsets[] = {{" + ", ".join(offsets) + "};\n"
        return data + "\n".join(load) + f"""
#define {name}_slots {self.slots}
void show_{name}(uint8_t slot, uint8_t pose, int16_t x, int16_t y, uint8_t pal) {{
    const uint8_t *part;
    uint8_t count, stop;
    if (slot > {40 - self.slots} || pose >= {len(self.frames)} || pal > 7) return;
    stop = slot + {self.slots};
    part = {name}_parts + {name}_offsets[pose];
    count = *part++;
    while (count--) {{
        if (x <= -8 - (int16_t)part[0] || x >= 160 - (int16_t)part[0] ||
            y <= -{self.height} - (int16_t)part[1] || y >= 144 - (int16_t)part[1]) {{
            hide_sprite(slot);
        }} else {{
            set_sprite_tile(slot, part[2]);
            set_sprite_prop(slot, part[3] | pal);
            move_sprite(slot, x + part[0] + 8, y + part[1] + 16);
        }}
        slot++;
        part += 4;
    }}
    while (slot < stop) {{ hide_sprite(slot); slot++; }}
}}
"""


def _pose_pixels(image):
    """Accept strings and editable character grids. Never reinterpret mixed numeric and ASCII inks."""
    if isinstance(image, str):
        return grid(image)
    if isinstance(image, (list, tuple)) and all(
        isinstance(row, (str, list, tuple)) and all(isinstance(ink, str) for ink in row) for row in image
    ):
        return grid(image)
    return image


def poses(images, *, tall=False):
    """Pack indexed grids or ASCII sketches. Use tall=True with SPRITES_8x16."""
    if type(tall) is not bool:
        raise ValueError("Choose tall=True for 8×16 objects or omit it for 8×8.")
    tiles_per_object = 2 if tall else 1
    height = 8 * tiles_per_object
    stride = 16 * tiles_per_object
    # Reserve tile IDs 128–255 in each bank for the default background.
    capacity = 128 // tiles_per_object
    index = TileIndex()
    frames = []
    for n, pixels in enumerate(images):
        if n >= 255:
            raise ValueError("Split sheets longer than 255 poses.")
        try:
            pixels = _pose_pixels(pixels)
            w, h = dimensions(pixels, tall=tall)
            if w > 160 or h > 144:
                raise ValueError("Image exceeds the 160×144 screen.")
            raw = tiles(pixels, tall=tall)
        except ValueError as error:
            raise ValueError(f"Pose {n}: {error}") from error
        columns = w // 8
        frame = []
        row_counts = {}
        for start in range(0, len(raw), stride):
            tile = raw[start:start + stride]
            if not any(tile):
                continue
            row, col = divmod(start // stride, columns)
            row_counts[row] = row_counts.get(row, 0) + 1
            if row_counts[row] > 10 or len(frame) >= 40:
                raise ValueError(f"Pose {n}, tile row {row}: allow 10 objects per scanline and 40 total.")
            number, flip = index.add(tile)
            if number >= 2 * capacity:
                raise ValueError(f"Pose {n} exceeds 256 unique sprite tiles after flips. Load a separate sheet.")
            bank, slot = divmod(number, capacity)
            frame.append((col * 8, row * height, slot * tiles_per_object, flip | (bank << 3)))
        frames.append(tuple(frame))
    if not index.unique:
        raise ValueError("Supply at least one visible object. Use indices 1–3 for ink.")
    banks = b"".join(index.unique[:capacity]), b"".join(index.unique[capacity:])
    return Poses(banks, tuple(frames), height)
