#ifndef SPAWN_H
#define SPAWN_H

#include <stdint.h>

/* Start with wait=0 for an immediate spawn or set an initial delay.
   A due spawn waits for availability. Only a successful spawn resets the interval.
   Call once per update, passing capacity, visibility or any other rule as available. */
uint8_t spawn_tick(uint16_t *wait, uint16_t interval, uint8_t available);

#endif
