#ifndef SCORE_H
#define SCORE_H

#include <stdint.h>

/* total = score_add(total, points, multiplier). Saturates at 65535. Use 1 for flat points. */
uint16_t score_add(uint16_t total, uint16_t points, uint8_t multiplier);

#endif
