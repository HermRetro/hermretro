#include "driver.h"

/* Effect channels take precedence over score layers. All pointers passed by
   the caller refer to fixed metadata, never a switched data bank. */
static uint8_t ranks[4];
volatile uint8_t music_mask, sound_mask, band_paused;
uint8_t sound_cuts, sound_drops, last_sound;

void hr_quiet(uint8_t channel) NONBANKED {
    switch (channel) {
    case 0:
        NR12_REG = 0x08;
        NR14_REG = 0x80;
        break;
    case 1:
        NR22_REG = 0x08;
        NR24_REG = 0x80;
        break;
    case 2:
        NR32_REG = 0;
        break;
    case 3:
        NR42_REG = 0x08;
        NR44_REG = 0x80;
        break;
    }
}

void hr_start(voice_t *voice, const part_t *part) NONBANKED {
    voice->at = part->stream;
    voice->back = 0;
    voice->bank = part->bank;
    voice->wait = 1;
}

void hr_mixer_init(void) NONBANKED {
    NR52_REG = 0x80;
    NR50_REG = 0x77;
    NR51_REG = 0xFF;
    for (uint8_t i = 0; i < 8; i++)
        band_voices[i].port = 0x10 + (i & 3) * 5;
    for (uint8_t i = 0; i < 4; i++)
        hr_quiet(i);
    music_layers(15);
}

void music_layers(uint8_t mask) NONBANKED {
    mask &= HR_MUSIC_CHANNELS;
    if (music_mask == mask) return;
    CRITICAL {
        music_mask = mask;
        voice_t *voice = band_voices + 4;
        for (uint8_t i = 0; i < 4; i++, voice++, mask >>= 1) {
            if (mask & 1) {
                if (voice->held & 4) voice->held = (voice->held & 1) | 2;
            } else {
                if (!voice->held) hr_quiet(i);
                voice->held |= 4;
            }
        }
    }
}

void music_pause(uint8_t now) NONBANKED {
    CRITICAL {
        if (now && !band_paused) {
            for (uint8_t i = 0; i < 4; i++) {
                if (!band_voices[i].wait) hr_quiet(i);
                band_voices[i + 4].held |= 2;
            }
        }
        band_paused = now;
    }
}

uint8_t sfx_play(const sound_t *effect) NONBANKED {
    if (!effect || effect->tempo || !effect->parts) return 0;
    const part_t *part = effect->part;
    uint8_t ready = 1;
    CRITICAL {
        for (uint8_t i = 0; i < effect->parts; i++) {
            uint8_t c = part[i].channel;
            if (c > 3 || (band_voices[c].wait && ranks[c] > effect->rank)) {
                if (sound_drops != 255) ++sound_drops;
                ready = 0;
                break;
            }
        }
        for (uint8_t i = 0; ready && i < effect->parts; i++) {
            uint8_t c = part[i].channel;
            if (band_voices[c].wait && sound_cuts != 255) ++sound_cuts;
            ranks[c] = effect->rank;
            sound_mask |= 1 << c;
            band_voices[c + 4].held |= 1;
            hr_start(band_voices + c, part + i);
        }
        if (ready) last_sound = effect->id;
    }
    return ready;
}

uint8_t hr_ambient(const sound_t *effect) NONBANKED {
    if (!effect || !effect->parts || sound_mask & (1 << effect->part[0].channel)) return 0;
    return sfx_play(effect);
}
