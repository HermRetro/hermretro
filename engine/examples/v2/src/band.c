#include "band.h"

/* A stream is a list of frames' register writes. 0-0x7F: wait that many frames and one more. 0x80 | wait << 5 | mask:
   the mask's registers NRx0-NRx4 follow, then 0-3 frames of wait. With an empty mask: 0x80 the end (or back from a
   call), 0xA0 call, 0xC0 jump, 0xE0 load a wave shape; each with an address. */
typedef struct {
    uint8_t wait;             /* frames to the next write; 0 while the voice is idle */
    const uint8_t *at, *back;
    uint8_t bank;
    uint8_t held;             /* 0 heard; bit 0 an effect has the channel, bit 1 waits for a whole note, bit 2 layered out */
    uint8_t port;             /* the low byte of the channel's NRx0 */
} voice_t;

voice_t band_voices[8];       /* effects on 0-3, music on 4-7 */
const uint8_t *band_wave;     /* the music's wave shape, for when an effect gives the channel back */
static uint8_t ranks[4];
static volatile uint8_t band_paused;

void band_update(void) NONBANKED NAKED {
__asm
.macro reg ?skip
    srl e
    jr nc, skip
    ld a, (hl+)
    ldh (c), a
skip:
    inc c
.endm
    ldh a, (__current_bank)
    push af
    ld hl, #_band_voices
    ld b, #8
1$: ld a, (hl)
    or a
    jr z, 2$
    dec (hl)
    call z, 10$
2$: ld a, l
    add #8
    ld l, a
    jr nc, 3$
    inc h
3$: dec b
    jr z, 4$
    ld a, b
    cp #4
    jr nz, 1$
    ld a, (#_band_paused)     ; skip the four music voices only
    or a
    jr z, 1$
4$:
    pop af
    ldh (__current_bank), a
    ld (_rROMB0), a
    ret

10$: push bc                  ; the writes of one voice for this frame
    push hl
    ld d, h
    ld e, l
    inc hl
    ld a, (hl+)
    ld c, a
    ld a, (hl+)
    ld b, a
    push bc                   ; the stream
    inc hl
    inc hl
    ld a, (hl+)
    ldh (__current_bank), a
    ld (_rROMB0), a
    ld a, (hl+)
    ld b, a                   ; held
    ld c, (hl)                ; port
    pop hl
11$: ld a, (hl+)
    bit 7, a
    jr z, 18$
    ld d, a
    and #0x1F
    jr z, 20$
    ld e, a
    ld a, b
    or a
    jr nz, 14$
12$: reg
    reg
    reg
    reg
    reg
    ld a, c
    sub #5
    ld c, a
13$: ld a, d
    and #0x60
    jr z, 11$
    swap a
    rrca
    jr 19$
14$: cp #2                    ; waiting for a whole note: is this one?
    jr nz, 16$
    ld a, e
    and #0x1E
    cp #0x1E
    jr nz, 16$
    push de
    call 30$
    pop de
    jr 12$
16$: srl e                    ; pass over what is not heard
    jr nc, 17$
    inc hl
17$: ld a, e
    or a
    jr nz, 16$
    jr 13$
18$: inc a
19$: ld b, h
    ld c, l
    pop hl
    push hl
    ld (hl+), a
    ld a, c
    ld (hl+), a
    ld (hl), b
    pop hl
    pop bc
    ret

20$: bit 6, d                 ; end, call, jump or wave
    jr nz, 24$
    bit 5, d
    jr nz, 23$
    pop hl                    ; the end of a call or of the voice
    push hl
    inc hl
    inc hl
    inc hl
    ld a, (hl+)
    ld e, a
    ld d, (hl)
    or d
    jr z, 21$
    xor a
    ld (hl-), a
    ld (hl), a
    ld h, d
    ld l, e
    jp 11$
21$: pop hl                   ; idle; an effect gives its channel back
    pop bc
    ld a, b
    cp #5
    ret c
    push hl
    ld de, #38
    add hl, de
    ld a, (hl)
    and #4
    or #2
    ld (hl), a
    pop hl
    ret
23$: ld a, (hl+)              ; call
    ld e, a
    ld a, (hl+)
    ld d, a
    push de
    ld d, h
    ld e, l
    ld hl, #2
    add hl, sp
    ld a, (hl+)
    ld h, (hl)
    ld l, a
    inc hl
    inc hl
    inc hl
    ld a, e
    ld (hl+), a
    ld (hl), d
    pop hl
    jp 11$
24$: bit 5, d
    ld a, (hl+)
    ld e, a
    ld a, (hl+)
    jr nz, 25$
    ld h, a                   ; jump
    ld l, e
    jp 11$
25$: ld d, a                  ; wave: the music keeps its shape for later, an effect only plays its own
    push hl
    ld hl, #5
    add hl, sp
    ld a, (hl)                ; the voice counter: above 4 for an effect
    cp #5
    jr nc, 26$
    ld hl, #_band_wave
    ld a, e
    ld (hl+), a
    ld (hl), d
    ld a, b
    or a
    jr nz, 27$
26$: call 31$
27$: pop hl
    jp 11$

30$: push hl                  ; the channel goes back to the music
    ld hl, #6
    add hl, sp
    ld a, (hl+)
    ld h, (hl)
    ld l, a
    ld de, #6
    add hl, de
    xor a
    ld (hl), a
    ld b, a
    ld hl, #_band_wave
    ld a, (hl+)
    ld e, a
    ld d, (hl)
    pop hl
    ld a, c
    cp #0x1A
    ret nz
31$: push hl
    ld h, d
    ld l, e
    xor a
    ldh (_NR30_REG), a
    .irp ofs,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
    ld a, (hl+)
    ldh (__AUD3WAVERAM+ofs), a
    .endm
    ld a, #0x80
    ldh (_NR30_REG), a
    pop hl
    ret
__endasm;
}

static void hush(uint8_t channel) {
    switch (channel) {
    case 0: NR12_REG = 0x08; NR14_REG = 0x80; break; /* volume 0 with the channel still on: no click */
    case 1: NR22_REG = 0x08; NR24_REG = 0x80; break;
    case 2: NR32_REG = 0; break;
    case 3: NR42_REG = 0x08; NR44_REG = 0x80; break;
    }
}

static void start(voice_t *voice, const part_t *part) {
    voice->at = part->stream;
    voice->back = 0;
    voice->bank = part->bank;
    voice->wait = 1;
}

void band_init(void) {
    uint8_t i;
    NR52_REG = 0x80;
    NR50_REG = 0x77;
    NR51_REG = 0xFF;
    for (i = 0; i != 8; i++) {
        band_voices[i].wait = band_voices[i].held = 0;
        band_voices[i].port = 0x10 + (i & 3) * 5;
    }
    band_paused = 0;
    for (i = 0; i != 4; i++) hush(i);
}

void music_stop(void) {
    uint8_t i;
    CRITICAL {
        for (i = 0; i != 4; i++) {
            band_voices[i + 4].wait = 0;
            if (!band_voices[i].wait) hush(i);
        }
    }
}

void music_play(const sound_t *song) {
    uint8_t i;
    const part_t *part = song->part;
    music_stop();
    CRITICAL {
        band_paused = 0;
        for (i = song->parts; i; i--, part++) {
            if (part->channel > 3) continue;
            band_voices[part->channel + 4].held &= 5;
            start(&band_voices[part->channel + 4], part);
        }
    }
}

void music_layers(uint8_t mask) {
    uint8_t i;
    voice_t *voice = &band_voices[4];
    CRITICAL {
        for (i = 0; i != 4; i++, voice++, mask >>= 1) {
            if (mask & 1) {
                if (voice->held & 4) voice->held = (voice->held & 1) | 2;
            } else {
                if (!voice->held) hush(i);
                voice->held |= 4;
            }
        }
    }
}

void music_pause(uint8_t now) {
    uint8_t i;
    CRITICAL {
        if (now && !band_paused) {
            for (i = 0; i < 4; ++i) {
                if (!band_voices[i].wait) hush(i);
                band_voices[i + 4].held |= 2;
            }
        }
        band_paused = now;
    }
}

void sfx_play(const sound_t *effect) {
    uint8_t i, c;
    const part_t *part = effect->part;
    for (i = effect->parts; i; i--, part++)
        if (part->channel > 3 || (band_voices[part->channel].wait && ranks[part->channel] > effect->rank)) return;
    part = effect->part;
    CRITICAL {
        for (i = effect->parts; i; i--, part++) {
            c = part->channel;
            ranks[c] = effect->rank;
            band_voices[c + 4].held |= 1;
            start(&band_voices[c], part);
        }
    }
}
