/* Stream the held frame from VRAM. At most one tile byte is in flight.
   Background coordinates follow the camera in whole cells. */
static uint8_t live_layer, live_row, live_count, live_feed, live_palette;
static void transfer(void);

static uint8_t mirror(uint8_t value) {
    value = ((value & 0x55) << 1) | ((value >> 1) & 0x55);
    value = ((value & 0x33) << 2) | ((value >> 2) & 0x33);
    return (value << 4) | (value >> 4);
}

static uint8_t screen_dot(uint16_t i) {
    uint8_t x = i >> 4, y = live_row + 2 * print_strips;
    if (x >= 20) {
        x -= 20;
        ++y;
    }
    uint8_t *map = (uint8_t *)0x9800;
    if (live_layer == 2) {
#ifdef HR_USE_interface
        if (y >= hr_rows) return 0;
#endif
        map = (uint8_t *)0x9c00;
    } else {
        x = (x + (camera_x >> 3)) & 31;
        y = (y + (camera_y >> 3)) & 31;
    }
    uint8_t *cell = map + (uint16_t)y * 32u + x;
    uint8_t bank = 0, attributes = 0;
    if (_cpu == CGB_TYPE) {
        bank = VBK_REG & 1;
        VBK_REG = VBK_ATTRIBUTES;
        attributes = get_vram_byte(cell);
        VBK_REG = VBK_TILES;
    }
    uint8_t tile = get_vram_byte(cell);
    if (_cpu == CGB_TYPE) VBK_REG = (attributes & 8) ? 1 : 0;
    uint8_t *pattern = (uint8_t *)(tile < 128 ? 0x9000u : 0x8000u) + (uint16_t)tile * 16u;
    uint8_t offset = i & 15;
    if (attributes & 0x40) offset ^= 14;
    uint8_t data = get_vram_byte(pattern + offset);
    if (_cpu == CGB_TYPE) VBK_REG = bank;
    return attributes & 0x20 ? mirror(data) : data;
}

/* Hold the published frame while the physical port owns its slow clock.
   B cancels on an edge, so opening a print from B is safe. */
static void print_frame(void) {
    uint8_t fast = _cpu == CGB_TYPE && (KEY1_REG & KEY1F_DBLSPEED);
    uint8_t old = joypad();
    if (fast) cpu_slow();
    while (print_state == PRINT_BUSY) {
        for (uint8_t i = 0; i < 8 && print_state == PRINT_BUSY; ++i)
            transfer();
        if (print_state != PRINT_BUSY) break;
        vsync();
        uint8_t now = joypad();
        if (now & ~old & J_B) hr_cancel_print();
        old = now;
    }
    if (fast) cpu_fast();
    hr_flush_input();
    hr_consume(J_B);
}
