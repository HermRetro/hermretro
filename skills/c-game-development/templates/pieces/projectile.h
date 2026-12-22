#ifndef PROJECTILE_H
#define PROJECTILE_H

#include <stdint.h>

/* Choose pixels or subpixels. Change velocity between ticks for other trajectories.
   Set life to the number of moves. A successful final move still gets a hit test.
   Zero life or leaving the signed coordinate range retires the shot. */
typedef struct {
    int16_t x, y;
    int8_t vx, vy;
    uint8_t life;
} projectile_t;

uint8_t projectile_step(projectile_t *shot);

#endif
