/* Metadata sits in the fixed bank. Pattern streams can live in any linked bank. */
typedef struct {
    uint8_t channel, bank;
    const uint8_t *stream;
} part_t;
typedef struct {
    uint16_t frames, restart, bar_length, loop_bar;
    uint8_t beats, once;
    const uint16_t *offsets;
} hr_tempo_t;
typedef struct {
    uint8_t parts, rank, id;
    const hr_tempo_t *tempo;
    part_t part[];
} sound_t;

extern volatile uint8_t music_mask, sound_mask;
extern uint8_t sound_drops, sound_cuts, last_sound;
#ifdef HR_SOUND_DIAGNOSTICS
extern uint8_t sound_dropped, sound_blocker, sound_drop_mask;
extern uint8_t sound_cut, sound_replacement, sound_cut_mask;
#endif
uint8_t sfx_play(const sound_t *effect) NONBANKED;
uint8_t sfx_stop(const sound_t *effect) NONBANKED;
uint8_t sfx_active(const sound_t *effect) NONBANKED;
uint8_t hr_ambient(const sound_t *effect) NONBANKED;
void music_layers(uint8_t mask) NONBANKED;
void music_pause(uint8_t paused) NONBANKED;

void music_stop(void) NONBANKED;

#ifdef HR_TRACKER
extern volatile uint8_t tracker_id;
void hr_tracker_play(uint8_t id) NONBANKED;
void hr_tracker_end(void) NONBANKED;
void hr_tracker_tick(void) NONBANKED;
#ifdef HR_ROUTINES
extern volatile uint8_t routine_overruns;
extern uint8_t song_routine, song_value, song_channel;
void hr_tracker_events(void) NONBANKED;
void hr_signal(void) BANKED;
#endif
#endif

#ifdef HR_SCORE
extern volatile uint8_t music_id, music_pending, beat_overruns;
extern volatile uint16_t music_frame;
extern uint8_t music_beat, beat_track;
extern uint16_t music_bar, beats;

#define SYNC_NOW 0
#define SYNC_BEAT 1
#define SYNC_BAR 2

void music_play(const sound_t *song) NONBANKED;
void hr_theme(const sound_t *song, uint8_t sync) NONBANKED;
#endif
