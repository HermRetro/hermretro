#include "hitstop.h"

void hitstop_request(uint8_t *left, uint8_t ticks) {
    if (ticks > *left) *left = ticks;
}

uint8_t hitstop_tick(uint8_t *left) {
    if (!*left) return 0;
    --*left;
    return 1;
}
