/* Compile once, next to the actor loop when the pose data fits. */
#include <gb/metasprites.h>
#include "baked/game_groups.h"

#define HR_DRAW_GROUP hr_draw_group

static void hr_draw_group(uint8_t pose, int16_t x, int16_t y, uint8_t flip) {
    if (pose >= HR_POSE_COUNT) return;
    const uint8_t *p = hr_poses[pose];
#ifdef HR_GROUP_COUNT
    uint8_t n = HR_GROUP_COUNT, w = HR_GROUP_WIDTH, h = HR_GROUP_HEIGHT;
    uint8_t right = HR_GROUP_RIGHT, bottom = HR_GROUP_BOTTOM;
#else
    uint8_t n = *p++, w = *p++, h = *p++;
    if (!n) return;
    uint8_t right = *p++, bottom = *p++;
#endif
    /* A partly visible tile still needs a slot. The first possible origin
       is (x,y), the last is (x+right-8,y+bottom-HR_PIECE_HEIGHT).
       Reserve the group only if every tile passes hr_sprite's clipping. */
    if (!flip && (uint16_t)(x + 7u) < 160u + 7 + 8 - right &&
        (uint16_t)(y + (HR_PIECE_HEIGHT - 1u)) < 144u + HR_PIECE_HEIGHT - 1 + HR_PIECE_HEIGHT - bottom &&
        (hr_window_top >= 144 || (uint8_t)(y + bottom) <= hr_window_top ||
         y >= hr_window_bottom || (uint8_t)(x + right) <= hr_window_left)) {
        uint8_t slot = hr_claim_sprites(n);
        if (slot != 255) {
            move_metasprite_ex((const metasprite_t *)p, 0, 0, slot, x + 8, y + 16);
            return;
        }
    }
    /* Skip the slow path for distant actors. A flipped edge cell can
       extend one tile beyond either side of the 80 by 64 pose canvas. */
    if (x <= -80 - 8 || x >= 160 + 8 || y <= -64 - HR_PIECE_HEIGHT || y >= 144 + HR_PIECE_HEIGHT) return;
    /* Per-piece clipping also keeps OAM priority and overflow accounting
       when there is room for only part of the group. */
    int8_t left = 0, top = 0;
    for (; n; --n, p += 4) {
        top += (int8_t)p[0];
        left += (int8_t)p[1];
        int16_t dx = (flip & S_FLIPX) ? (int16_t)w - 8 - left : left;
        int16_t dy = (flip & S_FLIPY) ? (int16_t)h - HR_PIECE_HEIGHT - top : top;
        hr_sprite(x + dx, y + dy, p[2], p[3] ^ flip);
    }
}

void hr_draw(uint8_t pose, int16_t x, int16_t y, uint8_t flip) BANKED {
    hr_draw_group(pose, x, y, flip);
}
