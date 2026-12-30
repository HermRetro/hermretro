"""Pack 8×8 GBC sprite objects for use alongside a full two-bank background."""

from dataclasses import dataclass

from .gbatlas import TileIndex
from .gbexport import c_array
from .gbtiles import tiles


@dataclass(frozen=True)
class Poses:
    banks: tuple
    frames: tuple

    @property
    def counts(self):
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
            y <= -8 - (int16_t)part[1] || y >= 144 - (int16_t)part[1]) {{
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


def poses(images):
    """One sheet for all actors. Index 0 is transparent. Tile IDs 128–255 stay free for backgrounds."""
    index = TileIndex()
    frames = []
    for n, pixels in enumerate(images):
        if n >= 255:
            raise ValueError("Split sheets longer than 255 poses.")
        if len(pixels) > 144 or any(len(row) > 160 for row in pixels):
            raise ValueError(f"Pose {n} exceeds the 160×144 screen.")
        raw = tiles(pixels)
        columns = len(pixels[0]) // 8
        frame = []
        row_counts = {}
        for start in range(0, len(raw), 16):
            tile = raw[start:start + 16]
            if not any(tile):
                continue
            row, col = divmod(start // 16, columns)
            row_counts[row] = row_counts.get(row, 0) + 1
            if row_counts[row] > 10 or len(frame) >= 40:
                raise ValueError(f"Pose {n}, tile row {row}: allow 10 objects per scanline and 40 total.")
            number, flip = index.add(tile)
            if number >= 256:
                raise ValueError(f"Pose {n} exceeds 256 unique sprite tiles after flips. Load a separate sheet.")
            frame.append((col * 8, row * 8, number % 128, flip | (8 if number >= 128 else 0)))
        frames.append(tuple(frame))
    if not index.unique:
        raise ValueError("Supply at least one visible object. Use indices 1–3 for ink.")
    banks = b"".join(index.unique[:128]), b"".join(index.unique[128:])
    return Poses(banks, tuple(frames))
