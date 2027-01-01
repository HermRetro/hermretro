/* Compiled in the same bank as its optional packet and border data. */
#include <gb/sgb.h>

uint8_t hr_sgb;

static void settle(uint8_t frames) {
    while (frames--) vsync();
}

static void send_packet(uint8_t *packet) {
    uint16_t start = sys_time;
    sgb_transfer(packet);
    /* Count the transfer library's own waits toward the interval. */
    while ((uint16_t)(sys_time - start) < 6) vsync();
}

#ifdef HR_SGB_LIVE
uint8_t hr_sgb_inks[32];

/* PAL01 and PAL23 transmit a pair. The second palette shares color zero. */
static void send_pair(uint8_t pair) {
    uint8_t packet[16];
    const uint8_t *data = hr_sgb_inks + pair * 16;
    packet[0] = ((pair ? SGB_PAL_23 : SGB_PAL_01) << 3) | 1;
    memcpy(packet + 1, data, 8);
    memcpy(packet + 9, data + 10, 6);
    packet[15] = 0;
    send_packet(packet);
}

void hr_sgb_refresh(uint8_t first, uint8_t last) BANKED {
    if (!hr_sgb) return;
    if (first < 2) send_pair(0);
    if (last >= 2) send_pair(1);
}
#endif

void hr_sgb_style(uint8_t style) BANKED {
#if STYLE_COUNT
    uint8_t i, end;
    if (!hr_sgb || style >= STYLE_COUNT) return;
    i = style_index[style];
    end = style_index[style + 1];
#ifdef HR_SGB_LIVE
    for (uint8_t pair = 0; pair != 2; ++pair) {
        const uint8_t *src = style_data + ((uint16_t)(i + pair) << 4) + 1;
        uint8_t *dest = hr_sgb_inks + pair * 16;
        memcpy(dest, src, 8);
        memcpy(dest + 8, src, 2);
        memcpy(dest + 10, src + 8, 6);
    }
#endif
    while (i < end) {
        /* The GBDK transfer API expects writable memory. Each style
           command is one 16-byte packet in banked ROM. */
        uint8_t packet[16];
        memcpy(packet, style_data + ((uint16_t)i << 4), sizeof(packet));
        send_packet(packet);
        ++i;
    }
#else
    (void)style;
#endif
}

void hr_sgb_area(uint8_t x, uint8_t y, uint8_t width, uint8_t height, uint8_t palette) BANKED {
    if (palette <= 3) hr_sgb_region(x, y, width, height, 3, palette * 5);
}

void hr_sgb_region(uint8_t x, uint8_t y, uint8_t width, uint8_t height, uint8_t mask, uint8_t colors) BANKED {
    uint8_t packet[16];
    if (!hr_sgb || x >= 20 || y >= 18 || !width || !height ||
        width > 20 - x || height > 18 - y || !mask || mask > 7 || colors > 63) return;
    memset(packet, 0, sizeof(packet));
    packet[0] = (SGB_ATTR_BLK << 3) | 1;
    packet[1] = 1;
    packet[2] = mask;
    packet[3] = colors;
    packet[4] = x;
    packet[5] = y;
    packet[6] = x + width - 1;
    packet[7] = y + height - 1;
    send_packet(packet);
}

#ifdef BORDER_COUNT
static void command(uint8_t code, uint8_t value) {
    uint8_t packet[16];
    memset(packet, 0, sizeof(packet));
    packet[0] = (code << 3) | 1;
    packet[1] = value;
    send_packet(packet);
}

/* The SGB reads 4096 bytes from the display itself. Keep the signal
   unmodified for the next five full video frames after the command. */
static void transmit(const uint8_t *src, uint16_t size, uint8_t code, uint8_t page) {
    memcpy((void *)0x8000, src, size);
    if (size < 4096) memset((void *)(0x8000u + size), 0, 4096 - size);
    DISPLAY_ON;
    vsync();
    command(code, page);
    vsync();
    DISPLAY_OFF;
}

static void install_border(void) {
    uint8_t n = 0;
    uint8_t *cell = (uint8_t *)0x9800;
    command(SGB_MASK_EN, 1);
    DISPLAY_OFF;
    LCDC_REG = LCDCF_BG8000 | LCDCF_BGON; /* map at 9800, no window or sprites */
    BGP_REG = 0xe4;
    SCX_REG = SCY_REG = 0;
    do {
        *cell++ = n++;
        if (n % 20 == 0) cell += 12;
    } while (n);
#if BORDER_COUNT > 128
    transmit(border_tiles, 4096, SGB_CHR_TRN, 0);
    transmit(border_tiles + 4096, sizeof(border_tiles) - 4096, SGB_CHR_TRN, 1);
#else
    transmit(border_tiles, sizeof(border_tiles), SGB_CHR_TRN, 0);
#endif
    transmit(border_picture, sizeof(border_picture), SGB_PCT_TRN, 0);
    memset((void *)0x8000, 0, 4096);
    DISPLAY_ON;
    vsync();
    command(SGB_MASK_EN, 0);
}
#endif

void hr_sgb_boot(void) BANKED {
    hr_sgb = 0;
    if (HR_CGB) return;
    DISPLAY_ON;
    settle(4); /* Allow the PAL receiver to finish starting up. */
    if (!sgb_check()) return;
    hr_sgb = 1;
    settle(5);
#ifdef BORDER_COUNT
    install_border();
#endif
#if STYLE_COUNT
    hr_sgb_style(0);
#endif
#ifdef HR_MULTIPLAYER
    hr_pad_init();
#endif
}
