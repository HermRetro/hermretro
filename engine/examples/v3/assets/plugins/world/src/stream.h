/* Fetch up to 16 adjacent cells per cache lookup. Batched map writes also
   avoid a VRAM bank change for every palette in the newly visible edge. */
static void strip(uint16_t x, uint16_t y, uint8_t column) {
    static uint8_t tiles[21];
#ifdef HR_MAP_COLORS
    static uint8_t colors[21];
#endif
    uint8_t count = column ? 19 : 21;
    uint8_t w = column ? 1 : 21, h = column ? 19 : 1;
    uint8_t left = x & 31, top = y & 31;
    uint16_t width = (uint16_t)world_width >> 3, height = (uint16_t)world_height >> 3;
    uint8_t i = 0;
    while (i < count && x < width && y < height) {
        const uint8_t *data = region(x, y) + offset(x, y);
        uint8_t step = column ? 16 : 1;
        uint16_t available = column ? height - y : width - x;
        uint8_t n = 16 - ((column ? y : x) & 15);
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
    if (i < count) {
        memset(tiles + i, 0, count - i);
#ifdef HR_MAP_COLORS
        memset(colors + i, 0, count - i);
#endif
    }
#ifdef HR_MAP_COLORS
    if (_cpu == CGB_TYPE) {
        VBK_REG = VBK_ATTRIBUTES;
        set_tiles(left, top, w, h, (uint8_t *)0x9800, colors);
        VBK_REG = VBK_TILES;
    }
#endif
    set_tiles(left, top, w, h, (uint8_t *)0x9800, tiles);
}

static void scroll_view(void) {
    if (camera_x > world_width - 160) camera_x = world_width - 160;
    if (camera_y > world_height - 144) camera_y = world_height - 144;
    if (camera_x < 0) camera_x = 0;
    if (camera_y < 0) camera_y = 0;
    int16_t left = camera_x >> 3, top = camera_y >> 3;
    if (shown_x == left && shown_y == top) return;
    int16_t dx = left - shown_x, dy = top - shown_y;
    if (dx >= 21 || dx <= -21 || dy >= 19 || dy <= -19) {
        for (uint8_t i = 0; i < 19; ++i)
            strip(left, top + i, 0);
    } else {
        /* GBDK wraps the destination at 32 tiles. Only new edges change. */
        while (dx > 0) {
            strip(left + 21 - dx, top, 1);
            --dx;
        }
        while (dx < 0) {
            strip(left - 1 - dx, top, 1);
            ++dx;
        }
        while (dy > 0) {
            strip(left, top + 19 - dy, 0);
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
