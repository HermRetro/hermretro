#ifndef JUMP_WINDOW_H
#define JUMP_WINDOW_H

#include <stdint.h>

/* Zero per actor. Pass a fresh press and floor contact once per update. The two windows
   count EXTRA frames after a press or leaving a ledge. On 1, apply your own jump impulse. */
typedef struct {
    uint8_t buffered, grace;
} jump_t;

uint8_t jump_take(jump_t *jump, uint8_t pressed, uint8_t grounded, uint8_t buffer, uint8_t coyote);

#endif
