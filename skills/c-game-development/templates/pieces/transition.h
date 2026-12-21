#ifndef TRANSITION_H
#define TRANSITION_H

#include <stdint.h>

/* Draw while left is positive, then tick. Tick immediately for a zero-length exit. SWAP marks the cut to new
   content. DONE ends the transition. Test both bits, as zero durations can
   combine them. No drawing or input policy is imposed. */
enum { TRANSITION_IDLE, TRANSITION_OUT, TRANSITION_HOLD, TRANSITION_IN };
#define TRANSITION_SWAP 1
#define TRANSITION_DONE 2

typedef struct {
    uint8_t phase, left, hold, in_ticks;
} transition_t;

void transition_begin(transition_t *t, uint8_t out_ticks, uint8_t hold, uint8_t in_ticks);
uint8_t transition_tick(transition_t *t);

#endif
