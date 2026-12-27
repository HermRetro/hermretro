#pragma bank 255
#include "core.h"

/* Exercise the wrapping cache at maximum width and height. The
   pattern changes every lap so a stale block at the same address is visible. */
BANKREF(camera)
BANKREF_EXTERN(camera)
static const uint8_t empty[254 * 15] = {0};
static const uint8_t tiles[64] = {0};
static const uint8_t blocks[] = {
    0,1,2,3, 3,2,1,0,
    1,2,3,0, 0,3,2,1,
    2,3,0,1, 1,0,3,2,
    3,0,1,2, 2,1,0,3
};
static const uint8_t kinds_table[256] = {0};
static const uint16_t palette[28] = {0};
static const scene_t wide = {
    BANK(camera), 254, 15, 4, 4, empty, tiles, blocks, kinds_table, kinds_table, 0, palette
};
static const scene_t tiny = {
    BANK(camera), 1, 1, 4, 4, empty, tiles, blocks, kinds_table, kinds_table, 0, palette
};
static const scene_t tall = {
    BANK(camera), 29, 128, 4, 4, empty, tiles, blocks, kinds_table, kinds_table, 0, palette
};
volatile uint8_t __at(0xCC00) progress;
volatile uint8_t __at(0xCC01) row_error;
volatile uint8_t __at(0xCC02) column_error;
volatile uint16_t __at(0xCC04) dropped;

static uint8_t pattern(uint8_t x, uint8_t y) {
    return (x ^ (x >> 4) ^ (y + (y >> 4))) & 3;
}
static void fill(const scene_t *s) {
    uint8_t x, y;
    scene(s);
    for (y = 0; y < scene_h; ++y) for (x = 0; x < scene_w; ++x) block_put(x, y, pattern(x, y));
    strips[0].line = 0;
    strip_count = 1;
}

static uint8_t verify(void) {
    uint8_t x, y, n = strip_count ? 16 : 11;
    for (y = 0; y < n; ++y) {
        uint8_t r = (cam_y >> 4) + y;
        for (x = 0; x < n; ++x) {
            uint16_t c = (cam_x >> 4) + x;
            uint16_t pos = ((uint16_t)(r & 15) << 6) + ((c & 15) << 1);
            uint8_t value = pattern(c >= scene_w ? scene_w - 1 : (uint8_t)c, r >= scene_h ? scene_h - 1 : r);
            const uint8_t *b = blocks + ((uint16_t)value << 3);
            if (cells[pos] != b[0] || cells[pos + 1] != b[1] || cells[pos + 32] != b[2] || cells[pos + 33] != b[3] ||
                attrs[pos] != b[4] || attrs[pos + 1] != b[5] || attrs[pos + 32] != b[6] || attrs[pos + 33] != b[7]) {
                row_error = y;
                column_error = x;
                return 0;
            }
        }
    }
    ++progress;
    return 1;
}

static uint8_t move_view(uint8_t x, uint8_t y) {
    cam((int16_t)x << 4, (int16_t)y << 4);
    frame();
    return verify();
}

void game(void) BANKED {
    progress = 0;
    fill(&wide);
    fade(4);
    if (!move_view(0, 0) || !move_view(13, 4) || !move_view(2, 5) || !move_view(244, 6)) return;
    /* The world is 254 blocks wide. A write at x=0 cannot alias the
       visible padding at x=256. The final block repeats to the right and down. */
    block_put(0, 8, 3);
    if (!verify()) return;
    block_put(253, 14, 1);
    if (cells[0] != 1 || attrs[0] != 0) return;
    block_put(253, 14, pattern(253, 14));
    if (!verify() || !move_view(241, 4) || !move_view(244, 2)) return;
    frame();
    late = 0;
    cam(238 * 16, 2 * 16);
    frame();
    dropped = late;
    if (!verify()) return;
    strip_count = 0;
    if (!move_view(244, 6) || !move_view(236, 2)) return;
    /* An ordinary view also exposes padding when the map is smaller than the screen. */
    scene(&tiny);
    frame();
    block_put(0, 0, 3);
    if (cells[17 * 32 + 19] != 2 || attrs[17 * 32 + 19] != 3) return;
    block_clear(0, 0);
    if (!verify()) return;
    fill(&tall);
    if (!move_view(3, 118) || !move_view(18, 119) || !move_view(19, 110) ||
        !move_view(13, 103) || !move_view(5, 118) || !move_view(0, 0)) return;
    frame();
    progress = 0x5A;
    for (;;) vsync();
}
