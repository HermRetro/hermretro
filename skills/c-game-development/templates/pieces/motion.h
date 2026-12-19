#ifndef MOTION_H
#define MOTION_H

#include <stdint.h>

/* One axis at a time, in your velocity units. A zero target applies drag (0 keeps momentum).
   For body_t use sixteenths of a pixel, e.g. vx = motion_steer(vx, direction * 32, 3, 2). */
int16_t motion_steer(int16_t speed, int16_t target, uint8_t accel, uint8_t drag);

/* Pull toward the signed terminal speed. Positive is down, negative is up. */
int16_t motion_gravity(int16_t speed, uint8_t pull, int16_t terminal);

#endif
