#include "states.h"

void states_restart(states_t *states, uint8_t first) {
    states->previous = states->current = first;
    states->paused = 0;
}

uint8_t states_enter(states_t *states, uint8_t next) {
    if (states->paused || next == states->current) return 0;
    states->previous = states->current;
    states->current = next;
    return 1;
}

uint8_t states_toggle_pause(states_t *states) {
    states->paused = !states->paused;
    return states->paused;
}
