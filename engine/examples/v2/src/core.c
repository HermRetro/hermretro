#include <string.h>
#include "runtime.h"

#define BITS 8

typedef struct { uint8_t bank, blocks; uint16_t from, to; } job_t;
typedef struct { int16_t x, y; int8_t vx, vy; uint8_t left; const uint8_t *const *look; } bit_t;

uint8_t held, pressed, hr_released, tick, colors_changed, cells_changed, view_moved;
uint16_t colors[64];
int16_t cam_x, cam_y;
uint8_t __at(0xD600) cells[1024];
uint8_t __at(0xDA00) attrs[1024];
void (*before_frame)(void);
uint8_t scene_lines = 144;                      /* lines of the scene above a status window */
strip_t strips[8];
uint8_t strip_count;
volatile uint16_t late;

static uint16_t shown[64];
static uint8_t level = 4, oam_at, oam_last, keep;
static uint16_t seed = 0xACE1;
static uint8_t scroll_y, colors_ready, split;
static volatile uint8_t ready;
static job_t jobs[4];
static uint8_t job_count, job_blocks, pending, next_half;
static strip_t lists[2][9];                     /* the strips on screen, and those of the next frame */
static uint8_t list;
static const strip_t *strip;
static bit_t bits[BITS];
static uint8_t bits_left, bit_at;

static void dma(uint16_t from, uint16_t to, uint8_t blocks) {
    HDMA1_REG = from >> 8;
    HDMA2_REG = (uint8_t)from;
    HDMA3_REG = to >> 8;
    HDMA4_REG = (uint8_t)to;
    HDMA5_REG = blocks - 1;
}

static void send_cells(void) {
    uint8_t row = scroll_y >> 3, first = 32 - row, second;
    uint16_t at = (uint16_t)row << 5;
    if (first > 19) first = 19;
    second = 19 - first;
    VBK_REG = 0;
    dma(0xD600 + at, 0x9800 + at, first << 1);
    if (second) dma(0xD600, 0x9800, second << 1);
    VBK_REG = 1;
    dma(0xDA00 + at, 0x9800 + at, first << 1);
    if (second) dma(0xDA00, 0x9800, second << 1);
    cells_changed = 0;
}

static void send_half(void) {                    /* under strips any row may show: 16 rows a frame */
    uint16_t at = next_half ? 0x200 : 0;
    VBK_REG = 0; dma(0xD600 + at, 0x9800 + at, 32);
    VBK_REG = 1; dma(0xDA00 + at, 0x9800 + at, 32);
    pending &= ~(1u << next_half);
    next_half ^= 1;
}

static void next_strip(void) {                   /* on the line above a strip, in its horizontal blank */
    uint8_t x = strip->x, y = strip->y;
    while (STAT_REG & 2) ;
    SCX_REG = x; SCY_REG = y;
    strip++;
    LYC_REG = strip->line - 1;
}

static void send_colors(void) {
    uint8_t n = 8;
    const uint8_t *c = (const uint8_t *)shown;
    BCPS_REG = OCPS_REG = 0x80;
    do {
        BCPD_REG = *c++; BCPD_REG = *c++; BCPD_REG = *c++; BCPD_REG = *c++;
        BCPD_REG = *c++; BCPD_REG = *c++; BCPD_REG = *c++; BCPD_REG = *c++;
    } while (--n);
    n = 8;
    do {
        OCPD_REG = *c++; OCPD_REG = *c++; OCPD_REG = *c++; OCPD_REG = *c++;
        OCPD_REG = *c++; OCPD_REG = *c++; OCPD_REG = *c++; OCPD_REG = *c++;
    } while (--n);
    colors_ready = 0;
}

static void send_jobs(void) {
    const job_t *j = jobs;
    for (; job_count; job_count--, j++) {
        SWITCH_ROM(j->bank);
        VBK_REG = (uint8_t)j->to & 1;
        dma(j->from, j->to & 0xFFF0, j->blocks);
    }
    job_blocks = 0;
}

/* Budget for one large transfer per VBlank. Keep the old camera and sprites
   together until the last transfer. The producer waits, so queued sources
   stay valid and a scrolling map cannot starve a palette or tile upload. */
static void blank(void) {
    uint8_t bank = CURRENT_BANK, video = VBK_REG;
    uint8_t now = ready && LY_REG >= 144 && LY_REG < 146;
    if (now) {
        if (colors_ready && (job_count || pending || cells_changed)) {
            send_colors();
        } else if (job_count && (pending || cells_changed)) {
            send_jobs();
        } else {
            refresh_OAM();
            list ^= 1;
            if (pending) send_half();
            else if (cells_changed) send_cells();
            else if (colors_ready) send_colors();
            else if (job_count) send_jobs();
            ready = 0;
        }
        VBK_REG = video;
        SWITCH_ROM(bank);
    } else if (level == 4) late++;
    strip = lists[list];
    SCX_REG = strip->x;
    SCY_REG = strip->y;
    strip++;
    LYC_REG = strip->line - 1;
    band_update();
}

uint8_t send(uint16_t to, const void *from, uint8_t blocks) {
    uint16_t source = (uint16_t)from, size = (uint16_t)blocks << 4;
    job_t *j = &jobs[job_count];
    if (!blocks || job_count == 4 || blocks > 64 - job_blocks) return 0;
    if (!source || (source & 15) || (to & 14) || to < 0x8000 || (to & 0xFFF0) > 0xA000u - size) return 0;
    if (source < 0x8000) {
        if ((source & 0x3FFF) > 0x4000u - size) return 0;
    } else if (source < 0xC000 || source > 0xE000u - size) return 0;
    j->bank = CURRENT_BANK; j->from = (uint16_t)from; j->to = to; j->blocks = blocks;
    job_blocks += blocks;
    job_count++;
    return 1;
}

static void prepare_colors(void) {
    uint8_t i = 64, l = level;
    const uint16_t *c = colors;
    uint16_t *d = shown, v;
    colors_changed = 0;
    do {
        v = *c++;
        if (l == 4) ;
        else if (l == 0) v = 0;
        else if (l == 1) v = (v >> 2) & 0x1CE7;
        else if (l == 2) v = (v >> 1) & 0x3DEF;
        else if (l == 3) v -= (v >> 2) & 0x1CE7;
        else if (l == 5) v += (~v >> 2) & 0x1CE7;
        else if (l == 6) v += (~v >> 1) & 0x3DEF;
        else v = ~((~v >> 2) & 0x1CE7) & 0x7FFF;
        *d++ = v;
    } while (--i);
    colors_ready = 1;
}

static void hide_rest(void) {
    uint8_t i = oam_at;
    uint8_t *o = (uint8_t *)shadow_OAM + i;
    for (; i < oam_last; i += 4, o += 4) *o = 0;
    oam_last = oam_at;
}

void burst(int16_t x, int16_t y, const uint8_t *const *look, uint8_t n) {
    static const int8_t way[] = {2, -1, -2, -1, 1, -2, -1, -2, 2, 1, -2, 1, 0, -2, 0, 1};
    const int8_t *d = way;
    bit_t *b;
    if (n > BITS) n = BITS;
    for (; n; n--) {
        b = &bits[bit_at];
        bit_at = (bit_at + 1) & (BITS - 1);
        b->x = x; b->y = y; b->vx = *d++; b->vy = *d++;
        b->look = look; b->left = 16;
    }
    bits_left = 16;
}
static void draw_bits(void) {
    bit_t *b = bits;
    uint8_t i;
    bits_left--;
    for (i = 0; i != BITS; i++, b++) if (b->left) {
        b->left--;
        b->x += b->vx; b->y += b->vy;
        spr(b->look[(15 - b->left) >> 2], b->x, b->y, 0);
    }
}

static void set_strips(void) {
    uint8_t i;
    strip_t *to = lists[list ^ 1];
    if (strip_count > 8 || strips[0].line) strip_count = 0;
    for (i = 1; i < strip_count; ++i) {
        if (strips[i].line >= 144 || strips[i].line <= strips[i - 1].line + 1) strip_count = 0;
    }
    if (strip_count) {
        if (cells_changed || view_moved || !split) pending = 3;
        cells_changed = 0;
        memcpy(to, strips, strip_count * sizeof(strip_t));
        to[strip_count].line = 0;
    } else {
        if (split || view_moved || scroll_y != (uint8_t)cam_y) cells_changed = 1;
        pending = next_half = 0;
        to->x = (uint8_t)cam_x;
        to->y = scroll_y = (uint8_t)cam_y;
        to[1].line = 0;
    }
    split = strip_count;
    view_moved = 0;
}

void frame(void) {
    uint8_t was = held;
    if (!keep) {
        if (bits_left) draw_bits();
        hide_rest();
    }
    if (before_frame) before_frame();
    if (colors_changed) prepare_colors();
    set_strips();
    ready = 1;
    while (ready) vsync();
    if (!keep) oam_at = 0;
    tick++;
    held = joypad();
    pressed = held & ~was;
    hr_released = was & ~held;
    if (pressed) { seed += DIV_REG; if (!seed) seed = 1; }
}

void hold_sprites(void) {
    if (oam_at) hide_rest();
    keep = 1;
}

void release_sprites(void) {
    keep = 0;
    oam_at = 0;
}

void wait(uint8_t frames) {
    hold_sprites();
    while (frames--) frame();
    release_sprites();
}

uint8_t roll(void) {
    seed ^= seed << 7;
    seed ^= seed >> 9;
    seed ^= seed << 8;
    return seed >> 8;
}
uint8_t rnd(uint8_t n) { return (uint16_t)roll() * n >> 8; }

void fade(uint8_t to) {
    level = to;
    colors_changed = 1;
}
void fade_out(void) {
    uint8_t i = 4;
    do { fade(--i); wait(3); } while (i);
    memset(bits, 0, sizeof bits);
    bits_left = 0;
}
void fade_in(void) { uint8_t i; for (i = 1; i != 5; i++) { fade(i); wait(3); } }

void clear(void) {
    memset(cells, GLYPH + ' ', 1024);
    memset(attrs, TEXT_PALETTE, 1024);
    before_frame = 0;
    scene_w = scene_h = 0;
    strip_count = 0;
    cam_x = cam_y = 0;
    cells_changed = 1;
}
void load_tiles(uint8_t first, uint16_t n, const uint8_t *d, uint8_t sprites) {
    uint8_t part;
    while (n) {
        part = n > 32 ? 32 : (uint8_t)n;
        if (sprites) set_sprite_data(first, part, d); else set_bkg_data(first, part, d);
        first += part; d += (uint16_t)part << 4; n -= part;
    }
}
uint8_t frame_in(uint8_t time, uint8_t delay, uint8_t count) {
    if (!delay || count < 2) return 0;
    return time / delay % count;
}

/* Only game code writes shadow OAM. The interrupt reads it after frame()
   marks it ready. Compute the flips once per pose, outside the copy loop. */
static uint8_t origin_x, origin_y, mirror, flags_add, mask_x, mask_y;
static void pieces(const uint8_t *f, uint8_t n) {
    uint8_t *o = (uint8_t *)shadow_OAM + oam_at;
    do {
        uint8_t row = origin_y + (*f++ ^ mask_y);
        uint8_t column = origin_x + (*f++ ^ mask_x);
        /* A sprite hidden by X=0 still uses one of ten slots on a line. */
        if (column && column < 168 && row && row < 160) {
            *o++ = row;
            *o++ = column;
            *o++ = f[0];
            *o++ = (f[1] ^ mirror) + flags_add;
        }
        f += 2;
    } while (--n);
    oam_at = (uint8_t)(o - (uint8_t *)shadow_OAM);
}

void spr(const uint8_t *f, int16_t x, int16_t y, uint8_t flags) {
    uint8_t n = f[0];
    if (!n || n > ((uint8_t)(160u - oam_at) >> 2)) return;
    if ((uint16_t)x - (uint16_t)cam_x + 40u >= 200u ||
        (uint16_t)y - (uint16_t)cam_y + 40u >= 184u) return;
    /* Use the artwork's unpadded dimensions. Both flips also undo a
       matching flip the converter already used to share an image. */
    mirror = flags & (FLIP | FLIP_Y);
    flags_add = flags & ~(FLIP | FLIP_Y);
    /* For a reflected offset d, add ~d + 1 (that is, -d) in one byte. */
    mask_x = mirror & FLIP ? 255 : 0;
    mask_y = mirror & FLIP_Y ? 255 : 0;
    origin_x = (uint8_t)x - (uint8_t)cam_x + (mask_x ? sprite_width(f) + 1 : 8);
    origin_y = (uint8_t)y - (uint8_t)cam_y + (mask_y ? sprite_height(f) + 1 : 16);
    pieces(f + 3, n);
}

static void load_sprites(uint8_t first, uint8_t n, const uint8_t *d) {      /* images of 8 x 16, 64 in each video bank */
    uint8_t near = first > 63 ? 0 : n > 64 - first ? 64 - first : n;
    load_tiles(first << 1, near << 1, d, 1);
    VBK_REG = 1; load_tiles((uint8_t)(first + near - 64) << 1, (uint8_t)(n - near) << 1, d + ((uint16_t)near << 5), 1);
    VBK_REG = 0;
}
void sprite_set(const set_t *s) {
    uint8_t bank = CURRENT_BANK;
    set_t set = *s;
    s = &set;
    if (s->first + s->count > 128 || s->palette + s->palettes > 8) return;
    SWITCH_ROM(s->bank);
    load_sprites(s->first, s->count, s->tiles);
    memcpy(&colors[32 + (s->palette << 2)], s->colors, s->palettes << 3);
    SWITCH_ROM(bank);
    colors_changed = 1;
}
void load_background(const uint8_t *d, uint16_t n) {
    uint8_t near = n > 160 ? 160 : (uint8_t)n;
    VBK_REG = 0; load_tiles(0, near, d, 0);
    VBK_REG = 1; load_tiles(0, n - near, d + ((uint16_t)near << 4), 0);
    VBK_REG = 0;
}

void main(void) {
    DISPLAY_OFF;
    cpu_fast();
    memset(colors, 0, 128);
    clear();
    fade(0);
    SPRITES_8x16;
    LCDC_REG &= ~0x10;
    DISABLE_OAM_DMA;
    SWITCH_ROM(BANK(art_shared));
    load_tiles((uint8_t)(GLYPH + 32), 96, art_font, 0);
    load_sprites(0, art_sprite_count, art_sprites);
    memcpy(&colors[28], art_text_colors, 8);
    memcpy(&colors[32], art_sprite_colors, 64);
    clear_window();
    band_init();
    CRITICAL { add_VBL(blank); add_LCD(next_strip); }
    LYC_REG = 255;
    STAT_REG = STATF_LYC;
    set_interrupts(VBL_IFLAG | LCD_IFLAG);
    cells_changed = 1;
    SHOW_BKG; SHOW_SPRITES;
    DISPLAY_ON;
    game();
}
