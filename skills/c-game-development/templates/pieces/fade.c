#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>
#include <string.h>
#include "fade.h"

uint8_t fade_level = FADE_FULL;

static palette_color_t full[64];
static palette_color_t shown[64];
static uint8_t background_count, sprite_count;
static uint8_t target = FADE_FULL;
static uint8_t timer;
static uint8_t pending;
static uint8_t dirty[2];

void fade_colors(const palette_color_t *background, uint8_t background_palettes, const palette_color_t *sprites,
                 uint8_t sprite_palettes) {
    background_count = background_palettes > 8 ? 8 : background_palettes;
    sprite_count = sprite_palettes > 8 ? 8 : sprite_palettes;
    if (background_count) memcpy(full, background, background_count * 4 * sizeof(*full));
    if (sprite_count) memcpy(full + 32, sprites, sprite_count * 4 * sizeof(*full));
    dirty[0] = dirty[1] = 0;
}

/* A colour is three 5-bit channels, red in the low bits: each is scaled alone. */
static palette_color_t dimmed(palette_color_t color, uint8_t level) {
    uint8_t red = (uint8_t)(color & 0x1F);
    uint8_t green = (uint8_t)((color >> 5) & 0x1F);
    uint8_t blue = (uint8_t)((color >> 10) & 0x1F);
    red = (uint8_t)((red * level) >> 3);
    green = (uint8_t)((green * level) >> 3);
    blue = (uint8_t)((blue * level) >> 3);
    return RGB(red, green, blue);
}

static void render(uint8_t first, uint8_t count) {
    uint8_t i;
    if (fade_level == FADE_FULL) memcpy(shown + first, full + first, count * sizeof(*full));
    else if (!fade_level) memset(shown + first, 0, count * sizeof(*full));
    else for (i = first; i < first + count; i++) shown[i] = dimmed(full[i], fade_level);
}

void fade_palette(uint8_t slot, const palette_color_t *colors) {
    uint8_t first, index = slot & 7;
    if (slot >= 16 || index >= (slot < 8 ? background_count : sprite_count)) return;
    first = slot * 4;
    if (!memcmp(full + first, colors, 4 * sizeof(*full))) return;
    memcpy(full + first, colors, 4 * sizeof(*full));
    render(first, 4);
    dirty[slot >> 3] |= (uint8_t)(1u << index);
}

static void prepare(void) {
    if (background_count) render(0, background_count * 4);
    if (sprite_count) render(32, sprite_count * 4);
    pending = 1;
}

/* Full fades use two bulk transfers. During play, only send changed palettes. */
static void upload(void) {
    if (pending) {
        if (background_count) set_bkg_palette(0, background_count, shown);
        if (sprite_count) set_sprite_palette(0, sprite_count, shown + 32);
        pending = 0;
    } else {
        uint8_t i;
        for (i = 0; dirty[0] || dirty[1]; i++) {
            if (dirty[0] & 1) set_bkg_palette(i, 1, shown + i * 4);
            if (dirty[1] & 1) set_sprite_palette(i, 1, shown + 32 + i * 4);
            dirty[0] >>= 1;
            dirty[1] >>= 1;
        }
    }
    dirty[0] = dirty[1] = 0;
}

void fade_set(uint8_t level) {
    fade_level = target = level;
    prepare();
    upload();
}

void fade_in(void) {
    target = FADE_FULL;
    timer = 0;
}

void fade_out(void) {
    target = 0;
    timer = 0;
}

uint8_t fade_update(void) {
    if (pending || dirty[0] || dirty[1]) upload();
    if (fade_level == target) return 0;
    if (++timer < FADE_FRAMES) return 1;
    timer = 0;
    if (fade_level < target) fade_level++;
    else fade_level--;
    prepare();
    return 1;
}
