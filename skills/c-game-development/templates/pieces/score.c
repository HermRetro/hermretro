#include "score.h"

/* Double only while there are more bits to award. No division or 32-bit product. */
uint16_t score_add(uint16_t total, uint16_t points, uint8_t multiplier) {
    while (multiplier) {
        if (multiplier & 1) {
            if (points > UINT16_MAX - total) return UINT16_MAX;
            total += points;
        }
        multiplier >>= 1;
        if (multiplier && points > UINT16_MAX / 2) return UINT16_MAX;
        points <<= 1;
    }
    return total;
}
