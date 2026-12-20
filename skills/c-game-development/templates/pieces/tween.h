#ifndef TWEEN_H
#define TWEEN_H

#include <stdint.h>

/* Progress is 0..256. Compute once, reuse across coordinates, color channels, etc.
   A zero duration goes straight to the end. */
enum { TWEEN_LINEAR, TWEEN_IN, TWEEN_OUT, TWEEN_IN_OUT };

uint16_t tween_progress(uint8_t elapsed, uint8_t duration, uint8_t curve);
int16_t tween_value(int16_t from, int16_t to, uint16_t progress);

#endif
