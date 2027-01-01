#include "game_atlas.h"

uint8_t travel_locked;

void HR(enter)(void) BANKED {
    int16_t x, y;
    int16_t *visited = hr_travel_find_destination(stage, &x, &y);
    if (visited) *visited = 1;
    travel_locked = 0;
}

uint8_t hr_travel(uint8_t room) BANKED {
    int16_t x, y;
    int16_t *visited = hr_travel_find_destination(room, &x, &y);
    travel_locked = !visited || !*visited;
    if (travel_locked) return 0;
    hr_go(room, x, y);
    return 1;
}
