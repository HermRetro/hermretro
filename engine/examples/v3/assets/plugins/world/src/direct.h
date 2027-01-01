/* A dense, single-room world sits in this bank in row order. Read it
   in place until the first change. Writes and restores then use the same
   mutable cache and progress journal as any compressed world. */
#include "game_direct.h"
#define HR_ROW_STRIDE (hr_progress.changed ? 16 : HR_DIRECT_WIDTH)

void hr_region(uint16_t id, uint8_t *out) BANKED {
    uint16_t x = (id % ((HR_DIRECT_WIDTH + 15) / 16)) * 16;
    uint16_t y = (id / ((HR_DIRECT_WIDTH + 15) / 16)) * 16;
    uint8_t cols = HR_DIRECT_WIDTH - x < 16 ? HR_DIRECT_WIDTH - x : 16;
    uint8_t rows = HR_DIRECT_HEIGHT - y < 16 ? HR_DIRECT_HEIGHT - y : 16;
    if (cols != 16 || rows != 16) memset(out, 0, 256);
    for (uint8_t i = 0; i < rows; ++i) {
        memcpy(out, hr_map_data + (y + i) * HR_DIRECT_WIDTH + x, cols);
        out += 16;
    }
}
