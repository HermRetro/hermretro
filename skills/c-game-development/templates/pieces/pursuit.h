#ifndef PURSUIT_H
#define PURSUIT_H

#include <stdint.h>

/* Signed velocity on one axis. Positive speed approaches to within gap without
   overshooting. Negative speed flees until gap is reached (0 flees indefinitely).
   Equal positions have no direction. Pick a tie-breaker in the game if needed. */
int16_t pursuit_axis(int16_t position, int16_t target, int8_t speed, uint8_t gap);

#endif
