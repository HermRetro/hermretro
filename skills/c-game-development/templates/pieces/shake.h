#ifndef SHAKE_H
#define SHAKE_H

#include <stdint.h>

/* One axis. Set left to the duration and choose a different seed per axis.
   Add the result to the base camera each frame, never to yesterday's offset.
   The local sequence leaves gameplay randomness alone. */
typedef struct {
    uint8_t left, seed;
} shake_t;

int16_t shake_offset(shake_t *shake, uint8_t strength);

#endif
