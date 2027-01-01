typedef struct {
    uint8_t x, y, w, h;
} Box;
#ifdef HR_CUSTOM_HITS
#include "game_bounds.h"
#endif

uint8_t hr_intersects(hr_actor_t *a, int16_t x, int16_t y, uint16_t w, uint16_t h) BANKED {
    Box body = {0, 0, a->w, a->h};
    const Box *shape = &body;
    uint8_t count = 1;
#ifdef HR_CUSTOM_HITS
    count = shapes(a, &shape);
#endif
    x -= a->x;
    y -= a->y;
    for (; count; --count, ++shape) {
        if (x < shape->x + shape->w && x > shape->x - (int16_t)w && y < shape->y + shape->h &&
            y > shape->y - (int16_t)h)
            return 1;
    }
    return 0;
}

#ifdef HR_REACH
/* A reach check is about the current pose, unlike a swept collision. Extend
   each authored hitbox in the selected direction without moving the actor. */
uint8_t hr_near(hr_actor_t *other, uint8_t reach, uint8_t direction) BANKED {
    int16_t cx = other->x + (other->w >> 1) - hero.x - (hero.w >> 1);
    int16_t cy = other->y + (other->h >> 1) - hero.y - (hero.h >> 1);
    if ((direction == J_RIGHT && cx < 0) || (direction == J_LEFT && cx > 0) ||
        (direction == J_DOWN && cy < 0) || (direction == J_UP && cy > 0)) return 0;
    Box body = {0, 0, hero.w, hero.h};
    const Box *shape = &body;
    uint8_t count = 1;
#ifdef HR_CUSTOM_HITS
    count = shapes(&hero, &shape);
#endif
    uint8_t left = !direction || direction == J_LEFT ? reach : 0;
    uint8_t right = !direction || direction == J_RIGHT ? reach : 0;
    uint8_t up = !direction || direction == J_UP ? reach : 0;
    uint8_t down = !direction || direction == J_DOWN ? reach : 0;
    for (; count; --count, ++shape) {
        if (hr_intersects(other, hero.x + shape->x - left, hero.y + shape->y - up,
                          shape->w + left + right, shape->h + up + down)) return 1;
    }
    return 0;
}
#endif

/* Work in the target's frame of reference. Most pairs separate on one axis.
   Only a crossing needs the extra steps. A teleport isn't a 32K-pixel dash. */
static uint8_t crossing(int16_t x, int16_t y, int16_t end_x, int16_t end_y, const Box *a, const Box *b) {
    int16_t left = b->x - a->x - a->w, top = b->y - a->y - a->h;
    int16_t right = b->x + b->w - a->x, bottom = b->y + b->h - a->y;
    if ((x <= left && end_x <= left) || (x >= right && end_x >= right) || (y <= top && end_y <= top) ||
        (y >= bottom && end_y >= bottom))
        return 0;
    if (end_x > left && end_x < right && end_y > top && end_y < bottom) return 1;
    if (x > left && x < right && y > top && y < bottom) return 0;
    uint16_t dx = end_x > x ? end_x - x : x - end_x;
    uint16_t dy = end_y > y ? end_y - y : y - end_y;
    uint16_t steps = dx > dy ? dx : dy;
    if (steps > 192) return 0;
    if (!dx || !dy) return 1;
    uint16_t rx = steps >> 1, ry = rx;
    for (uint8_t i = 1; i < steps; ++i) {
        rx += dx;
        ry += dy;
        if (rx >= steps) {
            rx -= steps;
            x += end_x > x ? 1 : -1;
        }
        if (ry >= steps) {
            ry -= steps;
            y += end_y > y ? 1 : -1;
        }
        if (x > left && x < right && y > top && y < bottom) return 1;
    }
    return 0;
}

uint8_t hr_contact(hr_actor_t *a, hr_actor_t *b) BANKED {
    if (!HR_CONTACT_BODY(a) || !HR_CONTACT_BODY(b)) return 0;
    int16_t x = a->x - b->x, y = a->y - b->y;
    int16_t old_x = a->old_x - b->old_x, old_y = a->old_y - b->old_y;
    Box body_a = {0, 0, a->w, a->h}, body_b = {0, 0, b->w, b->h};
#ifdef HR_CUSTOM_HITS
    const Box *first = &body_a, *second = &body_b;
    uint8_t na = shapes(a, &first), nb = shapes(b, &second);
    for (uint8_t i = 0; i < na; ++i)
        for (uint8_t j = 0; j < nb; ++j)
            if (crossing(old_x, old_y, x, y, first + i, second + j)) return 1;
    return 0;
#else
    return crossing(old_x, old_y, x, y, &body_a, &body_b);
#endif
}
