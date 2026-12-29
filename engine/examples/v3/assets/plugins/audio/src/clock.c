#include "driver.h"

#ifdef HR_SCORE

/* This transport and the stream decoder advance in the same VBlank. A note
   cannot move relative to a marker when gameplay misses a display frame. */
typedef struct {
    const sound_t *song;
    uint16_t frame, bar, elapsed;
    uint8_t beat;
} Position;
static Position pos;
static const sound_t *pending;
static uint8_t boundary;
volatile uint8_t music_id, music_pending;
volatile uint16_t music_frame;

#ifdef HR_CUES
static Position saved;
static voice_t suspended[4];
static const uint8_t *wave;
#endif

static uint8_t holds(uint8_t channel) NONBANKED {
    uint8_t flags = (music_mask & (1 << channel)) ? 0 : 4;
    return band_voices[channel].wait ? flags | 1 : flags;
}

static void begin(const sound_t *song) NONBANKED {
#ifdef HR_TRACKER
    hr_tracker_end();
#endif
    pos.song = song;
    pos.frame = pos.bar = pos.elapsed = 0;
    pos.beat = 0;
    music_id = music_pending = 0;
    music_frame = 0;
    pending = NULL;
    band_wave = NULL;
    for (uint8_t i = 0; i < 4; ++i) {
        band_voices[i + 4].wait = 0;
        if (!band_voices[i].wait) hr_quiet(i);
    }
    if (!song) return;
    music_id = song->id;
    band_paused = 0;
    for (uint8_t i = 0; i < song->parts; i++) {
        const part_t *part = song->part + i;
        voice_t *voice = band_voices + 4 + part->channel;
        voice->held = holds(part->channel);
        hr_start(voice, part);
    }
}

void music_stop(void) NONBANKED {
    CRITICAL {
#ifdef HR_CUES
        saved.song = NULL;
#endif
        begin(NULL);
    }
}

void music_play(const sound_t *song) NONBANKED {
    if (!song || !song->tempo) return;
    CRITICAL {
#ifdef HR_CUES
        saved.song = NULL;
#endif
        begin(song);
    }
}

void hr_theme(const sound_t *song, uint8_t sync) NONBANKED {
    if (!song || !song->tempo) return;
    CRITICAL {
        if (song == pos.song) {
            pending = NULL;
            music_pending = 0;
        } else if (!sync || !pos.song) {
#ifdef HR_CUES
            saved.song = NULL;
#endif
            begin(song);
        } else {
            pending = song;
            music_pending = song->id;
            boundary = sync;
        }
    }
}

#ifdef HR_CUES
void hr_cue(const sound_t *song) NONBANKED {
    if (!song || !song->tempo || !song->tempo->once) return;
    CRITICAL {
        if (!saved.song) {
            saved = pos;
            memcpy(suspended, band_voices + 4, sizeof(suspended));
            wave = band_wave;
        }
        begin(song);
    }
}

static void restore(void) NONBANKED {
    pos = saved;
    saved.song = NULL;
    music_id = pos.song->id;
    memcpy(band_voices + 4, suspended, sizeof(suspended));
    band_wave = wave;
    for (uint8_t i = 0; i < 4; i++) {
        band_voices[i + 4].held = holds(i) | 2;
        if (!band_voices[i].wait) hr_quiet(i);
    }
}
#endif

static void repeat(void) NONBANKED {
    const hr_tempo_t *tempo = pos.song->tempo;
#ifdef HR_CUES
    if (tempo->once && saved.song) {
        restore();
        tempo = pos.song->tempo;
        if (pos.frame < tempo->frames) return;
    }
#endif
    if (!tempo->once) {
        pos.frame = tempo->restart;
        pos.bar = tempo->loop_bar;
        pos.elapsed = pos.beat = 0;
    } else {
        begin(NULL);
    }
}

void hr_clock_frame(void) NONBANKED {
    if (band_paused || !pos.song) return;
    const hr_tempo_t *tempo = pos.song->tempo;
    if (pending &&
        (pos.frame >= tempo->frames || !pos.elapsed ||
         (boundary == SYNC_BEAT && pos.beat < tempo->beats && pos.elapsed == tempo->offsets[pos.beat]))) {
#ifdef HR_CUES
        saved.song = NULL;
#endif
        begin(pending);
    } else if (pos.frame >= tempo->frames) {
        repeat();
        if (!pos.song) return;
    }
    tempo = pos.song->tempo;
    if (pos.beat < tempo->beats && pos.elapsed == tempo->offsets[pos.beat]) {
        hr_mark(music_id, pos.bar, pos.beat);
        ++pos.beat;
    }
    if (++pos.elapsed == tempo->bar_length) {
        pos.elapsed = 0;
        pos.beat = 0;
        ++pos.bar;
    }
    music_frame = pos.frame++;
}
#else
void music_stop(void) NONBANKED {
#ifdef HR_TRACKER
    CRITICAL {
        hr_tracker_end();
    }
#endif
}
#endif
