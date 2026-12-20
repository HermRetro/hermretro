#include "particles.h"

uint8_t particle_step(particle_t *p, int8_t gravity) {
    int16_t next;
    if (!p->life) return 0;
    /* Advance in unsigned arithmetic so even an off-screen wrap is defined. */
    p->x = (int16_t)((uint16_t)p->x + p->vx);
    p->y = (int16_t)((uint16_t)p->y + p->vy);
    next = (int16_t)p->vy + gravity;
    if (next > INT8_MAX) next = INT8_MAX;
    if (next < INT8_MIN) next = INT8_MIN;
    p->vy = (int8_t)next;
    p->life--;
    return 1;
}
