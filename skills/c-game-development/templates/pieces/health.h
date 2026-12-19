#ifndef HEALTH_H
#define HEALTH_H

#include <stdint.h>

/* Per actor. Set hp at spawn, zero immune. Tick once before processing hits.
   A hit starts protection immediately. A duration of 1 covers this update only. */
typedef struct {
    uint8_t hp, immune;
} health_t;

void health_tick(health_t *life);
uint8_t health_hit(health_t *life, uint8_t damage, uint8_t protection); /* HP lost */
void health_heal(health_t *life, uint8_t amount, uint8_t maximum);

#endif
