#ifndef OVERLAP_H
#define OVERLAP_H

#include <stdint.h>

/* Top left and size, in the same units. Empty boxes and touching edges do not hit. */
typedef struct {
    int16_t x, y;
    uint8_t w, h;
} overlap_box_t;

uint8_t overlap_test(const overlap_box_t *a, const overlap_box_t *b);

#endif
