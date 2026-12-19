#ifndef PICKUP_H
#define PICKUP_H

#include <stdint.h>

/* Zero means available. Call once per tick, even out of contact. A return of 1
   awards the item once. Delay 0 keeps it collected until you clear the counter.
   Other delays allow another pickup after that many ticks, even if still touching. */
uint8_t pickup_tick(uint16_t *hidden, uint8_t touching, uint8_t delay);

#endif
