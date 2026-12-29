/* The main loop fills these rows. The VBlank handler only reads them once
   hr_frame has released the matching OAM list. No banked reads in VBlank. */
static uint8_t hr_color_rows[16][8];
static volatile uint8_t hr_dirty_rows[2], shades, update_mono;

void HR(set)(uint8_t first, uint8_t count, const uint16_t *values) NONBANKED {
    if (!HR_CGB || !count || first >= 16 || count > 8 - (first & 7)) return;
    uint8_t group = first >> 3;
    uint8_t mask = (uint8_t)(((1u << count) - 1) << (first & 7));
    if (!(LCDC_REG & LCDCF_ON)) {
        hr_dirty_rows[group] &= ~mask;
        hr_palette(first, count, values);
    } else {
        memcpy(hr_color_rows[first], values, 8 * count);
        hr_dirty_rows[group] |= mask;
    }
}

#ifdef HR_DMG_BG
static volatile uint8_t sprite0, sprite1;

/* Transform the original three palettes before VBlank. Never fade an
   already faded value or run the remapping loop in the interrupt. */
static uint8_t remap(uint8_t row, uint8_t mapping) NONBANKED {
    uint8_t result = 0;
    for (uint8_t i = 0; i < 4; ++i) {
        result = (result >> 2) | ((mapping >> ((row & 3u) << 1)) << 6);
        row >>= 2;
    }
    return result;
}
#endif

void HR(mono)(uint8_t mapping) NONBANKED {
#ifdef HR_DMG_BG
    shades = remap(HR_DMG_BG, mapping);
    sprite0 = remap(HR_DMG_OBJ0, mapping);
    sprite1 = remap(HR_DMG_OBJ1, mapping);
#else
    shades = mapping;
#endif
    update_mono = 1;
}

/* The double-speed CGB has 9120 clocks in VBlank. Copy each dirty row
   without a loop over its bytes. All 16 rows take under 4200 clocks,
   leaving time for OAM, scroll registers and other VBlank handlers. */
// clang-format off
static void submit(void) NONBANKED NAKED {
__asm
.macro color_byte
    ld a, (hl+)
    ldh (c), a
.endm
    ld hl, #_hr_color_rows
    ld c, #0x68              ; BG index, data
    ld a, (#_hr_dirty_rows)
    call 1$
    ld hl, #(_hr_color_rows+64)
    ld c, #0x6a              ; OBJ index, data
    ld a, (#(_hr_dirty_rows+1))
1$: ld b, a
    ld d, #0x80              ; enable auto-increment
2$: ld a, b
    or a
    ret z
    srl b
    jr nc, 3$
    ld a, d
    ldh (c), a
    inc c
    color_byte
    color_byte
    color_byte
    color_byte
    color_byte
    color_byte
    color_byte
    color_byte
    dec c
    jr 4$
3$: ld a, l                  ; untouched row
    add #8
    ld l, a
    jr nc, 4$
    inc h
4$: ld a, d
    add #8
    ld d, a
    jr 2$
__endasm;
}
// clang-format on

static uint8_t commit(void) NONBANKED {
    if (update_mono) {
        BGP_REG = shades;
#ifdef HR_DMG_BG
        OBP0_REG = sprite0;
        OBP1_REG = sprite1;
#else
        OBP0_REG = OBP1_REG = shades;
#endif
        update_mono = 0;
    }
    if (!hr_dirty_rows[0] && !hr_dirty_rows[1]) return 1;
    uint8_t line = LY_REG;
    if (line < 144 || line > 146) return 0;
    submit();
    hr_dirty_rows[0] = hr_dirty_rows[1] = 0;
    return 1;
}

void HR(init)(void) BANKED {
    hr_palette_commit = commit;
}
