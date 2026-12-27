/* Probe the leading edge, including the two corners and every intervening
   tile. The first step checks the starting tile even for scripted teleports. */
static uint8_t wall(hr_actor_t *a, int16_t x) {
    int16_t y = a->y, bottom = y + a->h - 1;
    for (;;) {
        if (hr_at(x, y) & MAT_SOLID) return 1;
        y = (y | 7) + 1;
        if (y > bottom) return 0;
    }
}

static uint8_t floor_at(hr_actor_t *a, int16_t y, int8_t dir) {
    int16_t x = a->x, end = x + a->w - 1;
    for (;;) {
        uint16_t m = hr_at(x, y);
        if (m & MAT_SOLID) return 1;
        if (dir > 0 && !(y & 7) && (m & MAT_LEDGE) && !(a->role == ROLE_PLAYER && (held & J_DOWN))) return 1;
        x = (x | 7) + 1;
        if (x > end) return 0;
    }
}

#ifdef HR_SLOPES
/* The foot at the horizontal midpoint chooses the ramp height. */
static void ramp(hr_actor_t *a, int8_t step) {
    int16_t mid = a->x + (a->w >> 1), base = a->y + a->h;
    uint16_t m = hr_at(mid, base - 1);
    int16_t y = base - 1;
    if (!(m & (MAT_RISE | MAT_FALL))) {
        y = base;
        m = hr_at(mid, y);
    }
    if (m & (MAT_RISE | MAT_FALL)) {
        int16_t target = (y & ~7) + ((m & MAT_RISE) ? 7 - (mid & 7) : mid & 7);
        if (base >= target || (step && base + 1 == target && (a->hits & HR_FLOOR))) {
            a->y = target - a->h;
            a->hits |= HR_FLOOR;
            a->vy = a->ys = 0;
        }
    }
}
#endif

#if defined(HR_HAS_PLATFORM) || defined(HR_HAS_CRATE)
static uint8_t contact(hr_actor_t *a, int8_t dx, int8_t dy) {
    if (a->role != ROLE_PLAYER) return 0;
    hr_actor_t *b = actors + 1;
    for (uint8_t i = 1; i < HR_CAPACITY; ++i, ++b) {
        if (!b->enabled || !b->awake) continue;
        if (b->role == ROLE_PLATFORM) {
            if (dy <= 0 || a->y + a->h != b->y || (held & J_DOWN)) continue;
            if (a->x < b->x + b->w && a->x + a->w > b->x) return 1;
        }
#if defined(HR_HAS_CRATE) && defined(HR_PLAYER)
        else if (b->role == ROLE_CRATE) {
            if (i == carrying || a->x + dx >= b->x + b->w || a->x + a->w + dx <= b->x ||
                a->y + dy >= b->y + b->h || a->y + a->h + dy <= b->y)
                continue;
            if (!(abilities & ABILITY_PUSH)) return 1;
            if (dx && wall(b, dx > 0 ? b->x + b->w : b->x - 1)) return 1;
            if (dy &&
                (hr_mode[stage] == CONTROL_PLATFORMER || floor_at(b, dy > 0 ? b->y + b->h : b->y - 1, dy)))
                return 1;
            hr_actor_t *n = actors + 1;
            for (uint8_t j = 1; j < HR_CAPACITY; ++j, ++n) {
                if (!n->enabled || n->role != ROLE_CRATE || n == b) continue;
                if (b->x + dx < n->x + n->w && b->x + b->w + dx > n->x && b->y + dy < n->y + n->h &&
                    b->y + b->h + dy > n->y)
                    return 1;
            }
            b->x += dx;
            b->y += dy;
        }
#endif
    }
    return 0;
}
#define BLOCKED(x, y) contact(a, x, y)
#else
#define BLOCKED(x, y) 0
#endif

uint8_t hr_slide(hr_actor_t *a, int16_t dx, int16_t dy) BANKED {
    uint8_t hits = 0, probe = 1;
    int8_t dir = dx < 0 ? -1 : 1;
    while (dx) {
        int16_t edge = dir < 0 ? a->x - 1 : a->x + a->w;
        if ((probe && wall(a, edge)) || BLOCKED(dir, 0)) {
            hits |= dir < 0 ? HR_LEFT : HR_RIGHT;
            break;
        }
        a->x += dir;
        probe = (edge & 7) == (dir < 0 ? 0 : 7);
        dx -= dir;
#ifdef HR_SLOPES
        if (a->vy >= 0) ramp(a, dir);
#endif
    }
    dir = dy < 0 ? -1 : 1;
    probe = 1;
    while (dy) {
        int16_t edge = dir < 0 ? a->y - 1 : a->y + a->h;
        if ((probe && floor_at(a, edge, dir)) || BLOCKED(0, dir)) {
            hits |= dir < 0 ? HR_CEILING : HR_FLOOR;
            break;
        }
        a->y += dir;
        probe = (edge & 7) == (dir < 0 ? 0 : 7);
        dy -= dir;
#ifdef HR_SLOPES
        if (dir > 0) {
            int16_t before = a->y;
            ramp(a, 0);
            if (a->y < before) {
                hits |= HR_FLOOR;
                break;
            }
        }
#endif
    }
    return hits;
}

void hr_move(hr_actor_t *a) BANKED {
    int16_t vx = a->vx + a->xs, vy = a->vy + a->ys;
    a->xs = vx & 15;
    a->ys = vy & 15;
    a->hits = hr_slide(a, vx >> 4, vy >> 4);
    if (a->hits & (HR_LEFT | HR_RIGHT)) a->vx = a->xs = 0;
    if (a->hits & (HR_CEILING | HR_FLOOR)) a->vy = a->ys = 0;
}
