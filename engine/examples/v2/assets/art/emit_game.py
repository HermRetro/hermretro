"""Lower an editable game to ordinary C. Emit only the actors, tests and drawing used."""

import json
import re
from textwrap import indent

from expressions import constant

UNIT = '#pragma bank 255\n#include "art_hr.h"\n'
HELPERS = {
    "dx": "#define hr_dx (((held & J_RIGHT) != 0) - ((held & J_LEFT) != 0))",
    "dy": "#define hr_dy (((held & J_DOWN) != 0) - ((held & J_UP) != 0))",
    "min": "#define hr_min(a,b) ((a) < (b) ? (a) : (b))",
    "max": "#define hr_max(a,b) ((a) > (b) ? (a) : (b))",
    "clamp": "static int16_t hr_clamp(int16_t a, int16_t lo, int16_t hi) { return lo > hi ? hi : a < lo ? lo : a > hi ? hi : a; }",
    "abs": "static int16_t hr_abs(int16_t a) { return a < 0 ? (int16_t)(0u - (uint16_t)a) : a; }",
    "sign": "static int16_t hr_sign(int16_t a) { return (a > 0) - (a < 0); }",
    "mod": """static int16_t hr_mod(int16_t a, int16_t b) {
    int16_t r = a % b;
    return r < 0 ? r + b : r;
}""",
    "div": """static int16_t hr_div(int16_t a, int16_t b) {
    return a / b - (a % b < 0);
}""",
    "near": """static uint8_t hr_near(int16_t x1, int16_t y1, int16_t x2, int16_t y2, int16_t radius) {
    uint16_t u = x1 > x2 ? (uint16_t)x1 - x2 : (uint16_t)x2 - x1;
    uint16_t v = y1 > y2 ? (uint16_t)y1 - y2 : (uint16_t)y2 - y1;
    return radius > 0 && u < (uint16_t)radius && v < (uint16_t)radius;
}""",
}


def independent(game):
    # Pure rules and room tables need the runtime ABI, not the list of sprite
    # poses. Native code is allowed to use every asset declaration.
    if game.custom or game.declarations:
        return UNIT
    return '#pragma bank 255\n#define HR_NO_ART\n#include "art_hr.h"\n'


def module(source, includes=UNIT):
    # Do not emit unrelated arithmetic into every ROM bank.
    extra = [code for key, code in HELPERS.items() if re.search(rf"\bhr_{key}\b", source)]
    return includes + "\n".join([*extra, source]) + "\n"


def declarations(game, own_loop):
    header = [
        "#ifndef HR_GAME_H",
        "#define HR_GAME_H",
        '#include "core.h"',
        f"#define HR_ROOMS {len(game.layouts)}",
        "void hr_enter(int16_t room_index, uint8_t fresh) BANKED;",
        "void hr_paint(void) BANKED;",
    ]
    if own_loop:
        header.append("void hr_step(void) BANKED;")
    globals_ = [f"int16_t {k};" for k in ("stage", "age", "won", "lost", *game.initial)]
    for k, pool in game.pools.items():
        fields = ", ".join(pool.fields)
        header.append(f"typedef struct {{ int16_t {fields}; uint8_t active; }} hr_{k}_t;")
        globals_.append(f"hr_{k}_t {k}[{pool.size}];")
    header.extend("extern " + line for line in globals_)
    header.extend([game.declarations, "#endif", ""])
    return "\n".join(header), "\n".join(globals_)


def room_data(game):
    # Data and code are in different translation units. Coordinates, timings,
    # enemy counts within capacity and starting values do not change the rules.
    shapes = ["const scene_t *hr_picture;"]
    load = ["stage = hr_index;", "age = won = lost = 0;"]
    stride = 2
    for k in game.initial:
        shapes.append(f"int16_t {k};")
        prefix = "if (hr_fresh) " if k in game.kept else ""
        load.append(f"{prefix}{k} = hr_room->{k};")
        stride += 2
    for k, pool in game.pools.items():
        shapes.append(f"hr_{k}_t {k}[{pool.size}];")
        load.append(f"memcpy({k}, hr_room->{k}, sizeof({k}));")
        stride += pool.size * (2 * len(pool.fields) + 1)
    if any(n is None for n, _ in game.layouts):
        load.append("if (hr_room->hr_picture) scene(hr_room->hr_picture); else clear();")
    else:
        load.append("scene(hr_room->hr_picture);")
    capacity = 12000 // stride
    if not capacity:
        raise ValueError("Room data exceeds 12000 bytes. Use smaller actor groups or custom banked data.")
    rows = []
    for i in range(len(game.layouts)):
        picture, state, groups = game.layout(i)
        values = ["&" + picture if picture else "0", *map(constant, state.values())]
        for group in groups.values():
            items = ["{" + ", ".join([*map(constant, item), "1"]) + "}" for item in group]
            values.append("{" + (", ".join(items) or "{0}") + "}")
        rows.append("    {" + ", ".join(values) + "},")
    files, access, entries = {}, [], []
    check = "if (hr_index < 0 || hr_index >= HR_ROOMS) { lost = 1; return; }"
    entry = "void hr_enter(int16_t hr_index, uint8_t hr_fresh) BANKED"
    for start in range(0, len(rows), capacity):
        key = f"hr_read_{start}"
        call = f"void {key}(int16_t hr_index, uint8_t hr_fresh) BANKED"
        single = len(rows) <= capacity
        access.append(call + ";")
        entries.append(f"if (hr_index < {start + capacity}) {{ {key}(hr_index,hr_fresh); return; }}")
        body = [
            '#include <string.h>',
            "typedef struct {",
            *("    " + v for v in shapes),
            "} hr_room_t;",
            "static const hr_room_t hr_rooms[] = {",
            *rows[start : start + capacity],
            "};",
            (entry if single else call) + " {",
            "    const hr_room_t *hr_room;",
            *([f"    {check}"] if single else []),
            *([] if game.kept else ["    (void)hr_fresh;"]),
            f"    hr_room = &hr_rooms[hr_index - {start}];",
            *("    " + v for v in load),
            "}",
            "",
        ]
        names = sorted({n for n, _ in game.layouts[start : start + capacity] if n is not None})
        pictures = "".join(f"extern const scene_t {n};\n" for n in names)
        files[f"art_hr_map{start}.c"] = independent(game) + pictures + "\n".join(body)
    if len(files) > 1:
        files["art_hr_enter.c"] = independent(game) + "\n".join(
            [*access, entry + " {", "    " + check, *("    " + v for v in entries), "}", ""]
        )
    return files


def lines(game, rules):
    for item in rules:
        body = "\n".join(effect.c for effect in item.effects)
        if item.when.c != "1":
            body = f"if ({item.when.c}) {{\n{indent(body, '    ')}\n}}"
        k = item.each
        if k:
            size = game.pools[k].size
            body = (
                f"{{ uint8_t hr_i; hr_{k}_t *hr_it = {k};\n"
                f"  for (hr_i = 0; hr_i < {size}; ++hr_i, ++hr_it) {{\n"
                f"    if (!hr_it->active) continue;\n{indent(body, '    ')}\n  }}\n}}"
            )
        yield indent(body, "    ")


def driver(game):
    wait = game.start == "input"
    yield "void game(void) BANKED {"
    if wait:
        yield "    uint8_t started = 0;"
    yield """    hr_enter(0, 1);
    fade(4);
    for (;;) {
        hr_paint();
        frame();"""
    if wait:
        yield """        if (!started && !held) continue;
        started = 1;"""
    if game.restart == "button":
        yield """        if (won || lost) {
            if (pressed & (J_A | J_START)) {
                hr_enter(won ? 0 : stage, won);"""
        if wait:
            yield "                started = 0;"
        yield """            }
            continue;
        }"""
    yield """        hr_step();
    }
}"""


def loop(game, globals_, own_loop):
    body = "\n".join(
        [
            globals_,
            "void hr_step(void) BANKED {" if own_loop else "static void hr_step(void) {",
            "    age = (age + 1u) & 32767u;",
            *lines(game, game.rules),
            "}",
            *([] if own_loop else driver(game)),
        ]
    )
    includes = independent(game)
    if includes != UNIT:
        if "sfx_play(" in body or "music_play(" in body:
            includes += '#include "baked/music.h"\n'
        includes += "".join(f"extern const uint8_t *const {n}[4];\n" for n in sorted(game.bursts))
    return module(body, includes)


def panel(game, label, index):
    if not label.isascii() or not label.isprintable():
        raise ValueError("Use one printable ASCII line per HUD")
    numbers = []

    def slot(match):
        field = match[1]
        if field not in game.initial and field not in ("stage", "age", "won", "lost"):
            raise ValueError(f"Unknown HUD field {field}")
        width = int(match[2] or 1)
        col = match.start() + sum(delta for _, _, _, delta in numbers)
        numbers.append((field, width, col, width - len(match[0])))
        return " " * width

    text = re.sub(r"\{(\w+)(?::([1-5]))?\}", slot, label)
    if len(text) > 20 or "{" in text or "}" in text:
        raise ValueError(f"Use up to 20 HUD cells and {{field:1}} to {{field:5}}: {label}")
    # Redraw static text only when changing panels. Redraw a numeric slot
    # only when its visible value changes.
    yield f"    if (hr_label != {index}) text(0, WIN, {json.dumps(text.ljust(20))});"
    for i, (field, width, col, _) in enumerate(numbers):
        yield (
            f"    if (hr_label != {index} || hr_last[{i}] != {field}) {{\n"
            f"        hr_last[{i}] = {field};\n"
            f"        num({col}, WIN, {field} < 0 ? 0 : {field}, {width});\n    }}"
        )


def hud(game):
    if not game.panels:
        return ""
    if len(game.panels) > 254:
        raise ValueError("Up to 254 HUD strips")
    slots = max(s.count("{") for _, s in game.panels)
    body = ["static uint8_t hr_label;"]
    if slots:
        body.append(f"static int16_t hr_last[{slots}];")
    for i, (test, label) in reversed(list(enumerate(game.panels, 1))):
        body.extend(
            [
                f"if ({test.c}) {{",
                *panel(game, label, i),
                f"    hr_label = {i};",
                "    window(136);",
                "    return;",
                "}",
            ]
        )
        if test.c == "1":
            break
    else:
        body += ["hr_label = 0;", "window(144);"]
    return indent("\n".join(body), "    ")


def generate(game, own_loop=False):
    header, state = declarations(game, own_loop)
    source = room_data(game)
    draw = ["void hr_paint(void) BANKED {"]
    if game.camera:
        x, y = game.camera
        draw.append(f"    cam({x.c}, {y.c});")
    if game.bands:
        draw.append(f"    strip_count = {len(game.bands)};")
        for i, (line, x, y) in enumerate(game.bands):
            draw.extend(
                [
                    f"    strips[{i}].line = {line};",
                    f"    strips[{i}].x = cam_x + ({x.c});",
                    f"    strips[{i}].y = cam_y + ({y.c});",
                ]
            )
    draw.extend(lines(game, (rule for _, rule in sorted(game.draws, key=lambda item: item[0]))))
    if game.panels:
        draw += ["    {", indent(hud(game), "    "), "    }"]
    draw.append("}")
    source.update(
        {
            "art_hr.h": header,
            "art_hr_rules.c": loop(game, state, own_loop),
            "art_hr_draw.c": module("\n".join(draw)),
        }
    )
    return source
