#include <string.h>
#include "core.h"
#include "baked/game_input.h"
#if HR_JOYPADS > 1
#include "joypads.h"
#endif

/* Keep the shadow list private until a whole frame is ready. Capture edges
   even when decompression or a tile upload spans more than one VBlank. */
uint8_t held, pressed, released, hr_locks;
uint8_t hr_game_taps[8];
uint8_t (*hr_palette_commit)(void);
uint16_t ticks, updates, late;
uint8_t hr_stepping, hr_vblanks = 1;
static uint8_t queued_down, queued_up;
uint8_t stopped, paused, slow, overflow, dropped, peak;
int16_t camera_x, camera_y;
/* Stable origin of the last submitted sprite list, even during the next update. */
volatile int16_t hr_display_x, hr_display_y;
uint8_t sprite_height, hr_window_top = 144;
uint8_t hr_window_left, hr_window_bottom = 144;
static volatile uint8_t buttons, down, up, consumed, pending, elapsed;
static uint8_t used, last;
uint16_t hr_random_state;
static void present(void) {
#if HR_JOYPADS > 1
    uint8_t next = read_pads();
#else
    uint8_t next = joypad();
#endif
    consumed &= next;
    next &= ~consumed;
    down |= next & ~buttons;
    up |= buttons & ~next;
    buttons = next;
    if (elapsed != 255) ++elapsed;
    if (pending) {
        if (hr_palette_commit && !hr_palette_commit()) return;
        refresh_OAM();
        SCX_REG = (uint8_t)camera_x;
        SCY_REG = (uint8_t)camera_y;
        hr_display_x = camera_x;
        hr_display_y = camera_y;
        pending = 0;
    }
}

void hr_seed(uint16_t seed) {
    hr_random_state = seed ? seed : 1;
}

uint8_t hr_random(uint8_t limit) {
    hr_random_state ^= hr_random_state << 7;
    hr_random_state ^= hr_random_state >> 9;
    hr_random_state ^= hr_random_state << 8;
    return ((uint16_t)(hr_random_state >> 8) * limit) >> 8;
}

void hr_begin(uint16_t seed, uint8_t height) {
    DISPLAY_OFF;
    if (HR_CGB) cpu_fast();
    DISABLE_OAM_DMA;
    sprite_height = height == 16 ? 16 : 8;
    if (sprite_height == 16) {
        SPRITES_8x16;
    } else {
        SPRITES_8x8;
    }
    /* Signed background tiles 0..127 leave sprite tiles 0..127 independent. */
    LCDC_REG &= ~LCDCF_BG8000;
    BGP_REG = OBP0_REG = OBP1_REG = 0xe4;
    memset(shadow_OAM, 0, 40 * sizeof(OAM_item_t));
    if (HR_CGB) {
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
    /* The LCD interrupt can select the second map at any time. The world
       always lives in the first, regardless of what the screen shows. */
    uint8_t *address = (uint8_t *)0x9800 + ((uint16_t)(y & 31) << 5) + (x & 31);
    if (HR_CGB) {
        VBK_REG = VBK_ATTRIBUTES;
        set_vram_byte(address, palette);
        VBK_REG = VBK_TILES;
    }
    set_vram_byte(address, tile);
}

void hr_palette(uint8_t first, uint8_t count, const uint16_t *values) {
    if (!HR_CGB || !count || first >= 16 || count > 8 - (first & 7)) return;
    if (first < 8)
        set_bkg_palette(first, count, values);
    else
        set_sprite_palette(first - 8, count, values);
}

uint8_t hr_claim_sprites(uint8_t count) {
    if (count > 40 - used) return 255;
    uint8_t first = used;
    used += count;
    return first;
}

OAM_item_t *hr_reserve_sprites(uint8_t count) {
    uint8_t slot = hr_claim_sprites(count);
    return slot == 255 ? NULL : &shadow_OAM[slot];
}

uint8_t hr_sprite(int16_t x, int16_t y, uint8_t tile, uint8_t flags) {
    OAM_item_t *piece;
    if (x <= -8 || y <= -(int16_t)sprite_height || x >= 160 || y >= 144) return 1;
    /* The window can have background color zero, which never occludes
       sprites on the CGB. After clipping to the screen, the far edges
       fit in a byte (1..159 vertically and 1..167 horizontally). The
       near edge y can still be negative. */
    if (hr_window_top < 144 && (uint8_t)(y + sprite_height) > hr_window_top &&
        y < hr_window_bottom && (uint8_t)(x + 8) > hr_window_left) return 1;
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

/* A tap can start and finish between simulation ticks. Carry both edges
   across hit stop or slow motion. Never replay a modal dialog's input. */
uint8_t hr_step_allowed(void) {
    uint8_t once = hr_stepping;
    hr_stepping = 0;
    if (hr_locks || (paused && !once)) {
        queued_down = queued_up = 0;
        return 0;
    }
    if (!once && (stopped || (slow >= 2 && ticks % slow))) {
        if (stopped) --stopped;
        queued_down |= pressed;
        queued_up |= released;
        return 0;
    }
    pressed |= queued_down;
    released |= queued_up;
    queued_down = queued_up = 0;
    /* Count edges only when delivered, after modal and slow-motion handling.
       A fast update can start before a video sampler saw the previous one. */
    if (pressed) {
        uint8_t keys = pressed;
        uint8_t *count = hr_game_taps;
        do {
            if (keys & 1u) ++*count;
            ++count;
            keys >>= 1;
        } while (keys);
    }
    return 1;
}

/* A modal button belongs to its handler until the physical release.
   Keep a fresh tap if the original button went up during this frame. */
void hr_consume(uint8_t mask) {
    uint8_t taken = held & mask;
    CRITICAL {
        uint8_t still_down = taken & ~up;
        consumed |= still_down;
        buttons &= ~still_down;
        up &= ~taken;
    }
    held &= ~mask;
    pressed &= ~mask;
    released &= ~mask;
    queued_down &= ~mask;
    queued_up &= ~mask;
}

void hr_flush_input(void) {
    queued_down = queued_up = 0;
    CRITICAL {
        held = buttons;
        pressed = released = down = up = elapsed = 0;
#if HR_JOYPADS > 1
        publish_pads(1);
#endif
    }
}

/* Suppress the entire submitted OAM list at the frame boundary. Include any
   slots beyond the last visible frame so none can reappear on the next DMA. */
void hr_blank_sprites(void) {
    if (used > last) last = used;
    used = 0;
}

void hr_frame(void) {
    uint8_t i;
    if (uploads || uploaded) hr_upload();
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
#if HR_JOYPADS > 1
        publish_pads(0);
#endif
        hr_vblanks = elapsed;
        if (hr_vblanks > 1) late += hr_vblanks - 1;
        elapsed = down = up = 0;
    }
    ++ticks;
}
