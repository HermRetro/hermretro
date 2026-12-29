/* hUGEDriver's cartridge ABI. Every pointer in a song, except the fixed
   routine vector, points into its own switchable ROM bank. */
#ifndef HR_TRACKER_DATA_H
#define HR_TRACKER_DATA_H
#include <gb/gb.h>

typedef struct {
    uint8_t a, b, c;
    const uint8_t *table;
    uint8_t trigger;
} hr_tone_t;
typedef struct {
    uint8_t envelope;
    const uint8_t *table;
    uint8_t control, padding1, padding2;
} hr_noise_t;
typedef void (*hr_routine_t)(uint8_t tick, uint16_t param);
typedef struct {
    uint8_t tempo;
    const uint8_t *length;
    const uint8_t *const *orders[4];
    const hr_tone_t *pulse, *wave;
    const hr_noise_t *noise;
    const hr_routine_t *vectors;
    const uint8_t *samples;
} hr_track_t;

extern const hr_routine_t hr_cues[16];
#endif
