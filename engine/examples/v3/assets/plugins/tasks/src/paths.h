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
#define STOP_ON_ACTOR 256u
#define PARTIAL_BODY 512u

#ifdef HR_FINE_PATHS
#include "fine.h"
#endif

#ifdef HR_ORIGIN_GOALS
/* Clamp the sprite origin before applying the live collision-box offset.
   A large relative trip or tile coordinate must not wrap to the far edge. */
int16_t hr_path_goal(int16_t start, int16_t amount, uint8_t tiles, int16_t offset) BANKED {
    int32_t point = (int32_t)start + amount;
    if (point < 0) return offset;
    if (tiles) point <<= 3;
    point += offset;
    return point > 32767 ? 32767 : (int16_t)point;
}
#endif

static int16_t endpoint(int16_t current, int16_t value, int16_t span, uint8_t size, uint16_t flags) {
    int32_t target = value;
    if (flags & RELATIVE) target += current;
    /* Off-center sprites may put part of the body beyond an edge. Always
       leave at least one pixel inside. Walls still block crossings. */
    int16_t start = flags & PARTIAL_BODY ? 1 - (int16_t)size : 0;
    int16_t end = flags & PARTIAL_BODY ? span - 1 : span - size;
    /* Keep the exclusive edge representable even in a 4095-tile room. */
    if (end > 32767 - size) end = 32767 - size;
    if (target < start) return start;
    return target > end ? end : target;
}

static uint8_t blocker(hr_actor_t *a, int16_t x, int16_t y, uint8_t flags) {
    if ((flags & STOP_AT_WALLS) && HR_WORLD_BODY(a)) {
        if (!hr_terrain_clear(x, y, a->w, a->h)) return STOP_AT_WALLS;
#ifdef HR_TERRAIN_WALL_LEFT
        if (x > a->x && hr_edge(x + a->w - 1, y, a->h, FACE_WALL_LEFT)) return STOP_AT_WALLS;
#endif
#ifdef HR_TERRAIN_WALL_RIGHT
        if (x < a->x && hr_edge(x, y, a->h, FACE_WALL_RIGHT)) return STOP_AT_WALLS;
#endif
#ifdef HR_TERRAIN_CEILING
        if (y < a->y && hr_edge(x, y, a->w, FACE_CEILING)) return STOP_AT_WALLS;
#endif
#ifdef HR_TERRAIN_LEDGE
        if (y > a->y && hr_edge(x, y + a->h - 1, a->w, FACE_LEDGE)) return STOP_AT_WALLS;
#endif
    }
    if ((flags & STOP_AT_ACTORS) && HR_CONTACT_BODY(a)) {
        hr_actor_t *b = actors;
        for (uint8_t i = 0; i < actor_count; ++i, ++b) {
            if (a == b || !b->enabled || !HR_CONTACT_BODY(b)) continue;
            if (x < b->x + b->w && x + a->w > b->x && y < b->y + b->h && y + a->h > b->y) return STOP_AT_ACTORS;
        }
    }
    return 0;
}

static void stop_path(hr_task_t *job, hr_actor_t *a) {
    job->x = a->x;
    job->y = a->y;
    job->fraction = a->xs = a->ys = 0;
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

uint8_t hr_task_move(uint8_t id, uint8_t kind, int16_t x, int16_t y, uint8_t rate, uint16_t flags, uint8_t next) BANKED {
    if (!id || id > HR_TASK_COUNT) return 0;
    hr_task_t *job = &hr_tasks[id - 1];
    uint8_t target = acquire(id, kind, job);
    if (!target || target == HR_TASK_BUSY) return target ? HR_TASK_BUSY : next;
    hr_actor_t *a = &actors[target - 1];
    if (job->frame == 1) {
        job->x = endpoint(a->x, x, world_width, a->w, flags);
        job->y = endpoint(a->y, y, world_height, a->h, flags);
        job->fraction = a->hits = 0;
        a->vx = a->vy = a->xs = a->ys = 0;
    }
    if (!rate && (!a->speed || a->speed > 15)) {
        HR(fail)(id);
        return 0;
    }
    int8_t dx = a->x == job->x ? 0 : (a->x < job->x ? 1 : -1);
    int8_t dy = a->y == job->y ? 0 : (a->y < job->y ? 1 : -1);
#ifdef HR_FINE_PATHS
    if (!dx && (a->xs || (job->fraction & 1))) dx = -1;
    if (!dy && (a->ys || (job->fraction & 2))) dy = -1;
#endif
    if (!(flags & BOTH_AXES) && dx && dy) {
        if (flags & VERTICAL_FIRST) dx = 0;
        else dy = 0;
    }
    /* Keep a wall that rules out even the first pixel from turning the
       actor. A later collision leaves it facing the way it just moved. */
    int8_t turn_x = dx, turn_y = dy;
#if defined(HR_HAS_PLATFORM) && defined(HR_PLAYER)
    int16_t old_x = a->x, old_y = a->y;
#endif
#ifdef HR_FINE_PATHS
    int16_t speed = rate ? (uint16_t)rate << 1 : hr_path_rate(a);
    uint8_t horizontal = path_pixels(a->x, job->x, dx * speed, &a->xs, &job->fraction, 1);
    uint8_t vertical = path_pixels(a->y, job->y, dy * speed, &a->ys, &job->fraction, 2);
#else
    if (!rate) rate = a->speed << 4;
    uint16_t distance = job->fraction + rate;
    job->fraction = distance & 15;
    uint8_t horizontal = distance >> 4, vertical = horizontal;
#endif
    /* A fractional step can change direction before a pixel is due. */
    if (flags & STOP_AT_WALLS) {
        if (dx && !horizontal && blocker(a, a->x + dx, a->y, STOP_AT_WALLS)) turn_x = 0;
        if (dy && !vertical && blocker(a, a->x, a->y + dy, STOP_AT_WALLS)) turn_y = 0;
    }
    for (uint8_t i = 0; (dx && i < horizontal) || (dy && i < vertical); ++i) {
        if (dx && i < horizontal) {
            uint8_t hit = blocker(a, a->x + dx, a->y, flags);
            if (!hit) a->x += dx;
            else {
                if (!i && hit == STOP_AT_WALLS) turn_x = 0;
                a->hits |= dx < 0 ? HR_LEFT : HR_RIGHT;
                if (hit == STOP_AT_ACTORS && (flags & STOP_ON_ACTOR)) {
                    stop_path(job, a);
                    break;
                }
                job->x = a->x;
#ifdef HR_FINE_PATHS
                a->xs = 0;
                job->fraction &= ~1;
#endif
            }
            if (a->x == job->x) dx = 0;
        }
        if (dy && i < vertical) {
            uint8_t hit = blocker(a, a->x, a->y + dy, flags);
            if (!hit) a->y += dy;
            else {
                if (!i && hit == STOP_AT_WALLS) turn_y = 0;
                a->hits |= dy < 0 ? HR_CEILING : HR_FLOOR;
                if (hit == STOP_AT_ACTORS && (flags & STOP_ON_ACTOR)) {
                    stop_path(job, a);
                    break;
                }
                job->y = a->y;
#ifdef HR_FINE_PATHS
                a->ys = 0;
                job->fraction &= ~2;
#endif
            }
            if (a->y == job->y) dy = 0;
        }
    }
    face_path(a, turn_x, turn_y, flags);
#if defined(HR_HAS_PLATFORM) && defined(HR_PLAYER)
    if (HR_PLATFORM_ACTOR(a)) hr_carry_rider(a, old_x, old_y);
#endif
#ifdef HR_FINE_PATHS
    if (a->xs || a->ys || job->fraction) return job->step;
#endif
    if (a->x != job->x || a->y != job->y) return job->step;
    release_actor(job);
    return next;
}
