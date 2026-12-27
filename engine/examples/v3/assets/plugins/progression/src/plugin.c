#include "game_progress.h"

void HR(events)(void) BANKED {
    objectives();
#if HR_LEVELS
    while (level > 0 && level <= HR_LEVELS && xp >= thresholds[level - 1]) {
        ++level;
        if (points <= 32767 - HR_POINTS)
            points += HR_POINTS;
        else
            points = 32767;
        level_up();
    }
#endif
}
