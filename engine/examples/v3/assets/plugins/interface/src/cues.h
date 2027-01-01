/* Timed or input-gated text. Rendering chooses the next boundary. Only
   input and notice ticks can advance a wait, once per simulation step. */
uint8_t hr_text_step, hr_text_button;
uint16_t hr_text_wait;

static void clear_cues(void) {
    hr_text_step = hr_text_button = 0;
    hr_text_wait = 0;
}

static uint8_t tick_cue(uint8_t buttons) {
    if (!hr_text_wait && !hr_text_button) return 0;
    if (hr_text_wait) --hr_text_wait;
    if (buttons & hr_text_button) hr_text_button = 0;
    if (!hr_text_wait && !hr_text_button) {
        ++hr_text_step;
        hr_ui_timer = 0;
        if (hr_ui_shown < 360) ++hr_ui_shown;
    }
    return 1;
}

void hr_text_cue(uint8_t index, uint16_t at, uint8_t kind, uint16_t value) BANKED {
    if (index > hr_text_step) return;
#ifdef HR_SLIDES
    if (hr_slide_phase) return;
#endif
    if (kind == HR_TEXT_TEMPO) {
        /* GBVM %t counts from normal speed, one step above instant. */
        uint8_t speed = (value + 1u) & 7u;
        value = speed ? 1u << (speed - 1u) : 0;
        kind = HR_TEXT_RATE;
    }
    if (index < hr_text_step) {
        if (kind == HR_TEXT_RATE) hr_speed = (uint8_t)value;
        return;
    }
    /* Only nonblank cells consume reveal time. Count after numbers have
       been laid out and before the frame, speaker and portrait are drawn. */
    uint16_t prefix = 0;
    if (at > 20u * hr_layout_rows) at = 20u * hr_layout_rows;
    for (uint16_t i = 0; i < at; ++i) if (hr_panel[i]) ++prefix;
    if (hr_speed && hr_ui_shown < prefix) return;
    if (kind == HR_TEXT_RATE) {
        if (!hr_speed) hr_ui_shown = prefix ? prefix : 1;
        hr_speed = (uint8_t)value;
        ++hr_text_step;
        return;
    }
    if (!hr_speed && kind == HR_TEXT_INPUT) {
        ++hr_text_step;
        return;
    }
    if (!hr_text_wait && !hr_text_button) {
        if (kind == HR_TEXT_DELAY) hr_text_wait = value;
        else hr_text_button = (uint8_t)value;
    }
    hr_ui_shown = prefix;
    hr_speed = 1;
}
