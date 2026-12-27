#ifndef HR_DRIVER_H
#define HR_DRIVER_H
typedef struct {
    uint8_t wait; /* frames to the next write; 0 while the voice is idle */
    const uint8_t *at, *back;
    uint8_t bank;
    uint8_t
        held; /* 0 heard; bit 0 an effect has the channel, bit 1 waits for a whole note, bit 2 layered out */
    uint8_t port; /* the low byte of the channel's NRx0 */
} voice_t;

extern voice_t band_voices[8];
extern const uint8_t *band_wave;
extern volatile uint8_t band_paused;
void band_update(void) NONBANKED;
void hr_mixer_init(void) NONBANKED;
void hr_quiet(uint8_t channel) NONBANKED;
void hr_start(voice_t *voice, const part_t *part) NONBANKED;
void hr_clock_frame(void) NONBANKED;
void hr_mark(uint8_t track, uint16_t bar, uint8_t beat) NONBANKED;
void hr_dispatch(void) BANKED;
#endif
