#include "spawn.h"

uint8_t spawn_tick(uint16_t *wait, uint16_t interval, uint8_t available) {
    if (*wait) --*wait;
    if (*wait || !available) return 0;
    *wait = interval;
    return 1;
}
