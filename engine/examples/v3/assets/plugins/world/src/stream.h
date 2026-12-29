static void write_strip(uint8_t x, uint8_t y, uint8_t column, const uint8_t *data) {
    if (column) {
        set_tiles(x, y, 1, HR_VIEW_ROWS, (uint8_t *)0x9800, data);
        return;
    }
    /* A row is contiguous except at the right edge of the hardware map.
       Keep the same wrap as set_tiles without doing a map lookup per byte. */
    uint8_t *row = (uint8_t *)0x9800 + y * 32u;
    uint8_t n = 32 - x;
    if (n >= HR_VIEW_COLUMNS) {
        set_data(row + x, data, HR_VIEW_COLUMNS);
    } else {
        set_data(row + x, data, n);
        set_data(row, data + n, HR_VIEW_COLUMNS - n);
    }
}

/* Fetch up to 16 adjacent cells per cache lookup. Batched map writes also
   avoid a VRAM bank change for every palette in the newly visible edge. */
static void strip(uint16_t x, uint16_t y, uint8_t column) {
    static uint8_t tiles[HR_VIEW_COLUMNS];
#ifdef HR_SCENERY
    uint16_t origin_x = x, origin_y = y;
#endif
#ifdef HR_MAP_COLORS
    static uint8_t colors[HR_VIEW_COLUMNS];
#endif
    uint8_t count = column ? HR_VIEW_ROWS : HR_VIEW_COLUMNS;
    uint8_t left = x & 31, top = y & 31;
    uint16_t width = (uint16_t)world_width >> 3, height = (uint16_t)world_height >> 3;
    uint8_t i = 0;
#ifdef HR_SCENERY_ONLY
    /* A pristine background already supplies every visible tile. Keep
       the collision map out of the draw until a saved edit can override it. */
    if (!hr_progress.changed && x < width && y < height) {
        uint16_t available = column ? height - y : width - x;
        i = available < count ? available : count;
        memset(colors, HR_SCENERY, i);
        if (column)
            y += i;
        else
            x += i;
    }
#endif
    while (i < count && x < width && y < height) {
        const uint8_t *data = hr_tile_ptr(x, y);
        uint16_t step = column ? HR_ROW_STRIDE : 1;
        uint16_t available = column ? height - y : width - x;
        uint8_t n = 16 - ((column ? y : x) & 15);
#ifdef HR_DIRECT_WIDTH
        if (!hr_progress.changed) n = count;
#endif
        if (n > available) n = available;
        if (n > count - i) n = count - i;
        if (column)
            y += n;
        else
            x += n;
        do {
            uint8_t id = *data;
            tiles[i] = hr_tiles[id];
#ifdef HR_MAP_COLORS
            colors[i] = hr_colors[id];
#endif
            ++i;
            data += step;
        } while (--n);
    }
#ifdef HR_SCENERY
    hr_scenery_strip(origin_x, origin_y, column, i, tiles, colors);
#endif
    if (i < count) {
        memset(tiles + i, 0, count - i);
#ifdef HR_MAP_COLORS
        memset(colors + i, 0, count - i);
#endif
    }
#ifdef HR_MAP_COLORS
    if (HR_CGB) {
        VBK_REG = VBK_ATTRIBUTES;
        write_strip(left, top, column, colors);
        VBK_REG = VBK_TILES;
    }
#endif
    write_strip(left, top, column, tiles);
}

/* The camera needs columns view..view+20. Keep one spare on each side
   for diagonal motion. If drawing a row or resizing the window already
   occupies this tick, refill a spare column on the next quiet tick.
   Move at most one column when catching up, unless the camera jumped. */
static int16_t column_origin(int16_t view, uint8_t busy) {
    if (busy && (uint16_t)(view - shown_x) <= 2) return shown_x;
    if (view == shown_x - 1) return view;
    if (view == shown_x + 3) return view - 2;
    return view > 0 ? view - 1 : 0;
}

#ifdef HR_SCREEN_CACHE
/* A cached 20 x 18 room has exactly four regions. An edit in another
   room must not disqualify this one. The mutable path restores its
   collision cache and display from the same change log. */
static uint8_t unmodified_screen(void) {
    if (world_width != 160 || world_height != 144) return 0;
#if hrp_world_changes
    for (uint8_t i = 0; i < hr_progress.changed; ++i)
        if ((uint16_t)(hr_progress.changes[i].region - start) < 4) return 0;
#endif
    return hr_copy_screen();
}
#endif

static void scroll_view(void) {
    if (camera_x > world_width - 160) camera_x = world_width - 160;
    if (camera_y > world_height - 144) camera_y = world_height - 144;
    if (camera_x < 0) camera_x = 0;
    if (camera_y < 0) camera_y = 0;
    int16_t top = camera_y >> 3;
    uint8_t busy = top != shown_y;
#ifdef HR_USE_interface
    static uint8_t last_window;
    if (hr_window_top != last_window) busy = 1;
    last_window = hr_window_top;
#endif
    int16_t left = column_origin(camera_x >> 3, busy);
    if (shown_x == left && shown_y == top) return;
    int16_t dx = left - shown_x, dy = top - shown_y;
    if (dx >= HR_VIEW_COLUMNS || dx <= -HR_VIEW_COLUMNS || dy >= HR_VIEW_ROWS || dy <= -HR_VIEW_ROWS) {
#ifdef HR_SCREEN_CACHE
        if (unmodified_screen()) {
            shown_x = shown_y = 0;
            return;
        }
#endif
        for (uint8_t i = 0; i < HR_VIEW_ROWS; ++i)
            strip(left, top + i, 0);
    } else {
        /* GBDK wraps the destination at 32 tiles. Only new edges change. */
        while (dx > 0) {
            strip(left + HR_VIEW_COLUMNS - dx, top, 1);
            --dx;
        }
        while (dx < 0) {
            strip(left - 1 - dx, top, 1);
            ++dx;
        }
        while (dy > 0) {
            strip(left, top + HR_VIEW_ROWS - dy, 0);
            --dy;
        }
        while (dy < 0) {
            strip(left, top - 1 - dy, 0);
            ++dy;
        }
    }
    shown_x = left;
    shown_y = top;
}
