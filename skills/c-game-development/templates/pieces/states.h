#ifndef STATES_H
#define STATES_H

#include <stdint.h>

/* Use your own state IDs. Pause freezes state transitions until resumed.
   Skip gameplay ticks while paused. Restart clears pause and resets the ID.
   The game chooses which data to reset or restore on restart. */
typedef struct {
    uint8_t current, previous, paused;
} states_t;

void states_restart(states_t *states, uint8_t first);
uint8_t states_enter(states_t *states, uint8_t next); /* 1 on a transition */
uint8_t states_toggle_pause(states_t *states); /* pass a fresh press by calling once */

#endif
