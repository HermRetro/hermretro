/* This module and the driver stay in fixed ROM. Switch only around the
   driver call, and never run a gameplay callback inside VBlank. */
extern void hUGE_init(const hr_track_t *song);
extern void hUGE_dosound(void);
extern volatile uint8_t hUGE_current_wave, hUGE_mute_mask;
extern volatile uint8_t band_paused;
void hr_quiet(uint8_t channel) NONBANKED;

volatile uint8_t tracker_id;
static uint16_t fraction;

#ifdef HR_ROUTINES
static volatile uint16_t signals[8];
static volatile uint8_t produced, consumed;
volatile uint8_t routine_overruns;
uint8_t song_routine, song_value, song_channel;

static void signal_row(uint8_t tick, uint16_t param) NONBANKED {
    if (tick) return;
    if ((uint8_t)(produced - consumed) == 8) {
        if (routine_overruns != 255) ++routine_overruns;
        return;
    }
    signals[produced & 7] = param;
    ++produced;
}

void hr_tracker_events(void) NONBANKED {
    uint8_t pending = produced - consumed;
    while (pending-- && consumed != produced) {
        uint16_t data = signals[consumed & 7];
        ++consumed;
        song_routine = data & 15;
        song_value = (uint8_t)data >> 4;
        song_channel = data >> 8;
        hr_signal();
    }
}
#else
static void signal_row(uint8_t tick, uint16_t param) NONBANKED {
    (void)tick;
    (void)param;
}
#endif

const hr_routine_t hr_cues[16] = {
    signal_row, signal_row, signal_row, signal_row,
    signal_row, signal_row, signal_row, signal_row,
    signal_row, signal_row, signal_row, signal_row,
    signal_row, signal_row, signal_row, signal_row
};

/* Called with the mixer locked. Preserve any foreground effects. */
void hr_tracker_end(void) NONBANKED {
    if (!tracker_id) return;
    tracker_id = 0;
#ifdef HR_ROUTINES
    consumed = produced;
#endif
    NR50_REG = 0x77;
    for (uint8_t i = 0; i < 4; ++i) {
        uint8_t bit = 1u << i;
        if (sound_mask & bit) continue;
        hr_quiet(i);
        NR51_REG |= bit | (bit << 4);
    }
}

void hr_tracker_play(uint8_t id) NONBANKED {
    if (!id || id > HR_TRACKER) return;
    music_stop();
    const hr_track_ref_t *ref = playlist + (id - 1);
    CRITICAL {
        uint8_t bank = CURRENT_BANK;
        SWITCH_ROM(ref->bank);
        hUGE_init(ref->song);
        SWITCH_ROM(bank);
        fraction = 0;
        band_paused = 0;
        tracker_id = id;
    }
}

void hr_tracker_tick(void) NONBANKED {
    if (!tracker_id || band_paused) return;
    uint8_t bank = CURRENT_BANK;
    SWITCH_ROM(playlist[tracker_id - 1].bank);
    hUGE_mute_mask = (~music_mask | sound_mask) & 15;
    if (hUGE_mute_mask & 4) hUGE_current_wave = 100;
    hUGE_dosound();
    /* 64 calls/s at 4194304 clocks/s and 70224 clocks/frame. Keep the
       fractional 293/4096 of a tick so long loops stay in time. */
    fraction += 293;
    if (fraction >= 4096) {
        fraction -= 4096;
        hUGE_dosound();
    }
    SWITCH_ROM(bank);
}
