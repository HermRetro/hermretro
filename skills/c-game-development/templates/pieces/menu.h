#ifndef MENU_H
#define MENU_H

#include <stdint.h>

/* Zero per cursor. Pass direction -1, 0 or +1 each frame. The first move
   is immediate, then one after delay ticks and every repeat ticks after that.
   Repeat 0 disables held repeats. Returns 1 on a change. Confirm the current
   index on your own action press only when count is nonzero. */
typedef struct {
    uint8_t index, wait;
    int8_t held;
} menu_t;

uint8_t menu_tick(menu_t *menu, uint8_t count, int8_t direction, uint8_t wrap,
                  uint8_t delay, uint8_t repeat);

#endif
