#ifndef PARTICLES_H
#define PARTICLES_H

#include <stdint.h>

/* Screen-local pixels or subpixels. Supply velocity and lifetime at emission.
   Update once per tick. Draw on 1, including the last step. Vertical acceleration
   saturates the velocity. Choose a starting point and lifetime that fit int16_t. */
typedef struct {
    int16_t x, y;
    int8_t vx, vy;
    uint8_t life;
} particle_t;

uint8_t particle_step(particle_t *p, int8_t gravity);

#endif
