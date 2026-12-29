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
    # Two regions can enter view on the same frame. Bound decoder calls
    # even when a longer span list would save a few more ROM bytes.
    if len(pairs) <= 32:
        return bytes([1, *pairs])
    # Rows often repeat along corridors. Store their byte offsets, avoiding
    # both per-cell decoding and lengthy runs of tiny fills.
    rows = {}
    offsets = bytes(rows.setdefault(bytes(values[i : i + 16]), len(rows) * 16) for i in range(0, 256, 16))
    if len(rows) < 15:
        return b"\x02" + offsets + b"".join(rows)
    return bytes([0, *values])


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


def open_rows(cells, records, solid):
    """At each tile row, count consecutive pixels with no solid tile anywhere across the map."""
    result = bytearray(len(cells))
    span = 0
    for y in reversed(range(len(cells))):
        span = 0 if any(records[t][2] & solid for t in cells[y]) else min(255, span + 8)
        result[y] = span
    return result


def emit_clearance(out, rows, costs):
    """Keep the acceleration table local to the terrain reader. Every room start fits in a byte."""
    if not rows or all(max(spans) < 16 for spans in rows.values()):
        return
    offsets = []
    data = bytearray()
    for name, spans in rows.items():
        offsets.append(len(data))
        data.extend(spans)
        costs[name]["mapBytes"] += len(spans) + (len(rows) > 1)
    code = array("hr_open_pixels", data, private=True)
    if len(rows) > 1:
        code += array("hr_first_row", offsets, private=True)
        code += "\n#define HR_FIRST_ROW hr_first_row[stage]\n"
    else:
        code += "\n#define HR_FIRST_ROW 0\n"
    out.header += "\n#define HR_OPEN_ROWS 1\n"
    out.files["game_clearance.h"] = code


def direct(out, cells, cost):
    """Keep one dense scrolling map beside its reader when packing would cost more."""
    width, height = len(cells[0]), len(cells)
    size = width * height
    # Reserve the rest of the 16 KiB switchable bank for the world runtime.
    if max(width, height) <= 32 or size > min(6144, cost["mapBytes"]):
        return False
    out.header += f"\n#define HR_DIRECT_WIDTH {width}\n#define HR_DIRECT_HEIGHT {height}\n"
    out.files["game_direct.h"] = array("hr_map_data", b"".join(cells), private=True)
    cost.update(mapBytes=size, sharedRegions=0)
    return True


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
    uint8_t encoding=*src++;
    if (!encoding) {{ memcpy(out, src, 256); return; }}
    if (encoding==2) {{
        const uint8_t *rows=src+16;
        for(uint8_t i=0;i<16;++i) {{
            memcpy(out,rows+*src++,16);
            out+=16;
        }}
        return;
    }}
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
