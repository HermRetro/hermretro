/* Snapshot only at page boundaries. A HUD redraw between two dialogue
   events must not replace the last page or advance its reveal counter. */
uint8_t hr_previous_panel[20 * HR_UI_ROWS];
static uint8_t panel_ready;

static void forget_panel(void) {
    panel_ready = 0;
    memset(hr_previous_panel, 0, sizeof(hr_previous_panel));
}

static void remember_panel(void) {
    if (!panel_ready) return;
    panel_ready = 0;
    uint16_t used = hr_rows * 20u;
    memcpy(hr_previous_panel, prepared, used);
    if (used < sizeof(hr_previous_panel))
        memset(hr_previous_panel + used, 0, sizeof(hr_previous_panel) - used);
}

/* The compiler bounds each span to a row, including variable-width fields. */
void hr_cover_blanks(uint16_t at, uint8_t count) BANKED {
    while (count--) {
        if (!hr_panel[at]) hr_panel[at] = HR_PANEL_BLANK;
        ++at;
    }
}

void hr_restore_panel(void) BANKED {
    for (uint16_t i = 0; i < hr_layout_rows * 20u; ++i)
        if (!hr_panel[i]) hr_panel[i] = hr_previous_panel[i];
}
