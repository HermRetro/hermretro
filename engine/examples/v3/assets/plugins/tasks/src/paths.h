/* Ordered or simultaneous movement at a constant rate. Sweep one pixel
   at a time so a fast move cannot skip a thin wall or another actor. */
#define VERTICAL_FIRST 1u
#define BOTH_AXES 2u
#define STOP_AT_WALLS 4u
#define STOP_AT_ACTORS 8u
#define KEEP_X_DIRECTION 16u
#define KEEP_Y_DIRECTION 32u
#define STORE_DIRECTION 64u
#define RELATIVE 128u

static int16_t endpoint(int16_t current, int16_t value, int16_t limit, uint8_t flags) {
    int32_t target = value;
    if (flags & RELATIVE) target += current;
    if (target < 0) return 0;
    return target > limit ? limit : target;
}

static uint8_t open_at(hr_actor_t *a, int16_t x, int16_t y, uint8_t flags) {
    if ((flags & STOP_AT_WALLS) && HR_WORLD_BODY(a)) {
        if (!hr_terrain_clear(x, y, a->w, a->h)) return 0;
#ifdef HR_TERRAIN_WALL_LEFT
        if (x > a->x && hr_edge(x + a->w - 1, y, a->h, FACE_WALL_LEFT)) return 0;
#endif
#ifdef HR_TERRAIN_WALL_RIGHT
        if (x < a->x && hr_edge(x, y, a->h, FACE_WALL_RIGHT)) return 0;
#endif
#ifdef HR_TERRAIN_CEILING
        if (y < a->y && hr_edge(x, y, a->w, FACE_CEILING)) return 0;
#endif
#ifdef HR_TERRAIN_LEDGE
        if (y > a->y && hr_edge(x, y + a->h - 1, a->w, FACE_LEDGE)) return 0;
#endif
    }
    if ((flags & STOP_AT_ACTORS) && HR_CONTACT_BODY(a)) {
        hr_actor_t *b = actors;
        for (uint8_t i = 0; i < actor_count; ++i, ++b) {
            if (a == b || !b->enabled || !HR_CONTACT_BODY(b)) continue;
            if (x < b->x + b->w && x + a->w > b->x && y < b->y + b->h && y + a->h > b->y) return 0;
        }
    }
    return 1;
}

static void face_path(hr_actor_t *a, int8_t dx, int8_t dy, uint8_t flags) {
    if (flags & KEEP_X_DIRECTION) dx = 0;
    if (flags & KEEP_Y_DIRECTION) dy = 0;
    if (!dx && !dy) return;
    if (dx) a->dir = dx;
#ifdef HR_PLAYER
    if (a == &hero) {
        facing = dy ? (dy < 0 ? J_UP : J_DOWN) : (dx < 0 ? J_LEFT : J_RIGHT);
        return;
    }
#endif
    if (flags & STORE_DIRECTION) a->state = dy ? (dy < 0 ? 2 : 0) : (dx < 0 ? 3 : 1);
}

uint8_t hr_task_move(uint8_t id, uint8_t kind, int16_t x, int16_t y, uint8_t rate, uint8_t flags, uint8_t next) BANKED {
    if (!id || id > HR_TASK_COUNT) return 0;
    hr_task_t *job = &hr_tasks[id - 1];
    uint8_t target = acquire(id, kind, job);
    if (!target || target == HR_TASK_BUSY) return target ? HR_TASK_BUSY : next;
    hr_actor_t *a = &actors[target - 1];
    if (job->frame == 1) {
        job->x = endpoint(a->x, x, world_width - a->w, flags);
        job->y = endpoint(a->y, y, world_height - a->h, flags);
        job->fraction = a->hits = 0;
        a->vx = a->vy = a->xs = a->ys = 0;
    }
    if (!rate) {
        if (!a->speed || a->speed > 15) {
            HR(fail)(id);
            return 0;
        }
        rate = a->speed << 4;
    }
    int8_t dx = a->x == job->x ? 0 : (a->x < job->x ? 1 : -1);
    int8_t dy = a->y == job->y ? 0 : (a->y < job->y ? 1 : -1);
    if (!(flags & BOTH_AXES) && dx && dy) {
        if (flags & VERTICAL_FIRST) dx = 0;
        else dy = 0;
    }
    face_path(a, dx, dy, flags);
#if defined(HR_HAS_PLATFORM) && defined(HR_PLAYER)
    int16_t old_x = a->x, old_y = a->y;
#endif
    uint16_t distance = job->fraction + rate;
    job->fraction = distance & 15;
    for (uint8_t left = distance >> 4; left && (dx || dy); --left) {
        if (dx) {
            if (open_at(a, a->x + dx, a->y, flags)) a->x += dx;
            else {
                a->hits |= dx < 0 ? HR_LEFT : HR_RIGHT;
                job->x = a->x;
            }
            if (a->x == job->x) dx = 0;
        }
        if (dy) {
            if (open_at(a, a->x, a->y + dy, flags)) a->y += dy;
            else {
                a->hits |= dy < 0 ? HR_CEILING : HR_FLOOR;
                job->y = a->y;
            }
            if (a->y == job->y) dy = 0;
        }
    }
#if defined(HR_HAS_PLATFORM) && defined(HR_PLAYER)
    if (HR_PLATFORM_ACTOR(a)) hr_carry_rider(a, old_x, old_y);
#endif
    if (a->x != job->x || a->y != job->y) return job->step;
    release_actor(job);
    return next;
}
