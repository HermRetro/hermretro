#ifndef FLASH_H
#define FLASH_H

#include <stdint.h>

/* Trigger once. Each tick returns 1 for the alternate sprite or palette, 0 for
   the original. Set period to the length of each pulse, or 0 for a steady flash. */
typedef struct {
    uint8_t left, period, phase, on;
} flash_t;

void flash_start(flash_t *flash, uint8_t ticks, uint8_t period);
uint8_t flash_tick(flash_t *flash);

#endif
