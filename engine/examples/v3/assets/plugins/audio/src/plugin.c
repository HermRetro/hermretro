#include "driver.h"

#ifdef HR_SCORE
/* Fixed capacity and one producer. Handle game events outside the interrupt,
   including when several beats elapsed while a scene held the game lock. */
typedef struct {
    uint16_t bar;
    uint8_t track, beat;
} Marker;
static volatile Marker events[8];
static volatile uint8_t read_at, write_at;
volatile uint8_t beat_overruns;
uint8_t beat_track, music_beat;
uint16_t beats, music_bar;

void hr_mark(uint8_t track, uint16_t bar, uint8_t beat) NONBANKED {
    uint8_t slot = write_at & 7;
    if ((uint8_t)(write_at - read_at) == 8) {
        if (beat_overruns != 255) ++beat_overruns;
        return;
    }
    events[slot].track = track;
    events[slot].bar = bar;
    events[slot].beat = beat;
    ++write_at;
}

#endif

static void mix(void) NONBANKED {
#ifdef HR_TRACKER
    hr_tracker_tick();
#endif
#ifdef HR_SCORE
    if (!music_id && !sound_mask) return;
    hr_clock_frame();
#else
    if (!sound_mask) return;
#endif
    band_update();
    uint8_t active = 0;
    for (uint8_t i = 0; i < 4; i++) {
        if (band_voices[i].wait) active |= 1 << i;
    }
    sound_mask = active;
}

void HR(init)(void) BANKED {
    hr_mixer_init();
    CRITICAL {
        add_VBL(mix);
    }
}

void HR(events)(void) BANKED {
#ifdef HR_ROUTINES
    hr_tracker_events();
#endif
#ifdef HR_SCORE
    uint8_t end = write_at;
    while (read_at != end) {
        uint8_t i = read_at & 7;
        beat_track = events[i].track;
        music_beat = events[i].beat;
        music_bar = events[i].bar;
        ++read_at;
        ++beats;
#ifdef HR_BEAT_ACTIONS
        hr_dispatch();
#endif
    }
#endif
}
