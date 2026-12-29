/* Use the actor's normal sixteenth-pixel fractions. Two bits of the
   task's existing remainder hold the extra bit on each axis. Thus a
   leftward half step changes the visible pixel before a rightward one. */
#include "game_path_rates.h"

static uint8_t path_pixels(int16_t at, int16_t goal, int16_t rate, uint8_t *sub,
                           uint8_t *bits, uint8_t mask) {
    if (!rate) return 0;
    int16_t distance = rate + (*sub << 1) + !!(*bits & mask);
    int8_t pixels = distance >> 5;
    if (rate > 0 ? at + pixels >= goal : at + pixels < goal) {
        pixels = goal - at;
        distance = 0;
    }
    *sub = (distance & 31) >> 1;
    *bits &= ~mask;
    if (distance & 1) *bits |= mask;
    return pixels < 0 ? -pixels : pixels;
}
