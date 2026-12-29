/* Only imported multi-frame tracks use a shared scene clock. */
#ifdef HR_SYNC_CLIPS
#define HR_LOCAL_CLOCK 256u
#include "game_clip_masks.h"

static uint8_t synced_frame(hr_actor_t *a, uint8_t mask, uint8_t synced_only) {
#ifdef HR_PLAYBACK
    if (a->play & HR_CLIP_DRAWN) return 1;
    if (a->play & HR_CLIP_PAUSED) return !a->frame;
    /* GBDK 4.6 can drop the period load when both branches read the field. */
    const volatile uint8_t period = a->period;
    if (a->play & HR_CLIP_MASK) mask = period;
    else if (period) return !synced_only;
#else
    (void)synced_only;
#endif
    if (mask == 255 || (hr_clip_tick & mask)) return !a->frame;
    /* Studio selects the first pose before advancing on a matching
       update. A new direction can therefore start on its second pose. */
    if (!a->frame) a->frame = 1;
    a->clock = 0;
    return 1;
}
#endif

static inline uint8_t frame_due(hr_actor_t *a, uint8_t synced_only) {
#ifdef HR_SYNC_CLIPS
    uint16_t mask = HR_FRAME_MASK(a->clip);
    if (mask != HR_LOCAL_CLOCK) return synced_frame(a, (uint8_t)mask, synced_only);
    if (synced_only) return 0;
#else
    (void)synced_only;
#endif
#ifndef HR_PLAYBACK
    /* Skip the switch to the clip data bank until the next frame is due.
       Explicit playback handles pause and seek before the countdown. */
    if (a->clock > 1) {
        --a->clock;
        return 0;
    }
#endif
    return 1;
}

/* Room setup draws active actors before the clock advances. Dialogue
   ticks only the imported animations. Normal simulation advances both. */
#define CLIPS_LIVE 0
#define CLIPS_ENTER 1
#define CLIPS_DIALOGUE 2

static inline void play_clips(uint8_t mode) {
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || !a->clip) continue;
#ifdef HR_SYNC_CLIPS
        if (mode == CLIPS_ENTER ? !in_range(a) : !a->awake) continue;
#else
        if (!a->awake) continue;
#endif
        if (frame_due(a, mode != CLIPS_LIVE)) hr_animate(a);
#ifdef HR_DIRECTED
        if (HR_DIRECTED(a)) a->flip &= ~S_FLIPX;
#endif
    }
}

#ifdef HR_SYNC_CLIPS
void hr_prime_clips(void) BANKED {
    play_clips(CLIPS_ENTER);
}
#endif
#ifdef HR_UI_CLIPS
void hr_ui_clips(void) BANKED {
    play_clips(CLIPS_DIALOGUE);
}
#endif
