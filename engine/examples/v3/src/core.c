#include <string.h>
#include "core.h"

/* Keep the shadow list private until a whole frame is ready. Capture edges
   even when decompression or a tile upload spans more than one VBlank. */
uint8_t held, pressed, released, hr_locks;
uint16_t ticks, late;
uint8_t stopped, paused, slow, overflow, dropped, peak;
int16_t camera_x, camera_y;
uint8_t sprite_height, hr_window_top = 144;
static volatile uint8_t buttons, down, up, pending, elapsed;
static uint8_t used, last;
static uint16_t random_state;
typedef struct {
    const uint8_t *data;
    uint8_t bank, first, count, sprites;
} transfer_t;
static transfer_t queue[4];
static uint8_t queued;

static void present(void) {
    uint8_t next = joypad();
    down |= next & ~buttons;
    up |= buttons & ~next;
    buttons = next;
    if (elapsed != 255) ++elapsed;
    if (pending) {
        refresh_OAM();
        SCX_REG = (uint8_t)camera_x;
        SCY_REG = (uint8_t)camera_y;
        pending = 0;
    }
}

void hr_seed(uint16_t seed) {
    random_state = seed ? seed : 1;
}

uint8_t hr_random(uint8_t limit) {
    random_state ^= random_state << 7;
    random_state ^= random_state >> 9;
    random_state ^= random_state << 8;
    return ((uint16_t)(random_state >> 8) * limit) >> 8;
}

void hr_begin(uint16_t seed, uint8_t height) {
    DISPLAY_OFF;
    if (_cpu == CGB_TYPE) cpu_fast();
    DISABLE_OAM_DMA;
    sprite_height = height == 16 ? 16 : 8;
    if (sprite_height == 16) {
        SPRITES_8x16;
    } else {
        SPRITES_8x8;
    }
    /* Signed background tiles 0..127 leave sprite tiles 0..127 independent. */
    LCDC_REG &= ~0x10;
    BGP_REG = OBP0_REG = OBP1_REG = 0xe4;
    memset(shadow_OAM, 0, 40 * sizeof(OAM_item_t));
    if (_cpu == CGB_TYPE) {
        VBK_REG = VBK_ATTRIBUTES;
        fill_bkg_rect(0, 0, 32, 32, 0);
        VBK_REG = VBK_TILES;
    }
    fill_bkg_rect(0, 0, 32, 32, 0);
    hr_seed(seed);
    SHOW_BKG;
    SHOW_SPRITES;
    HIDE_WIN;
    CRITICAL {
        add_VBL(present);
    }
}

/* This routine, like GBDK's tile writes, waits for accessible video RAM.
   Use it for occasional cells, set_bkg_tiles for whole rows or columns. */
void hr_cell(uint8_t x, uint8_t y, uint8_t tile, uint8_t palette) {
    x &= 31;
    y &= 31;
    if (_cpu == CGB_TYPE) {
        VBK_REG = VBK_ATTRIBUTES;
        set_bkg_tile_xy(x, y, palette);
        VBK_REG = VBK_TILES;
    }
    set_bkg_tile_xy(x, y, tile);
}

void hr_palette(uint8_t first, uint8_t count, const uint16_t *values) {
    if (_cpu != CGB_TYPE || !count || first >= 16 || count > 8 - (first & 7)) return;
    if (first < 8)
        set_bkg_palette(first, count, values);
    else
        set_sprite_palette(first - 8, count, values);
}

/* Keep tile data alive until hr_frame(). Upload small batches and restore
   the caller's bank between jobs, including callers in a switchable bank. */
uint8_t hr_transfer(uint8_t first, uint8_t count, const uint8_t *tiles, uint8_t sprites) {
    transfer_t *job;
    if (!tiles || !count || (uint16_t)first + count > 256 || queued == 4) {
        overflow |= 1;
        return 0;
    }
    job = &queue[queued++];
    job->first = first;
    job->count = count;
    job->data = tiles;
    job->bank = CURRENT_BANK;
    job->sprites = sprites;
    return 1;
}

static void upload(void) {
    uint8_t i, bank = CURRENT_BANK;
    for (i = 0; i < queued; ++i) {
        transfer_t *job = &queue[i];
        SWITCH_ROM(job->bank);
        if (job->sprites)
            set_sprite_data(job->first, job->count, job->data);
        else
            set_bkg_data(job->first, job->count, job->data);
        SWITCH_ROM(bank);
    }
    queued = 0;
}

uint8_t hr_sprite(int16_t x, int16_t y, uint8_t tile, uint8_t flags) {
    OAM_item_t *piece;
    if (x <= -8 || y <= -(int16_t)sprite_height || x >= 160 || y >= 144) return 1;
    /* The window can have background color zero, which never occludes
       sprites on the CGB. Keep whole OAM pieces away from text. */
    if (hr_window_top < 144 && y + sprite_height > hr_window_top) return 1;
    if (used >= 40) {
        if (dropped != 255) ++dropped;
        overflow |= 2;
        return 0;
    }
    piece = &shadow_OAM[used++];
    piece->x = x + 8;
    piece->y = y + 16;
    piece->tile = tile;
    piece->prop = flags;
    return 1;
}

void hr_flush_input(void) {
    CRITICAL {
        held = buttons;
        pressed = released = down = up = elapsed = 0;
    }
}

void hr_frame(void) {
    uint8_t i;
    if (queued) upload();
    if (used > peak) peak = used;
    for (i = used; i < last; i++)
        shadow_OAM[i].y = 0;
    last = used;
    used = 0;
    pending = 1;
    DISPLAY_ON;
    while (pending)
        vsync();
    CRITICAL {
        held = buttons;
        pressed = down;
        released = up;
        if (elapsed > 1) late += elapsed - 1;
        elapsed = down = up = 0;
    }
    ++ticks;
}
