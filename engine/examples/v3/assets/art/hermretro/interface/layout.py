"""Only generate font patterns, message pages and window rows the game uses."""

from copy import copy
from dataclasses import dataclass
from itertools import product

from ..compiler.contract import number
from ..compiler.emit import array, module
from . import stamps
from .boxes import compile_boxes
from .characters import compile_characters
from .cues import compile_cues
from .dialogue import emit_message, response
from .frames import compile_frames
from .pacing import compile_pacing
from .text import Typesetter
from .widgets import widgets


@dataclass
class Language:
    name: str
    face: str
    renderer: str
    rows: int
    fonts: list[Typesetter]
    draws: list
    code: str


def _layouts(ui, out):
    """Each locale has its own banked text and layout. Actions are shared by message ID."""
    options = {"base": {}, **ui.locales}
    number(len(options), 1, 16, "languages")
    number(len(ui.faces), 1, 16, "font sheets")
    variants = product(options.items(), ui.faces.items())
    for i, ((locale, translations), (face, alphabet)) in enumerate(variants):
        view = copy(ui)
        view.face = alphabet
        view.face_name = face
        view.translations = {**ui.translations, **translations}
        render = []
        font = Typesetter(view)
        area = "HUD"
        try:
            hud = widgets(ui.labels, font)
            rows = max([item.row + 1 for item in ui.labels] or [1])
            fonts = [font]
            area = "drawn text"
            draws = stamps.layout(view, font)
            for lines in draws:
                rows = max([rows] + [line.row + 1 for line in lines if line.window])
            for j, (key, message) in enumerate(ui.messages.items(), 1):
                area = f"message {key}"
                name = f"{i}_{j}" if i else key
                height, page = emit_message(view, message, out, name)
                rows = max(height, rows)
                fonts.append(page)
                fonts.extend(page.alternates.values())
                render.append(f"case MSG_{key}: hr_page_{name}(); return;")
        except ValueError as exc:
            label = locale if face == "base" else f"{locale} font {face}"
            raise ValueError(f"{label} {area}: {exc}") from exc
        display = "\n        ".join(render)
        renderer = f"hr_layout_{i}" if ui.locales or len(ui.faces) > 1 else "hr_layout"
        code = (
            font.tables()
            + f"""
void {renderer}(void) BANKED {{
    switch (dialogue) {{
        {display}
        default: break;
    }}
    {hud}
}}
"""
        )
        yield Language(locale, face, renderer, rows, fonts, draws, code)


def _selector(out, plan, keys, symbol, prefix, action):
    plan.charge("interface", "wram", 1)
    out.remember(1, symbol)
    for index, key in enumerate(keys):
        out.header += f"\n#define {prefix}_{key} {index}"
    out.header += f"\nextern uint8_t {symbol};\nuint8_t {action}(uint8_t value) BANKED;\n"
    return f"""
uint8_t {symbol};
uint8_t {action}(uint8_t value) BANKED {{
    if (dialogue || value >= {len(keys)}) return 0;
    {symbol} = value;
    return 1;
}}
"""


def _language_switch(ui, layouts, out, plan):
    locales = list(dict.fromkeys(layout.name for layout in layouts))
    faces = list(dict.fromkeys(layout.face for layout in layouts))
    code = ""
    if len(locales) > 1:
        code += _selector(out, plan, locales, "hr_locale", "LANG", "hr_language")
    if faces != ["base"]:
        code += _selector(out, plan, faces, "hr_font", "FONT", "hr_set_font")
    selector = "hr_locale" if len(locales) > 1 else "hr_font"
    if len(faces) > 1 and len(locales) > 1:
        selector = f"hr_locale * {len(faces)} + hr_font"
    stamps.compile_draws(ui, layouts, selector, out, plan)
    if len(layouts) == 1:
        return code + layouts[0].code
    cases = []
    for i, language in enumerate(layouts):
        out.header += f"\nvoid {language.renderer}(void) BANKED;"
        out.files[f"game_text_{i}.c"] = module(language.code)
        cases.append(f"case {i}: {language.renderer}(); break;")
    return (
        code
        + f"""
void hr_layout(void) BANKED {{
    switch ({selector}) {{ {chr(10).join(cases)} }}
}}
"""
    )


def _glyph_override(layouts, out, plan):
    """Bind dynamic glyphs only during a field draw. Never change the selected UI font."""
    inline = any(
        (font.digits or font.codes) and font.name != layout.face for layout in layouts for font in layout.fonts
    )
    if not inline:
        out.header += "\n#define HR_GLYPH_FACE hr_font\n"
        return ""
    plan.charge("interface", "wram", 1)
    out.header += """
extern uint8_t hr_glyph_override;
#define HR_GLYPH_FACE (hr_glyph_override ? hr_glyph_override - 1u : hr_font)
"""
    return "uint8_t hr_glyph_override;\n"


def _digits(layouts, ui, out, plan):
    tables = {}
    for layout in layouts:
        for font in layout.fonts:
            if font.digits:
                tables[font.name] = font.digits
    if len({tuple(row) for row in tables.values()}) <= 1:
        out.header += "\nextern const uint8_t hr_digits[];\n"
        return array("hr_digits", next(iter(tables.values()), [0] * 12))
    plan.charge("interface", "rom", 12 * (len(ui.faces) - 1))
    out.header += "\nextern const uint8_t hr_digit_table[];\n#define hr_digits (hr_digit_table + 12u*HR_GLYPH_FACE)\n"
    return array("hr_digit_table", [tile for face in ui.faces for tile in tables.get(face, [0] * 12)])


def _retention(ui, rows, out, plan):
    if not any(message.box.retain for message in ui.messages.values()):
        return
    # Tile zero is transparent during reveal. Give explicit spaces and numeric
    # padding a distinct blank pattern so they erase the old glyph beneath them.
    blank = ui.game.art.allocate(bytes(16), animated=True)
    size = 20 * rows
    plan.charge("interface", "wram", size + 1)
    out.remember(size, "hr_previous_panel")
    out.header += f"""
#define HR_PANEL_BLANK {blank}
extern uint8_t hr_previous_panel[{size}];
void hr_cover_blanks(uint16_t at, uint8_t count) BANKED;
void hr_restore_panel(void) BANKED;
"""


def emit_interface(ui, out, plan):
    pause = plan.packages.get("pause")
    if pause:
        buttons = ("A", "B", "SELECT", "START")
        keys = {buttons[pause.values["button"]]}
        if pause.values["step"]:
            keys.add(buttons[pause.values["step"] - 1])
        if shared := keys & ui.shortcuts.keys():
            raise ValueError(f"Pause and menu both use {min(shared)}. Menus already suspend gameplay.")
    header = []
    shortcuts = []
    choose = []
    notices = []
    number(len(ui.messages), 0, 250, "messages")
    compile_frames(ui, out, plan)
    compile_boxes(ui, out, plan)
    compile_pacing(ui, out, plan)
    layouts = list(_layouts(ui, out))
    display = _language_switch(ui, layouts, out, plan)
    rows = max(layout.rows for layout in layouts)
    _retention(ui, rows, out, plan)
    fonts = [font for layout in layouts for font in layout.fonts]
    digits = _glyph_override(layouts, out, plan) + _digits(layouts, ui, out, plan)
    if scratch := max(font.scratch for font in fonts):
        plan.charge("interface", "wram", scratch)
        out.header += f"\nextern uint8_t hr_reading_order[{scratch}];\n"
        digits += f"uint8_t hr_reading_order[{scratch}];\n"
    compile_characters(ui, layouts, out, plan)
    if any(font.cues for font in fonts):
        compile_cues(out, plan)
    clocks = any(font.clocks for font in fonts)
    if any(font.decimals for font in fonts):
        header.extend(
            (
                "#define HR_UI_DECIMAL 1",
                "uint8_t hr_decimal_width(int16_t value) BANKED;",
                "void hr_padded_number(uint16_t offset, int16_t value, uint8_t width) BANKED;",
            )
        )
    for i, (name, message) in enumerate(ui.messages.items(), 1):
        header.append(f"#define MSG_{name} {i}")
        if not message.modal:
            notices.append(f"case MSG_{name}: return {message.duration or 65535}u;")
        if actions := response(message):
            choose.append(actions)
    for button, name in ui.shortcuts.items():
        shortcuts.append(f"if(pressed & J_{button}) {{ hr_show(MSG_{name}); return; }}")
    if clocks:
        header.append("#define HR_TIMECODE 1")
        header.append("void hr_timecode(uint16_t offset, uint16_t ticks60, uint8_t width) BANKED;")
        plan.charge("interface", "rom", 16)
    if notices or ui.can_dismiss:
        plan.charge("interface", "wram", 3)
        header.append("#define HR_NOTICES 1")
        header.append("extern uint16_t message_left, hr_ui_shown;")
        header.append("extern uint8_t hr_ui_timer, hr_ui_complete, hr_notice_fresh;")
        header.append("uint8_t hr_close_dialogue(void) BANKED;")
        out.remember(1, "dialogue", "dialogue_page", "choice", "hr_ui_timer", "hr_ui_complete", "hr_notice_fresh")
        out.remember(2, "message_left", "hr_ui_shown")
        out.files["game_notices.h"] = f"""
static uint16_t duration(uint8_t id) {{
    switch (id) {{
        {chr(10).join(notices)}
        default: return 0;
    }}
}}
"""
    ui.rows = rows
    if "overlay" in plan.packages:
        owner = plan.claims.setdefault("lcd.stat", "overlay")
        if owner not in ("overlay", "raster"):
            raise ValueError(f"overlay and {owner} both need lcd.stat. Use an ordinary bottom HUD.")
        out.remember(10, "hr_overlay_state")
        if ui.auto_overlay:
            header.append("#define HR_AUTO_OVERLAY 1")
    # Publish before even a gated or replaced input hook can delay the window.
    out.before["input"] = "hr_present_panel();"
    plan.charge("interface", "wram", 40 * rows + 20)
    palette = ui.game.art.color(ui.colors, owner="HUD")
    out.header += (
        "\n"
        + "\n".join(header)
        + f"""
#define HR_MESSAGES {len(ui.messages)}
#define HR_UI_ROWS {rows}
#define HR_UI_PALETTE {palette}
extern uint8_t hr_panel[20 * HR_UI_ROWS], hr_rows, hr_layout_rows;
extern uint8_t dialogue, dialogue_page, choice, hr_pages, hr_options, hr_speed, hr_columns, hr_cancel;
void hr_number(uint16_t offset, int16_t value, uint8_t width) BANKED;
void hr_meter(uint16_t offset, int16_t value, int16_t limit, uint8_t width, uint8_t full, uint8_t empty) BANKED;
void hr_reveal(void) BANKED;
void hr_show(uint8_t message) BANKED;
void hr_shortcuts(void) BANKED;
void hr_layout(void) BANKED;
void hr_present_panel(void) BANKED;
void hr_response(uint8_t message, uint8_t selection) BANKED;
"""
    )
    out.files["game_digits.c"] = '#include "art.h"\n' + digits
    select = "\n    ".join(choose)
    out.callbacks.append(f"""
void hr_response(uint8_t message, uint8_t selection) BANKED {{
    (void)selection;
    switch (message) {{
    {select}
    default: break;
    }}
}}
""")
    keys = "\n    ".join(shortcuts)
    out.files["game_interface.c"] = module(
        display
        + f"""
void hr_shortcuts(void) BANKED {{
    {keys}
}}
"""
    )
