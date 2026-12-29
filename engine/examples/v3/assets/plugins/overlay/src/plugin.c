/* Layout uses screen pixels. The lower bound is exclusive. The window
   always runs from WX to the right edge of the display. */
hr_overlay_t hr_overlay_state;

#ifndef HR_USE_raster
static volatile uint8_t left, top = 144, compare = 255;

static void finish_window(void) NONBANKED {
    LYC_REG = 255;
    while (STAT_REG & STATF_BUSY) {
    }
    HIDE_WIN;
}

static void start_window(void) NONBANKED {
    WX_REG = left + 7;
    WY_REG = top;
    LYC_REG = compare;
    if (top < 144) SHOW_WIN;
    else HIDE_WIN;
}
#endif

void HR(init)(void) BANKED {
    hr_overlay_state.x = HR(x);
    hr_overlay_state.y = HR(y);
    hr_overlay_state.cutoff = HR(cutoff);
#ifndef HR_USE_raster
    CRITICAL {
        LYC_REG = 255;
        STAT_REG = STATF_LYC;
        add_VBL(start_window);
        add_LCD(finish_window);
        IF_REG &= ~LCD_IFLAG;
        IE_REG |= LCD_IFLAG;
    }
#endif
}

void hr_overlay_cutoff(uint8_t line) BANKED {
    hr_overlay_state.cutoff = line > 144 ? 144 : line;
}

void hr_overlay(uint8_t x, uint8_t y) BANKED {
    hr_overlay_state.x = x > 160 ? 160 : x;
    hr_overlay_state.y = y > 144 ? 144 : y;
    hr_overlay_state.rate = hr_overlay_state.duration = 0;
}

void hr_overlay_slide(uint8_t x, uint8_t y, uint8_t frames) BANKED {
    hr_overlay_t *p = &hr_overlay_state;
    if (!frames) {
        hr_overlay(x, y);
        return;
    }
    p->from_x = p->x;
    p->from_y = p->y;
    p->to_x = x > 160 ? 160 : x;
    p->to_y = y > 144 ? 144 : y;
    p->frame = 0;
    p->rate = 0;
    p->duration = frames;
}

/* Speeds 0 and 1 move two and one pixels per tick. Each higher speed
   number doubles the interval, up to 64 ticks. Reserve rate zero for idle. */
void hr_overlay_move(uint8_t x, uint8_t y, uint8_t speed) BANKED {
    hr_overlay_t *p = &hr_overlay_state;
    if (speed > 7) {
        hr_overlay(x, y);
        return;
    }
    p->to_x = x > 160 ? 160 : x;
    p->to_y = y > 144 ? 144 : y;
    p->duration = p->frame = 0;
    p->rate = (p->x == p->to_x && p->y == p->to_y) ? 0 : speed + 1;
}

static uint8_t approach(uint8_t from, uint8_t to, uint8_t amount) {
    if (from < to && to - from > amount) return from + amount;
    if (from > to && from - to > amount) return from - amount;
    return to;
}

static void travel(hr_overlay_t *p) {
    if (p->frame) {
        --p->frame;
        return;
    }
    uint8_t amount = p->rate == 1 ? 2 : 1;
    p->x = approach(p->x, p->to_x, amount);
    p->y = approach(p->y, p->to_y, amount);
    if (p->x == p->to_x && p->y == p->to_y) p->rate = 0;
    else if (p->rate > 2) p->frame = (1u << (p->rate - 2)) - 1;
}

static uint8_t position(uint8_t from, uint8_t to, uint8_t step, uint8_t duration) {
    uint8_t delta = from > to ? from - to : to - from;
    uint8_t offset = (uint16_t)delta * step / duration;
    return from > to ? from - offset : from + offset;
}

void hr_overlay_layout(void) BANKED {
    hr_overlay_t *p = &hr_overlay_state;
    uint8_t high = hr_layout_rows * 8;
    if (dialogue && !HR(messages)) {
#ifdef HR_BOXES
        hr_window_left = hr_box.left * 8;
        hr_window_top = hr_box.top ? 0 : 144 - high;
        hr_window_bottom = hr_window_top + high;
#else
        hr_window_left = 0;
        hr_window_top = 144 - high;
        hr_window_bottom = 144;
#endif
#ifdef HR_SLIDES
        if (hr_slide_offset >= high) hr_window_top = hr_window_bottom = 144;
        else hr_window_top += hr_slide_offset;
#endif
#ifdef HR_AUTO_OVERLAY
    } else if (!dialogue) {
        hr_window_left = 0;
        hr_window_top = 144 - high;
        hr_window_bottom = 144;
#endif
    } else {
        if (!paused && !(hr_locks & HR_LOCK_REWIND)) {
            if (p->rate) travel(p);
            else if (p->duration) {
                ++p->frame;
                p->x = position(p->from_x, p->to_x, p->frame, p->duration);
                p->y = position(p->from_y, p->to_y, p->frame, p->duration);
                if (p->frame >= p->duration) p->duration = 0;
            }
        }
        hr_window_left = p->x;
        hr_window_top = p->y;
        hr_window_bottom = p->cutoff;
        if ((uint16_t)p->y + high < p->cutoff) hr_window_bottom = p->y + high;
        if (p->x >= 160 || p->y >= hr_window_bottom) hr_window_top = hr_window_bottom = 144;
    }
#ifndef HR_USE_raster
    /* Publish a complete rectangle even if the game overruns VBlank. */
    CRITICAL {
        left = hr_window_left;
        top = hr_window_top;
        compare = hr_window_bottom < 144 ? hr_window_bottom - 1 : 255;
    }
#endif
}
