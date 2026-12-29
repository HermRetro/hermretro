"""Pack pose tables for native drawing. One-piece games share a two-byte lookup per pose."""

from ..compiler.emit import array


def emit_poses(art, out, header, definitions, plan):
    if not art.poses:
        return
    header.extend(f"#define POSE_{name} {i}" for i, name in enumerate(art.poses))
    count = len(art.poses)
    # A shared invisible sprite is common for regions and script anchors.
    empty = [name for name, parts in art.poses.items() if not parts]
    if len(empty) == 1:
        header.append(f"#define HR_EMPTY_POSE POSE_{empty[0]}")
    single = [
        len(parts) == 1 and parts[0][:2] == (0, 0) and art.pose_info[name][:2] == (8, art.height)
        for name, parts in art.poses.items()
    ]
    if all(single):
        header += [
            "#define HR_SINGLE_POSES 1",
            f"#define HR_POSE_COUNT {count}",
            "extern const uint8_t hr_single[][2];",
        ]
        entries = ", ".join(f"{{{parts[0][2]}, {parts[0][3]}}}" for parts in art.poses.values())
        # Actor rendering reads this table directly across banks.
        out.files["art_single.c"] = '#include "art.h"\nconst uint8_t hr_single[][2] = {' + entries + "};\n"
        definitions.append("""
void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED {
    if (pose >= HR_POSE_COUNT) return;
    const uint8_t *piece = hr_single[pose];
    hr_sprite(x, y, piece[0], piece[1] ^ flip);
}
""")
        return

    renderers = sorted({"actors", "combat", "particles"} & plan.packages.keys())
    if any(single) and renderers:
        # Each renderer reads a table in its own bank. Attribute 255 is
        # outside the compiler's palette/flip bits and selects multipart art.
        header.extend(["#define HR_MIXED_POSES 1", f"#define HR_POSE_COUNT {count}"])
        entries = [
            f"{{{parts[0][2]}, {parts[0][3]}}}" if direct else "{0, 255}"
            for parts, direct in zip(art.poses.values(), single, strict=True)
        ]
        out.files["game_single.h"] = "static const uint8_t hr_single[][2] = { " + ", ".join(entries) + " };\n"
        for plugin in renderers:
            plan.charge(plugin, "rom", count * 2)

    # Repeated multipart poses can share their offsets and flags as well as their tiles.
    tables = {}
    refs = []
    for name, parts in art.poses.items():
        width, height = art.pose_info[name][:2]
        record = (len(parts), width, height, *(n for part in parts for n in part))
        if record not in tables:
            tables[record] = f"parts_{name}"
            definitions.append(array(tables[record], record, private=True))
        refs.append(tables[record])
    definitions.append("static const uint8_t *const hr_poses[] = { " + ", ".join(refs) + " };")
    definitions.append(draw_many(count, art.height))


def draw_many(count, height):
    return f"""
void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED {{
    const uint8_t *p;
    uint8_t n, w, h;
    if (pose >= {count}) return;
    p = hr_poses[pose];
    n = *p++; w = *p++; h = *p++;
    /* A fully visible, unflipped group needs one bounds and capacity check.
       Round the last piece up so a short pose never spills over the HUD. */
    uint8_t high = (h + {height - 1}) & {256 - height};
    if (!flip && (uint16_t)x <= 160u - w && (uint16_t)y <= 144u - high &&
        (y + high <= hr_window_top || y >= hr_window_bottom || x + w <= hr_window_left)) {{
        OAM_item_t *piece = hr_reserve_sprites(n);
        if (piece) {{
            uint8_t left = x + 8, top = y + 16;
            while (n--) {{
                piece->x = left + *p++;
                piece->y = top + *p++;
                piece->tile = *p++;
                piece->prop = *p++;
                ++piece;
            }}
            return;
        }}
    }}
    for (; n; --n, p += 4) {{
        int16_t dx = (flip & S_FLIPX) ? (int16_t)w - 8 - p[0] : p[0];
        int16_t dy = (flip & S_FLIPY) ? (int16_t)h - {height} - p[1] : p[1];
        hr_sprite(x + dx, y + dy, p[2], p[3] ^ flip);
    }}
}}
"""
