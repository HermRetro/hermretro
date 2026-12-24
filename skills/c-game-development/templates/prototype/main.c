#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

// Temporary 8x8 marker. Replace just the tile and palette when the mechanic works.
static const uint8_t marker[16] = {
    0x3c, 0, 0x42, 0, 0x81, 0, 0x99, 0, 0x99, 0, 0x81, 0, 0x42, 0, 0x3c, 0
};
static const palette_color_t colors[4] = {RGB_WHITE, RGB(8, 6, 18), RGB_RED, RGB_BLACK};
uint8_t x = 76;

void main(void) {
    set_sprite_palette(0, 1, colors);
    set_sprite_data(0, 1, marker);
    set_sprite_tile(0, 0);
    SHOW_SPRITES;
    DISPLAY_ON;
    for (;;) {
        vsync();
        uint8_t held = joypad();
        if ((held & J_RIGHT) && x < 152) ++x;
        if ((held & J_LEFT) && x) --x;
        move_sprite(0, x + 8, 68 + 16);
    }
}
