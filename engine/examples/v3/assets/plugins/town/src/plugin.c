#include "game_town.h"

static void activity(void) {
#if HR_ROUTINES
    for (uint8_t i = 0; i < HR_CAPACITY; ++i)
        if (actors[i].enabled) reposition(&actors[i]);
#endif
}

#if HR_HOUR
void hr_advance(uint8_t hours) BANKED {
    hour += hours;
    while (hour >= 24) {
        hour -= 24;
        if (day < 32767) ++day;
    }
    clock_ticks = 0;
    activity();
}
#endif

void HR(enter)(void) BANKED {
    activity();
}

void HR(load)(void) BANKED {
    activity();
}

void HR(update)(void) BANKED {
#if HR_HOUR
    if ((uint16_t)clock_ticks >= HR_HOUR - 1)
        hr_advance(1);
    else
        clock_ticks = (uint16_t)clock_ticks + 1;
#endif
}
