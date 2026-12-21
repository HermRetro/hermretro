#include "facing.h"

uint8_t facing_turn(uint8_t previous, int16_t x, int16_t y) {
    uint16_t ax = x < 0 ? 0u - (uint16_t)x : (uint16_t)x;
    uint16_t ay = y < 0 ? 0u - (uint16_t)y : (uint16_t)y;
    if (!ax && !ay) return previous;
    if (ax > ay || (ax == ay && previous < FACING_DOWN)) return x < 0 ? FACING_LEFT : FACING_RIGHT;
    return y < 0 ? FACING_UP : FACING_DOWN;
}

uint8_t facing_flip(uint8_t previous_flip, int16_t x) {
    return x ? x < 0 : previous_flip;
}
