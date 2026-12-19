#include "jump_window.h"

uint8_t jump_take(jump_t *jump, uint8_t pressed, uint8_t grounded, uint8_t buffer, uint8_t coyote) {
    if ((pressed || jump->buffered) && (grounded || jump->grace)) {
        jump->buffered = jump->grace = 0;
        return 1;
    }
    if (pressed) jump->buffered = buffer;
    else if (jump->buffered) jump->buffered--;
    if (grounded) jump->grace = coyote;
    else if (jump->grace) jump->grace--;
    return 0;
}
