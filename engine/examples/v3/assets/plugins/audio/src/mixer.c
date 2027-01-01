#include "driver.h"

/* Effect channels take precedence over score layers. All pointers passed by
   the caller refer to fixed metadata, never a switched data bank. */
/* Only a voice with nonzero wait owns its channel. The VBlank interpreter
   can release a voice without writing a second, parallel owner table. */
static const sound_t *owners[4];
volatile uint8_t music_mask, sound_mask, band_paused;
uint8_t sound_cuts, sound_drops, last_sound;
#ifdef HR_SOUND_DIAGNOSTICS
uint8_t sound_dropped, sound_blocker, sound_drop_mask;
uint8_t sound_cut, sound_replacement, sound_cut_mask;
#endif

void hr_quiet(uint8_t channel) NONBANKED {
    switch (channel) {
    case 0:
        NR10_REG = 0;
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
                if (!band_voices[i].wait) hr_quiet(i);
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

/* Release every part together. A two-channel effect losing one voice must
   not leave an orphaned pulse or a muted score on the other channel. */
static uint8_t release_effect(const sound_t *effect, uint8_t cut) NONBANKED {
    uint8_t freed = 0;
    for (uint8_t c = 0; c < 4; c++) {
        if (!band_voices[c].wait || (effect && owners[c] != effect)) continue;
        uint8_t bit = 1u << c;
        band_voices[c].wait = 0;
        sound_mask &= ~bit;
        band_voices[c + 4].held = (band_voices[c + 4].held & 4) | 2;
        hr_quiet(c);
#ifdef HR_STEREO_FX
        NR51_REG |= bit | (bit << 4);
#endif
        if (cut && sound_cuts != 255) ++sound_cuts;
        ++freed;
    }
    return freed;
}

uint8_t sfx_stop(const sound_t *effect) NONBANKED {
    uint8_t n;
    CRITICAL {
        n = release_effect(effect, 0);
    }
    return n;
}

uint8_t sfx_active(const sound_t *effect) NONBANKED {
    uint8_t mask = sound_mask;
    if (!effect) return mask;
    for (uint8_t c = 0; c < 4; c++)
        if (owners[c] != effect) mask &= ~(1u << c);
    return mask;
}

uint8_t sfx_play(const sound_t *effect) NONBANKED {
    if (!effect || effect->tempo || !effect->parts || effect->parts > 4) return 0;
    const part_t *part = effect->part;
    uint8_t ready = 1;
    CRITICAL {
        for (uint8_t i = 0; i < effect->parts; i++) {
            uint8_t c = part[i].channel;
            if (c > 3 || (band_voices[c].wait && owners[c]->rank > effect->rank)) {
                if (sound_drops != 255) ++sound_drops;
#ifdef HR_SOUND_DIAGNOSTICS
                sound_dropped = effect->id;
                sound_blocker = c > 3 ? 0 : owners[c]->id;
                sound_drop_mask = c > 3 ? 0 : 1u << c;
#endif
                ready = 0;
                break;
            }
        }
        /* Check all channels before releasing any. A rejected request is inert. */
        for (uint8_t i = 0; ready && i < effect->parts; i++) {
            uint8_t c = part[i].channel;
            if (!band_voices[c].wait) continue;
#ifdef HR_SOUND_DIAGNOSTICS
            /* The last displaced owner can lose voices outside the requested mask. */
            sound_cut = owners[c]->id;
            sound_replacement = effect->id;
            sound_cut_mask = sfx_active(owners[c]);
#endif
            release_effect(owners[c], 1);
        }
        for (uint8_t i = 0; ready && i < effect->parts; i++) {
            uint8_t c = part[i].channel;
            owners[c] = effect;
            sound_mask |= 1 << c;
            band_voices[c + 4].held |= 1;
            hr_start(band_voices + c, part + i);
        }
        if (ready) last_sound = effect->id;
    }
    return ready;
}

uint8_t hr_ambient(const sound_t *effect) NONBANKED {
    if (!effect || !effect->parts || effect->parts > 4) return 0;
    for (uint8_t i = 0; i < effect->parts; i++)
        if (effect->part[i].channel > 3 || (sound_mask & (1u << effect->part[i].channel))) return 0;
    return sfx_play(effect);
}
