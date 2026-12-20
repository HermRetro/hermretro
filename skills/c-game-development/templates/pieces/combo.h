#ifndef COMBO_H
#define COMBO_H

#include <stdint.h>

/* Zero per streak. Tick before awards. Each hit returns its multiplier, starting
   at 1 and refreshing the window. A window of 1 chains only within this update. */
typedef struct {
    uint8_t multiplier, left;
} combo_t;

void combo_tick(combo_t *combo);
uint8_t combo_hit(combo_t *combo, uint8_t window, uint8_t maximum);

#endif
