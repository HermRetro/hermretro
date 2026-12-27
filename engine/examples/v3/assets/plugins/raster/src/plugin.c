/* Only the prep step can see banked data. LCD and VBlank handlers use a
   complete immutable frame from WRAM, even if a game update ran late. */
typedef struct {
    uint8_t band, y, wave, until;
} Stripe;
typedef struct {
    uint8_t x, y, map, until;
} Change;
static uint8_t x[HR_BAND_COUNT], drift[HR_BAND_COUNT], wait[HR_BAND_COUNT];
#include "game_backdrop.h"

static Change frames[2][HR_STRIPE_COUNT];
static volatile uint8_t visible, ready;
static const Change *next_row;
static void split(void) NONBANKED {
    const Change *line = next_row++;
    uint8_t x_pos = line->x, y_pos = line->y, map = (LCDC_REG & ~LCDCF_BG9C00) | line->map;
    LYC_REG = line->until;
    while (STAT_REG & STATF_BUSY) {
    }
    SCX_REG = x_pos;
    SCY_REG = y_pos;
    LCDC_REG = map;
}

static void first_row(void) NONBANKED {
    visible = ready;
    const Change *line = frames[visible];
    next_row = line + 1;
    SCX_REG = line->x;
    SCY_REG = line->y;
    LCDC_REG = (LCDC_REG & ~LCDCF_BG9C00) | line->map;
    LYC_REG = line->until;
}

void HR(init)(void) BANKED {
    set_tiles(0, 32 - HR_BAND_ROWS, 32, HR_BAND_ROWS, (uint8_t *)0x9c00, backdrop);
    VBK_REG = VBK_ATTRIBUTES;
    set_tiles(0, 32 - HR_BAND_ROWS, 32, HR_BAND_ROWS, (uint8_t *)0x9c00, attrs);
    VBK_REG = VBK_TILES;
    CRITICAL {
        LYC_REG = 255;
        STAT_REG = STATF_LYC;
        add_LCD(split);
        add_VBL(first_row);
        IF_REG &= ~LCD_IFLAG;
        IE_REG |= LCD_IFLAG;
    }
}

void HR(render)(void) BANKED {
    static const int8_t wave[] = {0, 1, 2, 1, 0, -1, -2, -1};
    uint8_t sky = hr_band_mask(), buffer = visible ^ 1;
    for (uint8_t i = 0; i < HR_BAND_COUNT; i++) {
        if (++wait[i] == interval[i]) {
            wait[i] = 0;
            drift[i] += velocity[i];
        }
    }
    move_bands();
    Change *line = frames[buffer];
    const Stripe *stripe = stripes;
    for (uint8_t i = 0; i < HR_STRIPE_COUNT; i++, line++, stripe++) {
        uint8_t b = stripe->band;
        line->until = stripe->until;
        if (b < HR_BAND_COUNT && (sky & (1 << b))) {
            line->map = LCDCF_BG9C00;
            line->x = x[b];
            if (stripe->wave) line->x += (wave[((ticks >> 2) + i) & 7] * (int8_t)stripe->wave) >> 1;
            line->y = stripe->y;
        } else {
            line->map = 0;
            line->x = camera_x;
            line->y = camera_y;
        }
    }
    ready = buffer;
}
