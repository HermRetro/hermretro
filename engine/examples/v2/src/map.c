#include <string.h>
#include "runtime.h"

#define OUTSIDE 255
#define WALL 254

/* Declare the switched map so the builder can check other placements.
   gbdk.json assigns this array to bank 2. Only peek, poke and load_row access it. */
uint8_t __at(0xD000) scene_map[3840];
uint8_t __at(0xD400) rows[256];
uint8_t __at(0xD500) kinds[256];
uint8_t scene_w, scene_h;
static scene_t current;
static uint8_t left, top, line, drawn;

/* The stack has the same addresses in bank 1: registers only, and no interrupt while bank 2 is in. */
static uint8_t peek(const uint8_t *p) NAKED { p;
__asm
    di
    ld   a,#2
    ldh  (_SVBK_REG),a
    ld   a,(de)
    ld   e,a
    ld   a,#1
    ldh  (_SVBK_REG),a
    ld   a,e
    reti
__endasm; }
static void poke(uint8_t *p, uint8_t v) NAKED { p; v;
__asm
    ld   l,a
    di
    ld   a,#2
    ldh  (_SVBK_REG),a
    ld   a,l
    ld   (de),a
    ld   a,#1
    ldh  (_SVBK_REG),a
    reti
__endasm; }
static void load_row(uint8_t *to, const uint8_t *from) NAKED { to; from;      /* scene_w blocks and the wall after them */
__asm
    ld   hl,#_scene_w
    ld   l,(hl)
    di
    ld   a,#2
    ldh  (_SVBK_REG),a
1$:
    ld   a,(bc)
    inc  bc
    ld   (de),a
    inc  de
    dec  l
    jr   nz,1$
    ld   a,#254
    ld   (de),a
    ld   a,#1
    ldh  (_SVBK_REG),a
    reti
__endasm; }
static uint8_t *cell(uint8_t c, uint8_t r) { return (uint8_t *)(((uint16_t)rows[128 + r] << 8) | rows[r]) + c; }
static void draw_block(uint16_t c, uint8_t r, const uint8_t *blocks) {
    uint16_t at = ((uint16_t)(r & 15) << 6) + ((c & 15) << 1);
    uint8_t *d = &cells[at];
    const uint8_t *b;
    if (c >= scene_w) c = scene_w - 1;
    if (r >= scene_h) r = scene_h - 1;
    b = blocks + ((uint16_t)peek(cell((uint8_t)c, r)) << 3);
    d[0] = *b++; d[1] = *b++; d[32] = *b++; d[33] = *b++;
    d = &attrs[at];
    d[0] = *b++; d[1] = *b++; d[32] = *b++; d[33] = *b;
}
static void draw_blocks(uint16_t c, uint8_t r, uint8_t w, uint8_t h) {
    uint8_t x, bank = CURRENT_BANK;
    SWITCH_ROM(current.bank);
    for (; h; h--, r++) for (x = 0; x != w; x++) draw_block(c + x, r, current.blocks);
    SWITCH_ROM(bank);
    cells_changed = 1;
}
static void follow(void) {
    uint8_t c = (uint8_t)(cam_x >> 4), r = (uint8_t)(cam_y >> 4);
    uint8_t n = strip_count ? 16 : 11;                 /* strips may show any part of the 16 x 16 blocks */
    if (drawn != n || (uint8_t)(c - left + 1) > 2 || (uint8_t)(r - top + 1) > 2) draw_blocks(c, r, n, n);
    else {
        if (c != left) draw_blocks(c > left ? c + n - 1 : c, r, 1, n);
        if (r != top) draw_blocks(c, r > top ? r + n - 1 : r, n, 1);
    }
    if (!drawn || c != left || r != top) view_moved = 1;
    left = c; top = r; drawn = n;
    if ((uint8_t)(cam_y >> 3) != line) { line = (uint8_t)(cam_y >> 3); view_moved = 1; }   /* frame() sends 19 lines from this one */
}

void scene(const scene_t *s) {
    uint8_t i, bank = CURRENT_BANK;
    uint8_t *to = scene_map;
    const uint8_t *from = s->map;
    if (!s->w || s->w == 255 || !s->h || s->h > 128 || (s->w + 1u) * s->h > 3840u ||
        s->tiles > 416 || !s->block_count || s->block_count > 254) return;
    current = *s;
    s = &current;
    cam_x = cam_y = 0;
    scene_w = s->w; scene_h = s->h;
    SWITCH_ROM(s->bank);
    for (i = 0; i < scene_h; i++) {
        rows[i] = (uint8_t)(uint16_t)to;
        rows[128 + i] = (uint16_t)to >> 8;
        load_row(to, from);
        to += scene_w + 1;
        from += scene_w;
    }
    memcpy(kinds, s->kinds, 256);
    memcpy(colors, s->colors, 56);
    colors_changed = 1;
    load_background(s->tile_data, s->tiles);
    SWITCH_ROM(bank);
    drawn = 0;
    strip_count = 0;
    before_frame = follow;
}
void cam(int16_t x, int16_t y) {
    int16_t most = ((int16_t)scene_w << 4) - 160;
    if (x > most) x = most;
    cam_x = x < 0 ? 0 : x;
    most = ((int16_t)scene_h << 4) - scene_lines;
    if (y > most) y = most;
    cam_y = y < 0 ? 0 : y;
}
uint8_t block(int16_t x, int16_t y) {
    uint16_t c = (uint16_t)x >> 4, r = (uint16_t)y >> 4;
    if (c >= scene_w) return WALL;
    if (r >= scene_h) return OUTSIDE;
    return peek(cell((uint8_t)c, (uint8_t)r));
}
uint8_t at(int16_t x, int16_t y) { return kinds[block(x, y)]; }
void block_put(uint8_t c, uint8_t r, uint8_t b) {
    if (c >= scene_w || r >= scene_h || b >= current.block_count) return;
    poke(cell(c, r), b);
    if ((uint8_t)(c - left) < drawn && (uint8_t)(r - top) < drawn) draw_blocks(c, r, 1, 1);
}
void block_clear(uint8_t c, uint8_t r) {
    uint8_t b, bank = CURRENT_BANK;
    if (c >= scene_w || r >= scene_h) return;
    SWITCH_ROM(current.bank);
    b = current.under[peek(cell(c, r))];
    SWITCH_ROM(bank);
    block_put(c, r, b);
}
