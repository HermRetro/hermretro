#include "countdown.h"

uint8_t countdown_tick(uint16_t *left, uint16_t reload) {
    if (!*left || --*left) return 0;
    *left = reload;
    return 1;
}
