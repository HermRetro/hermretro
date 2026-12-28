"""Only generate font patterns, message pages and window rows the game uses."""

from ..compiler.contract import number
from ..compiler.emit import array, module
from .dialogue import emit_message
from .text import Typesetter
from .widgets import widgets


def emit_interface(ui, out, plan):
    pause = plan.packages.get("pause")
    if pause:
        buttons = ("A", "B", "SELECT", "START")
        keys = {buttons[pause.values["button"]]}
        if pause.values["step"]:
            keys.add(buttons[pause.values["step"] - 1])
        if shared := keys & ui.shortcuts.keys():
            raise ValueError(f"Pause and menu both use {min(shared)}. Menus already suspend gameplay.")
    font = Typesetter(ui)
    hud = widgets(ui.labels, font)
    rows = max([item.row + 1 for item in ui.labels] or [1])
    digits = font.digits
    clocks = font.clocks
    header = []
    shortcuts = []
    render = []
    choose = []
    number(len(ui.messages), 0, 250, "messages")
    for i, (name, message) in enumerate(ui.messages.items(), 1):
        header.append(f"#define MSG_{name} {i}")
        height, page = emit_message(ui, message, out)
        rows = max(height, rows)
        digits = digits or page.digits
        clocks = clocks or page.clocks
        render.append(f"case MSG_{name}: hr_page_{name}(); return;")
        choose.append(f"case MSG_{name}: hr_choose_{name}(selection); break;")
    for button, name in ui.shortcuts.items():
        shortcuts.append(f"if(pressed & J_{button}) {{ hr_show(MSG_{name}); return; }}")
    if clocks:
        header.append("#define HR_TIMECODE 1")
        header.append("void hr_timecode(uint16_t offset, uint16_t ticks60, uint8_t width) BANKED;")
        plan.charge("interface", "rom", 16)
    ui.rows = rows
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
    select = "\n        ".join(choose) if choose else ""
    display = "\n        ".join(render)
    keys = "\n    ".join(shortcuts)
    out.files["game_interface.c"] = module(
        font.tables()
        + f"""
void hr_shortcuts(void) BANKED {{
    {keys}
}}
void hr_response(uint8_t message, uint8_t selection) BANKED {{
    (void)selection;
    switch (message) {{
        {select}
        default: break;
    }}
}}
void hr_layout(void) BANKED {{
    switch (dialogue) {{
        {display}
        default: break;
    }}
    {hud}
}}
"""
    )
