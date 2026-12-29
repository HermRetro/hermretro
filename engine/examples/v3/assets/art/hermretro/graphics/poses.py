"""Pack pose tables for native drawing. One-piece games share a two-byte lookup per pose."""

from ..compiler.emit import array


def relative_pieces(parts):
    """GBDK metasprites store signed deltas from the last piece, in drawing order."""
    # All origins fit the 64px pose canvas. No delta can be -128,
    # which GBDK reserves for the end of the list.
    x = y = 0
    for left, top, tile, flags in parts:
        yield from ((top - y) & 255, (left - x) & 255, tile, flags)
        x, y = left, top
    yield 128  # metasprite_end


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
        plan.charge("art", "rom", count * 2)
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

    renderers = sorted({"actors", "combat", "particles", "projectiles"} & plan.packages.keys())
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

    emit_groups(art, definitions, plan)


def bounds(art, name, parts):
    # A partly filled tile still covers a full OAM cell. Its edge can
    # extend past the canvas, especially on offset layers.
    width, height = art.pose_info[name][:2]
    right = max((p[0] + 8 for p in parts), default=0)
    bottom = max((p[1] + art.height for p in parts), default=0)
    return len(parts), width, height, right, bottom


def emit_groups(art, definitions, plan):
    # A cast of equal-sized characters can share the same five bounds
    # in the draw routine. Mixed layouts keep them in each record.
    layouts = {name: bounds(art, name, parts) for name, parts in art.poses.items()}
    shapes = set(layouts.values())
    shared = shapes.pop() if len(shapes) == 1 and all(art.poses.values()) else None
    tables = {}
    refs = []
    for name, parts in art.poses.items():
        record = (() if shared else layouts[name]) + tuple(relative_pieces(parts))
        if record not in tables:
            tables[record] = f"parts_{name}"
            definitions.append(array(tables[record], record, private=True))
        refs.append(tables[record])
    definitions.append("static const uint8_t *const hr_poses[] = { " + ", ".join(refs) + " };")
    plan.charge("art", "rom", 2 * len(refs) + sum(map(len, tables)))
    definitions.append(draw_many(len(refs), art.height, shared))


def draw_many(count, height, shared):
    if shared:
        n, w, h, right, bottom = shared
        layout = f"uint8_t n = {n}, w = {w}, h = {h}, right = {right}, bottom = {bottom};"
    else:
        layout = """uint8_t n = *p++, w = *p++, h = *p++;
    if (!n) return;
    uint8_t right = *p++, bottom = *p++;"""
    return f"""
#include <gb/metasprites.h>
void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED {{
    if (pose >= {count}) return;
    const uint8_t *p = hr_poses[pose];
    {layout}
    /* One capacity check for a visible group. Fall back to individual
       pieces at the screen, window or OAM limit to preserve priority. */
    if (!flip && (uint16_t)x <= 160u - right && (uint16_t)y <= 144u - bottom &&
        ((uint8_t)(y + bottom) <= hr_window_top || (uint8_t)y >= hr_window_bottom ||
         (uint8_t)(x + right) <= hr_window_left)) {{
        uint8_t slot = hr_claim_sprites(n);
        if (slot != 255) {{
            move_metasprite_ex((const metasprite_t *)p, 0, 0, slot, x + 8, y + 16);
            return;
        }}
    }}
    int8_t left = 0, top = 0;
    for (; n; --n, p += 4) {{
        top += (int8_t)p[0];
        left += (int8_t)p[1];
        int16_t dx = (flip & S_FLIPX) ? (int16_t)w - 8 - left : left;
        int16_t dy = (flip & S_FLIPY) ? (int16_t)h - {height} - top : top;
        hr_sprite(x + dx, y + dy, p[2], p[3] ^ flip);
    }}
}}
"""
