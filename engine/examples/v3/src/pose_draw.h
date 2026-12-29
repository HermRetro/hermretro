/* Draw a common one-piece pose from the current bank. Multipart art still
   uses the full renderer, including its per-piece flips and clipping. */
#ifdef HR_MIXED_POSES
#include "baked/game_single.h"
#endif

#if defined(HR_SINGLE_POSES) || defined(HR_MIXED_POSES)
static inline void hr_draw_pose(uint8_t pose, int16_t x, int16_t y, uint8_t flip) {
    if (pose >= HR_POSE_COUNT) return;
    const uint8_t *piece = hr_single[pose];
#ifdef HR_MIXED_POSES
    if (piece[1] == 255) {
        hr_draw(pose, x, y, flip);
        return;
    }
#endif
    hr_sprite(x, y, piece[0], piece[1] ^ flip);
}
#else
#define hr_draw_pose hr_draw
#endif
