"""Only generate font patterns, message pages and window rows the game uses."""

from copy import copy
from dataclasses import dataclass

from ..compiler.contract import number
from ..compiler.emit import array, module
from .boxes import compile_boxes
from .dialogue import emit_message, response
from .frames import compile_frames
from .text import Typesetter
from .widgets import widgets


@dataclass
class Language:
    name: str
    renderer: str
    rows: int
    fonts: list[Typesetter]
    code: str


def _layouts(ui, out):
    """Each locale has its own banked text and layout. Actions are shared by message ID."""
    options = {"base": {}, **ui.locales}
    number(len(options), 1, 16, "languages")
    for i, (locale, translations) in enumerate(options.items()):
        view = copy(ui)
        view.translations = {**ui.translations, **translations}
        render = []
        font = Typesetter(view)
        area = "HUD"
        try:
            hud = widgets(ui.labels, font)
            rows = max([item.row + 1 for item in ui.labels] or [1])
            fonts = [font]
            for j, (key, message) in enumerate(ui.messages.items(), 1):
                area = f"message {key}"
                name = f"{i}_{j}" if i else key
                height, page = emit_message(view, message, out, name)
                rows = max(height, rows)
                fonts.append(page)
                render.append(f"case MSG_{key}: hr_page_{name}(); return;")
        except ValueError as exc:
            raise ValueError(f"{locale} {area}: {exc}") from exc
        display = "\n        ".join(render)
        renderer = f"hr_layout_{i}" if ui.locales else "hr_layout"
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
        yield Language(locale, renderer, rows, fonts, code)


def _language_switch(layouts, out, plan):
    if len(layouts) == 1:
        return layouts[0].code
    plan.charge("interface", "wram", 1)
    out.remember(1, "hr_locale")
    cases = []
    for i, language in enumerate(layouts):
        out.header += f"\n#define LANG_{language.name} {i}\nvoid {language.renderer}(void) BANKED;"
        out.files[f"game_text_{i}.c"] = module(language.code)
        cases.append(f"case {i}: {language.renderer}(); break;")
    out.header += "\nextern uint8_t hr_locale;\nuint8_t hr_language(uint8_t locale) BANKED;\n"
    return f"""
uint8_t hr_locale;
uint8_t hr_language(uint8_t locale) BANKED {{
    if (dialogue || locale >= {len(layouts)}) return 0;
    hr_locale = locale;
    return 1;
}}
void hr_layout(void) BANKED {{
    switch (hr_locale) {{ {chr(10).join(cases)} }}
}}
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
    layouts = list(_layouts(ui, out))
    display = _language_switch(layouts, out, plan)
    rows = max(layout.rows for layout in layouts)
    fonts = [font for layout in layouts for font in layout.fonts]
    digits = next((font.digits for font in fonts if font.digits), None)
    clocks = any(font.clocks for font in fonts)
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
extern const uint8_t hr_digits[];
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
    out.files["game_digits.c"] = '#include "art.h"\n' + array("hr_digits", digits or [0] * 12)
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
