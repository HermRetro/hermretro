#include "animation.h"

void animation_restart(animation_t *anim) {
    anim->clip = 0;
    anim->index = anim->remaining = anim->done = 0;
}

uint8_t animation_tick(animation_t *anim, const animation_clip_t *clip) {
    const animation_frame_t *frame;
    if (!clip || !clip->count) {
        animation_restart(anim);
        return 0;
    }
    if (anim->clip != clip) {
        animation_restart(anim);
        anim->clip = clip;
    }
    frame = &clip->frames[anim->index];
    if (!anim->done) {
        if (!anim->remaining) anim->remaining = frame->ticks;
        if (anim->remaining <= 1) {
            anim->remaining = 0;
            if (anim->index + 1 < clip->count) anim->index++;
            else if (clip->loop) anim->index = 0;
            else anim->done = 1;
        } else anim->remaining--;
    }
    return frame->image;
}
