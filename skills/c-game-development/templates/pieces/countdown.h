#ifndef COUNTDOWN_H
#define COUNTDOWN_H

#include <stdint.h>

/* Assign a uint16_t to arm a timer. Zero is idle. One tick per update, 1 only at expiry.
   Pass zero reload for a one-shot cooldown or a period for repeating events. */
uint8_t countdown_tick(uint16_t *left, uint16_t reload);

#endif
