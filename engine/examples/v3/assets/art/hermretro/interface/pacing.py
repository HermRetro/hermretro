"""Optional text reveal, page travel and per-glyph sounds. No state for ordinary dialogue."""

from ..compiler.contract import number
from ..compiler.emit import array, module


def speed(value):
    if value is None or value == -3 and type(value) is int:
        return 0
    return 1 + number(value, 0, 7, "slide speed")


def window(ui):
    if "overlay" not in ui.game.requested:
        ui.game.use("overlay")
        ui.auto_overlay = True
    ui.animate = True


def pace(ui, ticks, enter, exit, fast):
    number(ticks, 0, 64, "ticks between glyphs")
    if type(fast) is not bool:
        raise ValueError("Use fast=False to disable quick reveal")
    opening, closing = speed(enter), speed(exit)
    if opening or closing:
        window(ui)
    ui.game.use("interface")
    ui.paced = True
    return f"hr_text_pace({ticks},{opening},{closing},{int(fast)})"


def voice(ui, name):
    ui.game.use("interface")
    if name is None:
        ui.mute = True
        return "hr_set_voice(0)"
    sound = ui.game.audio.effect(name)
    key = ui.voices.setdefault(sound, len(ui.voices) + 1)
    number(key, 1, 255, "text voice")
    return f"hr_set_voice({key})"


def _voices(ui, out, plan):
    if not ui.voices:
        if ui.mute:
            out.header += "\n#define hr_set_voice(value) ((void)0)\n"
        return
    plan.charge("interface", "wram", 3)
    out.remember(1, "hr_voice")
    out.remember(2, "hr_heard")
    out.header += """
#define HR_VOICES 1
#define hr_set_voice(value) (hr_voice = (value))
extern uint8_t hr_voice;
extern uint16_t hr_heard;
void hr_voice_tick(void) BANKED;
"""
    cases = [f"case {index}: {action}; break;" for action, index in ui.voices.items()]
    out.files["game_voices.c"] = module(f"""
uint8_t hr_voice;
uint16_t hr_heard;

void hr_voice_tick(void) BANKED {{
    switch(hr_voice) {{ {chr(10).join(cases)} }}
}}
""")


def _studio_timing(ui, plan):
    """Keep the page's initial rate separate from inline changes made on the previous page."""
    rates = [
        number(message.speed, 0, 60, "text speed") if message.box.studio_timing else 255
        for message in ui.messages.values()
    ]
    if not rates or all(rate == 255 for rate in rates):
        return ""
    if len(set(rates)) == 1:
        return f"#define HR_STUDIO_RATE(id) {rates[0]}"
    plan.charge("interface", "rom", len(rates) + 1)
    table = array("hr_studio_rates", [255, *rates], private=True)
    return table + "#define HR_STUDIO_RATE(id) hr_studio_rates[id]"


def _slides(ui, out, plan):
    if not ui.animate:
        return
    if plan.packages["overlay"].values["messages"]:
        raise ValueError("Dialogue slides need the window position. Use g.ui.overlay(messages=False).")
    selectors = []
    for message in ui.messages.values():
        if slide := message.box.slide:
            args = []
            for name, value in zip(("in", "out"), slide, strict=True):
                if value != -1:
                    args.append(f"hr_slide_{name}={speed(value)};")
            selectors.append(f"case MSG_{message.name}: {' '.join(args)} break;")
    plan.charge("interface", "wram", 6)
    out.remember(
        1, "hr_slide_in", "hr_slide_out", "hr_slide_wait", "hr_slide_result", "hr_slide_offset", "hr_slide_phase"
    )
    out.header += """
#define HR_SLIDES 1
extern uint8_t hr_slide_in, hr_slide_out, hr_slide_wait, hr_slide_result, hr_slide_offset, hr_slide_phase;
"""
    out.files["game_slides.h"] = f"""
{_studio_timing(ui, plan)}
static void select_slide(uint8_t message) {{
    hr_slide_in = hr_default_in;
    hr_slide_out = hr_default_out;
#ifdef HR_STUDIO_RATE
    /* Before a pace event, Studio defaults to two pixels per update.
       An explicit message speed below still takes precedence. */
    if (HR_STUDIO_RATE(message) != 255 && hr_text_interval == 255) hr_slide_in = hr_slide_out = 1;
#endif
    switch(message) {{
        {chr(10).join(selectors)}
        default: break;
    }}
}}
"""


def compile_pacing(ui, out, plan):
    _voices(ui, out, plan)
    if not (ui.paced or ui.animate):
        return
    plan.charge("interface", "wram", 4)
    out.remember(1, "hr_text_interval", "hr_text_fast", "hr_default_in", "hr_default_out")
    out.header += """
#define HR_PACING 1
extern uint8_t hr_text_interval, hr_text_fast, hr_default_in, hr_default_out;
void hr_text_pace(uint8_t interval, uint8_t opening, uint8_t closing, uint8_t fast) BANKED;
"""
    _slides(ui, out, plan)
