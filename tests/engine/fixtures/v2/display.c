#pragma bank 255
#include "core.h"

/* Large enough to make a broken count loop deterministic. */
static const uint8_t empty[1026] = {0, 8};
static const uint8_t huge[1026] = {255, 8};
static const uint8_t one[] = {1, 8, 0, 0, 6, 0};
volatile uint8_t __at(0xCC00) complete;
uint8_t __at(0xCE00) tile[16];

void game(void) BANKED {
    uint8_t i;
    complete = 0;
    fade_in();
    if (send(0x8100, tile, 0) || send(0x8100, tile, 65) || send(0x8100, tile + 1, 1) ||
        send(0x8102, tile, 1) || send(0x9FF0, tile, 2) || send(0x7000, tile, 1)) return;
    strip_count = 255;
    frame();
    if (strip_count) return;
    strips[0].line = 0;
    strips[1].line = 80;
    strips[1].x = 6;
    strip_count = 2;
    for (i = 1; i <= 120; ++i) {
        cells[0] = i;
        cells[17 * 32] = i;
        attrs[0] = i & 7;
        attrs[17 * 32] = i & 7;
        cells_changed = 1;
        if (i % 10 == 0) {
            tile[0] = i;
            if (!send(0x8101, tile, 1)) return;
            colors[0] = i;
            colors_changed = 1;
        }
        spr(one, 8, 9, 0);
        spr(one, -8, 9, 0);
        spr(one, 16, -16, 0);
        spr(empty, 0, 0, 0);
        spr(huge, 0, 0, 0);
        frame();
    }
    /* B asks for the final drain. Without it the display should be within one tick. */
    if (held & J_B) wait(1);
    complete = 0x5A;
    for (;;) vsync();
}
