#include "game_town.h"

static void hr_town_activity(void) {
#if HR_ROUTINES
    for (uint8_t i = 0; i < actor_count; ++i)
        if (actors[i].enabled) hr_town_reposition(&actors[i]);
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
    hr_town_activity();
}
#endif

void HR(enter)(void) BANKED {
    hr_town_activity();
}

void HR(load)(void) BANKED {
    hr_town_activity();
}

void HR(update)(void) BANKED {
#if HR_HOUR
    if ((uint16_t)clock_ticks >= HR_HOUR - 1)
        hr_advance(1);
    else
        clock_ticks = (uint16_t)clock_ticks + 1;
#endif
}
