/* Room swaps happen once, under a black frame. Keep the latest commanded
   palettes so day/night changes and flashes can resume after the reveal. */
static uint16_t inks[16 * 4];
static uint8_t sizes[2], previous;
uint8_t transition_phase, transition_light = 8;

/* The caller may point into its own ROM bank. Preserve it while copying. */
void HR(palette)(uint8_t first, uint8_t count, const uint16_t *values) NONBANKED {
    if (first >= 16 || !count || count > 8 - (first & 7)) return;
    uint8_t group = first >> 3, end = (first & 7) + count;
    if (sizes[group] < end) sizes[group] = end;
    memcpy(inks + 4 * first, values, 8 * count);
#if hrp_transition_automatic
    if (!transition_phase)
#else
    if (!hr_fade.level)
#endif
        hrp_palettes_set(first, count, values);
    else
        previous = 255;
}

#if hrp_transition_automatic
static uint8_t frame;

static void paint(uint8_t level) {
    if (level == previous) return;
    previous = level;
    if (_cpu != CGB_TYPE) {
        static const uint8_t shades[] = {0xff, 0xff, 0xfe, 0xfe, 0xf9, 0xf9, 0xf9, 0xe4, 0xe4};
        hrp_palettes_mono(shades[level]);
        return;
    }
    /* Compute 32 shades once. A multiply per color component misses
       several frames when all 16 palettes are in use. */
    uint8_t shade[32], value = 0;
    for (uint8_t n = 0; n < 32; ++n) {
        shade[n] = value >> 3;
        value += level;
    }
    for (uint8_t group = 0; group < 2; ++group) {
        if (!sizes[group]) continue;
        uint16_t colors[32];
        const uint16_t *src = inks + group * 32;
        for (uint8_t n = 0; n < sizes[group] * 4; ++n) {
            uint16_t c = *src++;
            colors[n] = RGB(shade[c & 31], shade[(c >> 5) & 31], shade[(c >> 10) & 31]);
        }
        hrp_palettes_set(group * 8, sizes[group], colors);
    }
}

void HR(begin)(void) BANKED {
    hr_locks |= HR_LOCK_TRANSITION;
    frame = 0;
    previous = 255;
    transition_phase = 1;
    transition_light = 8;
}

static void finish(void) {
    if (!transition_phase) return;
    hr_locks &= ~HR_LOCK_TRANSITION;
    transition_phase = 0;
    transition_light = 8;
    paint(8);
}

void HR(load)(void) BANKED {
#if hrp_transition_retries && defined(HR_USE_contact)
    hr_cancel_reset();
#endif
    finish();
}

void HR(input)(void) BANKED {
    if (!transition_phase) return;
    hr_consume(0xff);
    ++frame;
    if (transition_phase == 1) {
        if (frame < HR(fade)) return;
        /* Entry can open a dialogue or start a sequence. Keep its lock. */
        hr_locks &= ~HR_LOCK_TRANSITION;
#if hrp_transition_retries && defined(HR_USE_contact)
        hr_commit_reset();
#endif
        hr_transition();
        hr_locks |= HR_LOCK_TRANSITION;
        frame = 0;
#if hrp_transition_hold
        transition_phase = 2;
    } else if (transition_phase == 2) {
        if (frame < HR(hold)) return;
        frame = 0;
#endif
        transition_phase = 3;
    } else if (frame >= HR(reveal)) {
        finish();
    }
}

void HR(render)(void) BANKED {
    if (!transition_phase) return;
    if (transition_phase == 1)
        transition_light = 8 - ((uint16_t)(frame + 1) * 8 / HR(fade));
    else if (transition_phase == 2)
        transition_light = 0;
    else
        transition_light = (uint16_t)(frame + 1) * 8 / HR(reveal);
    paint(transition_light);
}
#else
#include "fades.h"
#endif
