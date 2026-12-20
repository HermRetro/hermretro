#include "transition.h"

void transition_begin(transition_t *t, uint8_t out_ticks, uint8_t hold, uint8_t in_ticks) {
    t->phase = TRANSITION_OUT;
    t->left = out_ticks;
    t->hold = hold;
    t->in_ticks = in_ticks;
}

uint8_t transition_tick(transition_t *t) {
    uint8_t events = 0;
    if (t->phase == TRANSITION_IDLE) return 0;
    if (t->left && --t->left) return 0;
    if (t->phase == TRANSITION_OUT) {
        events = TRANSITION_SWAP;
        t->phase = TRANSITION_HOLD;
        t->left = t->hold;
    }
    if (t->phase == TRANSITION_HOLD && !t->left) {
        t->phase = TRANSITION_IN;
        t->left = t->in_ticks;
    }
    if (!t->left) {
        t->phase = TRANSITION_IDLE;
        events |= TRANSITION_DONE;
    }
    return events;
}
