/* Use the actor's normal sixteenth-pixel fractions. Two bits of the
   task's existing remainder hold the extra bit on each axis. Thus a
   leftward half step changes the visible pixel before a rightward one. */
#include "game_path_rates.h"

static uint8_t path_pixels(int16_t at, int16_t goal, int16_t rate, uint8_t *sub,
                           uint8_t *bits, uint8_t mask) {
    if (!rate) return 0;
    int16_t distance = rate + (*sub << 1) + !!(*bits & mask);
    int8_t whole = distance >> 5;
    uint8_t pixels = whole < 0 ? -whole : whole;
    /* Compare distances so a long move cannot overflow a signed endpoint. */
    uint16_t gap = rate > 0 ? (uint16_t)goal - (uint16_t)at : (uint16_t)at - (uint16_t)goal;
    if (rate > 0 ? pixels >= gap : pixels > gap) {
        pixels = (uint8_t)gap;
        distance = 0;
    }
    *sub = (distance & 31) >> 1;
    *bits &= ~mask;
    if (distance & 1) *bits |= mask;
    return pixels;
}
