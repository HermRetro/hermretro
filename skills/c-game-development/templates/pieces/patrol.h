#ifndef PATROL_H
#define PATROL_H

#include <stdint.h>

/* One axis, inclusive bounds. Set back to start toward low. Returns 1 on reaching
   an endpoint, with no extra idle frame. A step longer than the path stops there. */
typedef struct {
    int16_t position;
    uint8_t back;
} patrol_t;

uint8_t patrol_step(patrol_t *path, int16_t low, int16_t high, uint8_t speed);

#endif
