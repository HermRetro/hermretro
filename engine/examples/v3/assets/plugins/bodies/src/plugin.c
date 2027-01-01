/* Probe the leading edge, including the two corners and every intervening
   tile. The first step checks the starting tile even for scripted teleports. */
#ifndef HR_PLAYER
#define HR_DROP_ACTIVE 0
#endif
#if !defined(HR_TERRAIN_SOLID) && !defined(HR_TERRAIN_LEDGE) && !defined(HR_SLOPES) &&                       \
    !defined(HR_SIDE_WALLS) && !defined(HR_HAS_PLATFORM) && !defined(HR_HAS_CRATE)
#define OPEN_FLOOR
#else
static uint8_t wall(hr_actor_t *a, int16_t x) {
#ifdef HR_LIVE_DASH_MASK
    if (a == &hero && HR_DASH_IGNORES(16)) return (uint16_t)x >= world_width;
#endif
    if (!HR_WORLD_BODY(a)) return (uint16_t)x >= world_width;
#ifdef HR_SIDE_WALLS
    if (hr_edge(x, a->y, a->h, x < a->x ? FACE_WALL_RIGHT : FACE_WALL_LEFT)) return 1;
#endif
    int16_t y = a->y, bottom = y + a->h - 1;
    for (;;) {
        if (hr_at(x, y) & MAT_SOLID) return 1;
        y = (y | 7) + 1;
        if (y > bottom) return 0;
    }
}

static uint8_t floor_at(hr_actor_t *a, int16_t y, int8_t dir) {
#ifdef HR_LIVE_DASH_MASK
    if (a == &hero && HR_DASH_IGNORES(16)) return y < 0;
#endif
    if (!HR_WORLD_BODY(a)) return y < 0;
#ifdef HR_TERRAIN_CEILING
    if (dir < 0 && hr_edge(a->x, y, a->w, FACE_CEILING)) return 1;
#endif
    int16_t x = a->x, end = x + a->w - 1;
    for (;;) {
        uint16_t m = hr_at(x, y);
        if (m & MAT_SOLID) return 1;
#ifdef HR_TERRAIN_LEDGE
        if (dir > 0 && !(y & 7) && (m & MAT_LEDGE)) {
#ifdef HR_PLAYER
            if (a->role != ROLE_PLAYER || !HR_DROP_ACTIVE) return 1;
#else
            return 1;
#endif
        }
#else
        (void)dir;
#endif
        x = (x | 7) + 1;
        if (x > end) return 0;
    }
}

#endif

#ifdef HR_SLOPES
/* The foot at the horizontal midpoint chooses the ramp height. */
static void ramp(hr_actor_t *a, int8_t step) {
#ifdef HR_DISABLE_PLATFORM_SLOPES
    if (hr_mode[stage] == CONTROL_PLATFORMER) return;
#endif
    if (!HR_WORLD_BODY(a)) return;
    int16_t mid = a->x + (a->w >> 1), base = a->y + a->h;
    uint16_t m = hr_at(mid, base - 1);
    int16_t y = base - 1;
    if (!(m & (MAT_RISE | MAT_FALL))) {
        y = base;
        m = hr_at(mid, y);
    }
    if (m & (MAT_RISE | MAT_FALL)) {
        uint8_t height = (m & MAT_RISE) ? 7 - (mid & 7) : mid & 7;
#ifdef HR_SHALLOW
        uint8_t half = hr_half(mid, y);
        if (half) height = (height >> 1) + (half == FACE_HALF_LOW ? 4 : 0);
#endif
        int16_t target = (y & ~7) + height;
        if (base >= target || (step && base + 1 == target && (a->hits & HR_FLOOR))) {
            a->y = target - a->h;
            a->hits |= HR_FLOOR;
            a->vy = a->ys = 0;
        }
    }
}
#endif

#if defined(HR_HAS_CRATE) || defined(HR_HAS_SOLID_ACTORS)
static uint8_t actors_clear(hr_actor_t *a, int16_t x, int16_t y) {
    if (!HR_CONTACT_BODY(a)) return 1;
    hr_actor_t *other = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++other) {
        if (a == other || !other->enabled || !HR_CONTACT_BODY(other)) continue;
        if (other->role != ROLE_CRATE && !HR_SOLID_ACTOR(other)) continue;
#if defined(HR_PLAYER) && defined(HR_HAS_CRATE)
        if (i == carrying) continue;
#endif
        if (x < other->x + other->w && x + a->w > other->x && y < other->y + other->h && y + a->h > other->y)
            return 0;
    }
    return 1;
}
#endif

/* Test the entire proposed footprint, including the interior of large bodies. */
uint8_t hr_clear(hr_actor_t *a, int16_t x, int16_t y) BANKED {
    if (HR_WORLD_BODY(a)) {
        if (!hr_terrain_clear(x, y, a->w, a->h)) return 0;
    } else if (x < 0 || y < 0 || x > world_width - a->w || y > world_height - a->h) {
        return 0;
    }
#if defined(HR_HAS_CRATE) || defined(HR_HAS_SOLID_ACTORS)
    return actors_clear(a, x, y);
#else
    return 1;
#endif
}

#if defined(HR_HAS_CRATE) && defined(HR_PLAYER)
/* Share the contact edge and countdown across pixel and whole-cell moves. */
#if HR_HAS_PUSH_DELAY || defined(HR_MOTION_EVENTS)
uint8_t hr_begin_push(hr_actor_t *box, int8_t dx, int8_t dy) BANKED {
#ifdef HR_MOTION_EVENTS
    hr_motion_push = 1;
#endif
#if HR_HAS_PUSH_DELAY
    uint8_t id = box - actors;
    uint8_t dir = dx < 0 ? J_LEFT : dx > 0 ? J_RIGHT : dy < 0 ? J_UP : J_DOWN;
    if (hr_controls.push_target != id || hr_controls.push_dir != dir) {
        hr_controls.push_target = id;
        hr_controls.push_dir = dir;
        hr_controls.push_wait = HR_PUSH_DELAY;
    }
    if (hr_controls.push_wait) {
        if (!hr_controls.push_held) --hr_controls.push_wait;
        hr_controls.push_held = 1;
        return 0;
    }
    hr_controls.push_held = 1;
#else
#if HR_GRID_DELAY
    hr_controls.push_target = box - actors;
#else
    (void)box;
#endif
    (void)dx;
    (void)dy;
#endif
    return 1;
}
#endif

/* A push moves one pixel at a time. Only the leading edge can enter a
   new solid tile. Teleports and drops still need hr_clear's full scan. */
static uint8_t push(hr_actor_t *box, int8_t dx, int8_t dy) {
    if (!(abilities & ABILITY_PUSH)) return 0;
    /* A platformer's vertical probe is support, even with push enabled. */
    if (dy && (hr_mode[stage] == CONTROL_PLATFORMER || (hr_mode[stage] == CONTROL_CLIMB && !on_ladder)))
        return 0;
#if HR_HAS_PUSH_DELAY || defined(HR_MOTION_EVENTS)
    if (!hr_begin_push(box, dx, dy)) return 0;
#endif
    if (dx) {
        if (wall(box, dx > 0 ? box->x + box->w : box->x - 1)) return 0;
    } else {
        if (dy > 0 && box->y + box->h >= world_height) return 0;
        if (floor_at(box, dy > 0 ? box->y + box->h : box->y - 1, dy)) return 0;
    }
    int16_t x = box->x + dx, y = box->y + dy;
    if (!actors_clear(box, x, y)) return 0;
    box->x = x;
    box->y = y;
    return 1;
}
#endif

#if defined(HR_HAS_PLATFORM) && defined(HR_PLAYER)
/* AI and scripted paths both carry a rider by the platform's actual
   displacement. The rider still stops at walls and other bodies. */
void hr_carry_rider(hr_actor_t *a, int16_t x, int16_t y) BANKED {
    if ((x == a->x && y == a->y) || !HR_PLATFORM_ACTOR(a) || !HR_CONTACT_BODY(a) ||
        !hero.enabled || !HR_CONTACT_BODY(&hero) || hero.y + hero.h != y ||
        hero.x >= x + a->w || hero.x + hero.w <= x) return;
#ifdef HR_ACTOR_SURFACES
    /* Only an extra surface flag can make a non-platform carry a rider. */
    if (a->role != ROLE_PLATFORM && hr_mode[stage] != CONTROL_PLATFORMER && hr_mode[stage] != CONTROL_CLIMB) return;
#endif
    if (!HR_SOLID_ACTOR(a) && HR_DROP_ACTIVE) return;
    hr_slide(&hero, a->x - x, a->y - y);
}
#endif

#if defined(HR_HAS_PLATFORM) || defined(HR_HAS_CRATE)
#ifdef HR_STUDIO_SOLID_CONTACT
#define BLOCKED(x, y) contact(a, x, y, 0)
static uint8_t contact(hr_actor_t *a, int8_t dx, int8_t dy, uint8_t solid_only) {
#else
#define BLOCKED(x, y) contact(a, x, y)
static uint8_t contact(hr_actor_t *a, int8_t dx, int8_t dy) {
#endif
#if defined(HR_HAS_CRATE) && defined(HR_PLAYER)
    hr_actor_t *box = NULL;
#else
    (void)dx;
#endif
    if (a->role != ROLE_PLAYER || !HR_CONTACT_BODY(a)) return 0;
#ifdef HR_LIVE_DASH_MASK
    if (HR_DASH_IGNORES(4)) return 0;
#endif
    hr_actor_t *b = actors + 1;
    for (uint8_t i = 1; i < actor_count; ++i, ++b) {
        if (!b->enabled || !b->awake || !HR_CONTACT_BODY(b)) continue;
#ifdef HR_STUDIO_SOLID_CONTACT
        if (solid_only && !HR_SOLID_ACTOR(b)) continue;
#endif
        if (HR_PLATFORM_ACTOR(b)) {
#ifdef HR_HAS_SOLID_ACTORS
            /* Allow leaving an existing overlap. Only stop movement
               that would introduce a new intersection. */
            if (HR_SOLID_ACTOR(b)) {
                if (HR_OVERLAP(a, b) || a->x + dx >= b->x + b->w || a->x + a->w + dx <= b->x ||
                    a->y + dy >= b->y + b->h || a->y + a->h + dy <= b->y) continue;
#ifdef HR_STUDIO_SOLID_CONTACT
                if (hr_mode[stage] == CONTROL_TOPDOWN) {
                    hr_controls.touch_slot = i;
                    hr_controls.touch_side = dx < 0 ? HR_LEFT : dx > 0 ? HR_RIGHT : dy < 0 ? HR_CEILING : HR_FLOOR;
                    hr_controls.touch_at = dx ? b->x : b->y;
                }
#endif
            } else
#endif
            if (dy <= 0 || a->y + a->h != b->y || HR_DROP_ACTIVE ||
                a->x >= b->x + b->w || a->x + a->w <= b->x) continue;
#ifdef HR_PLAYER
            if (dy > 0) hr_controls.on_platform = i;
#endif
            return 1;
        }
#if defined(HR_HAS_CRATE) && defined(HR_PLAYER)
        else if (b->role == ROLE_CRATE) {
            if (i == carrying || a->x + dx >= b->x + b->w || a->x + a->w + dx <= b->x ||
                a->y + dy >= b->y + b->h || a->y + a->h + dy <= b->y)
                continue;
            /* A straddling player cannot push two boxes. Decide before
               moving either one, including when a platform also blocks. */
            if (box) return 1;
            box = b;
        }
#endif
    }
#if defined(HR_HAS_CRATE) && defined(HR_PLAYER)
    if (box) return !push(box, dx, dy);
#endif
    return 0;
}
#else
#define BLOCKED(x, y) 0
#endif

uint8_t hr_slide(hr_actor_t *a, int16_t dx, int16_t dy) BANKED {
#ifdef OPEN_FLOOR
    /* No obstacle can interrupt the sweep. The bottom stays open for falls. */
    uint8_t hits = 0;
    if (dx < 0 && dx < -a->x) {
        dx = a->x > 0 ? -a->x : 0;
        hits |= HR_LEFT;
    } else if (dx > 0 && dx > world_width - a->w - a->x) {
        dx = a->x < world_width - a->w ? world_width - a->w - a->x : 0;
        hits |= HR_RIGHT;
    }
    if (dy < 0 && dy < -a->y) {
        dy = a->y > 0 ? -a->y : 0;
        hits |= HR_CEILING;
    }
    a->x += dx;
    a->y += dy;
    return hits;
#else
    /* On ordinary floors each sweep exposes a rectangle. One banked
       query can accept the whole move. A blocked sweep still resolves
       the exact last free pixel, including the open bottom of the room. */
#if !defined(HR_TERRAIN_LEDGE) && !defined(HR_SLOPES) && !defined(HR_HAS_PLATFORM) && !defined(HR_HAS_CRATE) && \
    !defined(HR_SIDE_WALLS)
    if (dx && dx > -256 && dx < 256 &&
        hr_terrain_clear(dx < 0 ? a->x + dx : a->x + a->w, a->y, dx < 0 ? -dx : dx, a->h)) {
        a->x += dx;
        dx = 0;
    }
    if (!dx && dy && dy > -256 && dy < 256 &&
        hr_terrain_clear(a->x, dy < 0 ? a->y + dy : a->y + a->h, a->w, dy < 0 ? -dy : dy)) {
        a->y += dy;
        return 0;
    }
#endif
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
#endif
}

void hr_move(hr_actor_t *a) BANKED {
    int16_t vx = a->vx + a->xs, vy = a->vy + a->ys;
    a->xs = vx & 15;
    a->ys = vy & 15;
    a->hits = hr_slide(a, vx >> 4, vy >> 4);
#if defined(HR_STUDIO_MOTION) && !defined(OPEN_FLOOR)
    /* A fractional step right or down can touch a tile before the next
       whole-pixel sweep. Left and up already round toward the edge. */
    if (a == &hero && (hr_mode[stage] == CONTROL_PLATFORMER || hr_mode[stage] == CONTROL_TOPDOWN)) {
        /* Studio platformers test the exclusive right edge, including when
           the hitbox has just reached a wall at an exact pixel boundary. */
        if (a->vx > 0 && (a->xs || gs_half_x || hr_mode[stage] == CONTROL_PLATFORMER) && wall(a, a->x + a->w))
            a->hits |= HR_RIGHT;
        if (a->vy > 0 && (a->ys || gs_half_y) && floor_at(a, a->y + a->h, 1)) a->hits |= HR_FLOOR;
#ifdef HR_STUDIO_SOLID_CONTACT
        if (hr_mode[stage] == CONTROL_TOPDOWN) {
            if (a->vx > 0 && (a->xs || gs_half_x) && !(a->hits & HR_RIGHT) && contact(a, 1, 0, 1))
                a->hits |= HR_RIGHT;
            if (a->vy > 0 && (a->ys || gs_half_y) && !(a->hits & HR_FLOOR) && contact(a, 0, 1, 1))
                a->hits |= HR_FLOOR;
        }
#endif
#ifdef HR_SLOPES
        /* The sweep can finish without a whole vertical pixel. Recheck
           support at the new midpoint before discarding fractional speed. */
        if (hr_mode[stage] == CONTROL_PLATFORMER && vy > 0 && a->vy >= 0 && !(a->hits & HR_FLOOR)) ramp(a, 0);
#endif
    }
#endif
#ifdef HR_LIVE_CAMERA_BLOCK
    if (a == &hero && HR_CAMERA_BLOCK) {
        if ((HR_CAMERA_BLOCK & 1) && a->x < camera_x) {
            a->x = camera_x;
            a->hits |= HR_LEFT;
        }
        if ((HR_CAMERA_BLOCK & 2) && a->x + a->w > camera_x + 160) {
            a->x = camera_x + 160 - a->w;
            a->hits |= HR_RIGHT;
        }
    }
#endif
    if (a->hits & (HR_LEFT | HR_RIGHT)) a->vx = a->xs = 0;
    if (a->hits & (HR_CEILING | HR_FLOOR)) a->vy = a->ys = 0;
}
