#ifndef IMPACT_H
#define IMPACT_H

#include <stdint.h>

/* Reflect only the blocked axis using its speed BEFORE collision. Loss is a speed,
   e.g. on BODY_HIT_DOWN set vy = impact_bounce(old_vy, 4). Zero loss is elastic. */
int16_t impact_bounce(int16_t incoming, uint8_t loss);

/* Add a signed impulse and clamp to +/- limit (positive), independently per axis. */
int16_t impact_push(int16_t speed, int16_t impulse, int16_t limit);

#endif
