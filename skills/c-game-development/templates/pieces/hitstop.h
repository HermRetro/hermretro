#ifndef HITSTOP_H
#define HITSTOP_H

#include <stdint.h>

/* Zero a byte per freeze group. Overlapping hits keep the longer remaining
   freeze. Tick once per display frame. On 1 skip only the updates you want
   frozen, keeping input, vsync and presentation under game control. */
void hitstop_request(uint8_t *left, uint8_t ticks);
uint8_t hitstop_tick(uint8_t *left);

#endif
