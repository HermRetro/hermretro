"""Pack deduplicated terrain regions into ROM banks with local decoders."""

from ..compiler.emit import array, module


def runs(values):
    """Byte pairs, count then tile. Raw storage bounds worst-case size."""
    pairs = []
    for item in values:
        if pairs and pairs[-1] == item and pairs[-2] < 255:
            pairs[-2] += 1
        else:
            pairs.extend((1, item))
    return bytes([1, *pairs]) if len(pairs) < 256 else bytes([0, *values])


def regions(rows):
    width, height = len(rows[0]), len(rows)
    for y in range(0, height, 16):
        for x in range(0, width, 16):
            yield runs(
                [
                    rows[j][i] if j < height and i < width else 0
                    for j in range(y, y + 16)
                    for i in range(x, x + 16)
                ]
            )


def pack(out, regions, slots):
    # The tiny lookup lives beside the index. The decoder runs in the data's own bank.
    pieces = []
    data, offsets = bytearray(), []
    for region in regions:
        if len(data) + len(region) + 2 * len(offsets) > 13000:
            pieces.append((data, offsets))
            data, offsets = bytearray(), []
        offsets.append(len(data))
        data.extend(region)
    pieces.append((data, offsets))
    calls, declarations = [], []
    base = 0
    for i, (data, offsets) in enumerate(pieces):
        fn = f"void hr_region_{i}(uint16_t n, uint8_t *out) BANKED"
        declarations.append(fn + ";")
        calls.append(f"    if (k < {base + len(offsets)}) {{ hr_region_{i}(k - {base}, out); return; }}")
        out.files[f"game_region_{i}.c"] = module(
            array(f"hr_offset_{i}", offsets, "uint16_t")
            + array(f"hr_data_{i}", data)
            + f"""
{fn} {{
    const uint8_t *src = hr_data_{i} + hr_offset_{i}[n];
    uint16_t left = 256;
    if (!*src++) {{ memcpy(out, src, 256); return; }}
    while (left) {{
        uint8_t count = *src++;
        memset(out, *src++, count);
        left -= count;
        out += count;
    }}
}}
"""
        )
        base += len(offsets)
    out.files["game_regions.c"] = module(
        "\n".join(declarations)
        + "\n"
        + array("hr_index", slots, "uint16_t")
        + "void hr_region(uint16_t id, uint8_t *out) BANKED {\n    uint16_t k = hr_index[id];\n"
        + "\n".join(calls)
        + "\n}"
    )
