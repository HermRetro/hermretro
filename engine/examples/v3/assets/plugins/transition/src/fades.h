/* Manual fades keep running across room loads. Transform the current
   palette, never the output of an earlier step. */
hr_fade_t hr_fade;

uint8_t hr_screen_fade(uint8_t color, uint8_t speed) BANKED {
    if (color > HR_FADE_BLACK || HR_FADING) return 0;
    if (color) hr_fade.color = color;
    hr_fade.target = color ? 5 : 0;
    if (speed > 6) hr_fade.level = hr_fade.target;
    else hr_fade.interval = 1u << speed;
    hr_fade.wait = 0;
    return 1;
}

void HR(input)(void) BANKED {
    if (paused || (hr_locks & HR_LOCK_REWIND) || !HR_FADING) return;
    if (hr_fade.wait) {
        --hr_fade.wait;
        return;
    }
    if (hr_fade.target) ++hr_fade.level;
    else --hr_fade.level;
    hr_fade.wait = hr_fade.interval - 1;
}

void HR(load)(void) BANKED {
    hr_fade.level = hr_fade.target = 0;
    previous = 255;
}

void HR(render)(void) BANKED {
    uint8_t level = hr_fade.level;
    uint8_t dark = hr_fade.color == HR_FADE_BLACK;
    uint8_t key = level + (dark && level ? 6 : 0);
    if (previous == key) return;
    previous = key;
    if (_cpu != CGB_TYPE) {
        static const uint8_t shades[] = {0xe4,0x90,0x40,0,0,0,0xe4,0xf9,0xfe,0xff,0xff,0xff};
        hrp_palettes_mono(shades[key]);
        return;
    }
    /* Set the low bits of each 5-bit channel for white or clear the high
       bits for black. Step five always covers every active color. */
    uint8_t bits = (1u << (dark ? 5 - level : level)) - 1;
    uint16_t mask = RGB(bits, bits, bits);
    for (uint8_t group = 0; group < 2; ++group) {
        if (!sizes[group]) continue;
        uint16_t colors[32];
        const uint16_t *src = inks + group * 32;
        for (uint8_t n = 0; n < sizes[group] * 4; ++n) {
            uint16_t color = *src++;
            colors[n] = dark ? color & mask : color | mask;
        }
        hrp_palettes_set(group * 8, sizes[group], colors);
    }
}
