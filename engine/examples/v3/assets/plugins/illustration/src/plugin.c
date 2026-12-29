#include "game_pictures.h"

uint8_t picture;
uint16_t hr_inks[288];
static uint8_t saved_map[360], saved_attributes[360];

/* Rows alternate between two groups of four palettes. During the current
   tile row only the other group's colors change. The artwork is in VRAM,
   so the handler never switches a ROM bank or reads a banked pointer. */
static void next_band(void) NONBANKED {
    uint8_t band = (LYC_REG >> 3) + 1;
    if (band == 18) band = 0;
    LYC_REG = band << 3;
    set_bkg_palette((band & 1) << 2, 4, hr_inks + ((uint16_t)band << 4));
}

void hr_picture(uint8_t id, uint16_t duration) BANKED {
    if (_cpu != CGB_TYPE || picture || id >= HR_PICTURES) return;
    uint8_t lcd = LCDC_REG, enables = IE_REG, status = STAT_REG, compare = LYC_REG;
    uint8_t left = SCX_REG, top = SCY_REG;
    picture = id + 1;
    DISPLAY_OFF;
    HIDE_WIN;
    HIDE_SPRITES;
    SCX_REG = SCY_REG = 0;
    get_bkg_tiles(0, 0, 20, 18, saved_map);
    VBK_REG = VBK_ATTRIBUTES;
    get_bkg_tiles(0, 0, 20, 18, saved_attributes);
    VBK_REG = VBK_TILES;
    load_picture(id);
    set_bkg_palette(0, 8, hr_inks);
    CRITICAL {
        LYC_REG = 8;
        STAT_REG = STATF_LYC;
        add_LCD(next_band);
        IF_REG &= ~LCD_IFLAG;
        IE_REG |= LCD_IFLAG;
    }
    DISPLAY_ON;
    uint8_t previous = joypad();
    for (;;) {
        vsync();
        uint8_t now = joypad();
        if ((now & ~previous) & (J_A | J_START | J_B)) break;
        if (duration && !--duration) break;
        previous = now;
    }
    DISPLAY_OFF;
    CRITICAL {
        IE_REG = enables;
        remove_LCD(next_band);
        LYC_REG = compare;
        STAT_REG = status;
        IF_REG &= ~LCD_IFLAG;
    }
    hr_art();
#ifdef HR_SCENERY
    hr_load_scenery();
#endif
    set_bkg_tiles(0, 0, 20, 18, saved_map);
    VBK_REG = VBK_ATTRIBUTES;
    set_bkg_tiles(0, 0, 20, 18, saved_attributes);
    VBK_REG = VBK_TILES;
    SCX_REG = left;
    SCY_REG = top;
    LCDC_REG = lcd;
    picture = 0;
    hr_flush_input();
}
