/* Window control. Dialogue owns one pause bit and never overwrites a game's
   own pause, a cutscene lock or the input state used by other modal screens. */
uint8_t dialogue, dialogue_page, choice, hr_pages, hr_options, hr_speed, hr_columns, hr_cancel;
uint8_t hr_panel[20 * HR_UI_ROWS], hr_layout_rows;
/* Publish the row count after layout. An observer must not see a
   transient empty window while a panel is being assembled. */
uint8_t hr_rows;
static uint8_t visible[20 * HR_UI_ROWS];
static uint8_t timer, complete;
static uint16_t shown;

void HR(init)(void) BANKED {
    LCDC_REG |= LCDCF_WIN9C00;
    if (_cpu == CGB_TYPE) {
        VBK_REG = VBK_ATTRIBUTES;
        fill_win_rect(0, 0, 20, HR_UI_ROWS, HR_UI_PALETTE | 0x80);
        VBK_REG = VBK_TILES;
    }
}

static void rewind_text(void) {
    shown = 1;
    timer = complete = choice = 0;
}

void hr_show(uint8_t message) BANKED {
    if (!message || message > HR_MESSAGES) return;
    hr_consume(0xff);
    hr_locks |= HR_LOCK_UI;
    dialogue = message;
    dialogue_page = 0;
    rewind_text();
}

void HR(leave)(void) BANKED {
    hr_locks &= ~HR_LOCK_UI;
    dialogue = 0;
}

static void close_page(uint8_t selected) {
    uint8_t message = dialogue;
    dialogue = 0;
    hr_locks &= ~HR_LOCK_UI;
    hr_response(message, selected);
}

void HR(input)(void) BANKED {
    if (!dialogue) {
        if (!paused && !hr_locks) hr_shortcuts();
        return;
    }
    uint8_t buttons = pressed;
    hr_consume(0xff);
    if ((buttons & J_B) && hr_cancel) {
        close_page(255);
        return;
    }
    if (!complete) {
        if (buttons & (J_A | J_B))
            shown = 360;
        else if (++timer >= hr_speed) {
            timer = 0;
            ++shown;
        }
        return;
    }
    if (hr_options) {
        if ((buttons & J_LEFT) && choice) --choice;
        if ((buttons & J_RIGHT) && choice + 1 < hr_options) ++choice;
        if ((buttons & J_UP) && choice >= hr_columns) choice -= hr_columns;
        if ((buttons & J_DOWN) && choice + hr_columns < hr_options) choice += hr_columns;
    }
    if (buttons & J_A) {
        if (dialogue_page + 1 < hr_pages) {
            ++dialogue_page;
            rewind_text();
        } else
            close_page(choice);
    }
}

void hr_reveal(void) BANKED {
    complete = 1;
    if (!hr_speed || shown >= 360) return;
    uint16_t left = shown;
    for (uint16_t i = 0; i < 20u * hr_layout_rows; ++i) {
        if (!hr_panel[i]) continue;
        if (left)
            --left;
        else {
            hr_panel[i] = 0;
            complete = 0;
        }
    }
}

void HR(render)(void) BANKED {
    memset(hr_panel, 0, sizeof(hr_panel));
    hr_layout_rows = 0;
    hr_layout();
    if (hr_layout_rows > HR_UI_ROWS) {
        overflow |= 64;
        hr_layout_rows = HR_UI_ROWS;
    }
    for (uint8_t row = 0; row < hr_layout_rows; ++row) {
        uint16_t start = row * 20u;
        uint8_t *next = &hr_panel[start], *old = &visible[start];
        /* Most frames change a single digit. Keep a restored or newly
           exposed row complete, but send only the dirty span otherwise. */
        uint8_t left = 0, end = 20;
        if (row < hr_rows) {
            if (!memcmp(old, next, 20)) continue;
            while (old[left] == next[left])
                ++left;
            while (old[end - 1] == next[end - 1])
                --end;
        }
        memcpy(old + left, next + left, end - left);
        set_win_tiles(left, row, end - left, 1, next + left);
    }
    hr_window_top = 144 - hr_layout_rows * 8;
    if (hr_rows == hr_layout_rows) return;
    hr_rows = hr_layout_rows;
    if (!hr_layout_rows) {
        HIDE_WIN;
        return;
    }
    move_win(7, hr_window_top);
    SHOW_WIN;
}
