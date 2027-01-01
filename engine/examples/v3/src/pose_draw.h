/* Actors can share a bank with the grouped renderer. Other callers
   enter it through the public banked function. */
#ifndef HR_DRAW_GROUP
#define HR_DRAW_GROUP hr_draw
#endif

#ifdef HR_MIXED_POSES
#include "baked/game_single.h"
#endif

#if defined(HR_SINGLE_POSES) || defined(HR_MIXED_POSES)
static inline void hr_draw_pose(uint8_t pose, int16_t x, int16_t y, uint8_t flip) {
    if (pose >= HR_POSE_COUNT) return;
    const uint8_t *piece = hr_single[pose];
#ifdef HR_MIXED_POSES
    if (piece[1] == 255) {
        HR_DRAW_GROUP(pose, x, y, flip);
        return;
    }
#endif
    hr_sprite(x, y, piece[0], piece[1] ^ flip);
}
#else
#define hr_draw_pose HR_DRAW_GROUP
#endif
