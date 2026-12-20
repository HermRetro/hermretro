#include "pickup.h"

uint8_t pickup_tick(uint16_t *hidden, uint8_t touching, uint8_t delay) {
    if (*hidden == UINT16_MAX) return 0;
    if (*hidden) --*hidden;
    if (*hidden || !touching) return 0;
    *hidden = delay ? delay : UINT16_MAX;
    return 1;
}
