#ifndef ANIMATION_H
#define ANIMATION_H

#include <stdint.h>

/* Keep clips and their frames in accessible ROM or RAM. Zero one animation_t per actor.
   Pass the desired clip each tick. Changing clips starts at frame 0 immediately.
   A one-shot holds its last image with done set after the final tick. */
typedef struct {
    uint8_t image, ticks; /* 0 ticks also lasts one update */
} animation_frame_t;

typedef struct {
    const animation_frame_t *frames;
    uint8_t count, loop;
} animation_clip_t;

typedef struct {
    const animation_clip_t *clip;
    uint8_t index, remaining, done;
} animation_t;

uint8_t animation_tick(animation_t *anim, const animation_clip_t *clip);
void animation_restart(animation_t *anim);

#endif
