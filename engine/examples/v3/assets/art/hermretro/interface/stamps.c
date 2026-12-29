/* positions[] contains x,y pairs in the order used by every font and locale.
   A separate bitset leaves all 256 tile numbers available, including spaces. */
uint8_t hr_ink[HR_DRAW_CELLS + (HR_DRAW_CELLS + 7) / 8];
#define INK_FLAGS(i) hr_ink[HR_DRAW_CELLS + ((i) >> 3)]
#define INK_BIT(i) (1u << ((i) & 7))

#if HR_DRAW_WORLD
/* 1 paints new text. 2 also restores the underlying map first. */
uint8_t hr_draw_dirty;
#endif

void hr_keep_text(uint16_t start, uint8_t width) BANKED {
    if (start >= HR_DRAW_CELLS || width > HR_DRAW_CELLS - start || width > 20) return;
    memcpy(hr_ink + start, hr_panel, width);
#if HR_DRAW_WORLD
    if (start < HR_DRAW_WORLD && !hr_draw_dirty) hr_draw_dirty = 1;
#endif
    while (width--) {
        INK_FLAGS(start) |= INK_BIT(start);
        ++start;
    }
}

void hr_erase_text(uint8_t window) BANKED {
    uint16_t end = window ? HR_DRAW_CELLS : HR_DRAW_WORLD;
    for (uint16_t i = window ? HR_DRAW_WORLD : 0; i < end; ++i) {
        if (!(INK_FLAGS(i) & INK_BIT(i))) continue;
        INK_FLAGS(i) &= ~INK_BIT(i);
#if HR_DRAW_WORLD
        if (!window) hr_draw_dirty = 2;
#endif
    }
}

#if HR_DRAW_WORLD
void hr_draw_remove(uint16_t x, uint16_t y) BANKED {
    for (uint16_t i = 0; i < HR_DRAW_WORLD; ++i) {
        const uint8_t *location = positions + i * 2;
        if (location[0] == x && location[1] == y) {
            INK_FLAGS(i) &= ~INK_BIT(i);
            return;
        }
    }
}

void hr_draw_map(int16_t left, int16_t top) BANKED {
    hr_draw_dirty = 0;
    for (uint16_t i = 0; i < HR_DRAW_WORLD; ++i) {
        if (!(INK_FLAGS(i) & INK_BIT(i))) continue;
        const uint8_t *location = positions + i * 2;
        uint8_t x = location[0], y = location[1];
        if ((uint16_t)(x - left) >= HR_VIEW_COLUMNS || (uint16_t)(y - top) >= HR_VIEW_ROWS) continue;
        hr_cell(x, y, hr_ink[i], HR_UI_PALETTE);
    }
}
#endif

#if HR_DRAW_CELLS > HR_DRAW_WORLD
void hr_draw_window(void) BANKED {
    for (uint16_t i = HR_DRAW_WORLD; i < HR_DRAW_CELLS; ++i) {
        if (!(INK_FLAGS(i) & INK_BIT(i))) continue;
        const uint8_t *location = positions + i * 2;
        uint8_t y = location[1];
        if (hr_layout_rows <= y) hr_layout_rows = y + 1;
        hr_panel[y * 20u + location[0]] = hr_ink[i];
    }
}
#endif
