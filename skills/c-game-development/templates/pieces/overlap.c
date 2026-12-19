#include "overlap.h"

/* Compare distances to widths instead of adding widths to signed coordinates. */
static uint8_t crosses(int16_t a, uint8_t wa, int16_t b, uint8_t wb) {
    if (!wa || !wb) return 0;
    if (a < b) return (uint16_t)(b - (uint16_t)a) < wa;
    return (uint16_t)(a - (uint16_t)b) < wb;
}

uint8_t overlap_test(const overlap_box_t *a, const overlap_box_t *b) {
    return crosses(a->x, a->w, b->x, b->w) && crosses(a->y, a->h, b->y, b->h);
}
