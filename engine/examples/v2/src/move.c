#pragma bank 255
#include "runtime.h"

/* Speeds are signed 8.8 fixed point. The unsigned fractions keep position
   continuous when reversing, even for a one-unit nudge to the left. */
static int16_t advance(int16_t velocity, uint8_t *fraction) {
    uint16_t total = *fraction + (uint8_t)velocity;
    *fraction = (uint8_t)total;
    return (velocity >> 8) + (total >> 8);
}

/* Leave space for a full step, all 256 pixels of the hitbox and rounding
   to the next tile. Ignore sentinel coordinates used for inactive actors. */
static uint8_t active(const thing_t *a) {
    return (uint16_t)a->x + 32000u <= 64000u && (uint16_t)a->y + 32000u <= 64000u;
}

/* Check each 16-pixel boundary crossed, even on a dash. Outside the map
   the sides are walls. Leave the top and bottom open for jumps and falls. */
static uint8_t column(const thing_t *a, int16_t x) {
    int16_t y = a->y & ~15;
    uint8_t rows = ((a->y & 15) + a->h1) >> 4;
    do {
        if (at(x, y) & SOLID) return 1;
        y += 16;
    } while (rows--);
    return 0;
}

static uint8_t row(const thing_t *a, int16_t y, uint8_t mask) {
    int16_t x = a->x & ~15;
    uint8_t cols = ((a->x & 15) + a->w1) >> 4;
    do {
        if (at(x, y) & mask) return 1;
        x += 16;
    } while (cols--);
    return 0;
}

uint8_t move(thing_t *a) BANKED {
    int16_t next, edge;
    a->hits = 0;
    if (!active(a)) return 0;
    if (a->vx) {
        next = a->x + advance(a->vx, &a->xs);
        if (next < a->x) {
            for (edge = (a->x & ~15) - 1; edge >= next; edge -= 16) {
                if (column(a, edge)) {
                    next = edge + 1;
                    a->hits = HIT_LEFT;
                    break;
                }
            }
        } else {
            edge = (a->x + a->w1 + 16) & ~15;
            for (; edge <= next + a->w1; edge += 16) {
                if (column(a, edge)) {
                    next = edge - a->w1 - 1;
                    a->hits = HIT_RIGHT;
                    break;
                }
            }
        }
        if (a->hits) a->vx = a->xs = 0;
        a->x = next;
    }
    if (!a->vy) {
        edge = a->y + a->h1 + 1;
        if (!(edge & 15) && row(a, edge, SOLID | LEDGE)) {
            a->ys = 0;
            a->hits |= HIT_DOWN;
        }
        return a->hits;
    }
    next = a->y + advance(a->vy, &a->ys);
    if (a->vy < 0) {
        for (edge = (a->y & ~15) - 1; edge >= next; edge -= 16) {
            if (row(a, edge, SOLID)) {
                next = edge + 1;
                a->hits |= HIT_UP;
                break;
            }
        }
    } else {
        edge = (a->y + a->h1 + 16) & ~15;
        /* Check the pixel under the feet too. A resting actor stays grounded. */
        for (; edge <= next + a->h1 + 1; edge += 16) {
            if (row(a, edge, SOLID | LEDGE)) {
                next = edge - a->h1 - 1;
                a->hits |= HIT_DOWN;
                break;
            }
        }
    }
    if (a->hits & (HIT_UP | HIT_DOWN)) a->vy = a->ys = 0;
    a->y = next;
    return a->hits;
}

uint8_t touching(const thing_t *a) BANKED {
    uint8_t kinds_here = 0;
    int16_t x, y;
    if (!active(a)) return 0;
    for (y = a->y & ~15; y <= a->y + a->h1; y += 16)
        for (x = a->x & ~15; x <= a->x + a->w1; x += 16)
            kinds_here |= at(x, y);
    return kinds_here;
}

uint8_t overlap(const thing_t *a, const thing_t *b) BANKED {
    if (!active(a) || !active(b)) return 0;
    return a->x <= b->x + b->w1 && b->x <= a->x + a->w1 &&
           a->y <= b->y + b->h1 && b->y <= a->y + a->h1;
}
