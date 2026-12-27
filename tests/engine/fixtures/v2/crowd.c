#pragma bank 255
#include <string.h>
#include "core.h"

BANKREF(stage)
BANKREF_EXTERN(stage)
static const uint8_t empty[256] = {0};
static const uint16_t palette[28] = {0, 31, 992, 32767};
static const scene_t stage = {
    BANK(stage), 16, 16, 1, 1, empty, empty, empty, empty, empty, 0, palette
};
static const uint8_t four[] = {4, 32, 16, 0,0,2,0, 0,8,4,1, 0,16,6,2, 0,24,8,3};
static const uint8_t two[] = {2, 16, 16, 0,0,10,0, 0,8,12,1};
volatile uint8_t __at(0xCBF0) complete;
volatile uint16_t __at(0xCBF2) missed;
uint8_t __at(0xCC00) images[1024];
static thing_t crowd[8];

static void draw(void) {
    uint8_t i;
    for (i = 0; i < 8; ++i) {
        thing_t *a = &crowd[i];
        move(a);
        spr(four, a->x, a->y, (i & 1 ? FLIP : 0) | (i & 2 ? FLIP_Y : 0));
    }
    for (i = 0; i < 4; ++i) spr(two, 136, 16 + i * 32, BEHIND);
    spr(two, 0, 0, 0);  /* full, including the last legal slot */
}

void game(void) BANKED {
    uint8_t i;
    complete = 1;
    scene(&stage);
    for (i = 0; i < 8; ++i) {
        thing_t *a = &crowd[i];
        a->x = (i & 1) * 48;
        a->y = 16 + (i >> 1) * 32;
        a->vx = 128;
        a->w1 = 31;
        a->h1 = 15;
    }
    fade(4);
    frame();
    frame();
    late = 0;
    for (i = 0; i < 64; ++i) {
        draw();
        frame();
    }
    missed = late;
    complete = 2;
    /* Keep the OAM list while testing both the final and the queued DMA paths. */
    memset(images, 0x3C, sizeof(images));
    if (!send(0x8000, images, 64) || send(0x8400, images, 1)) return;
    wait(1);
    for (i = 0; i < 4; ++i) {
        memset(images + i * 256u, 0x60 + i, 256);
        if (!send(0x8001 + i * 256u, images + i * 256u, 16)) return;
    }
    if (send(0x8501, images, 1)) return;
    colors_changed = cells_changed = 1;
    wait(1);
    complete = 0x5A;
    for (;;) vsync();
}
