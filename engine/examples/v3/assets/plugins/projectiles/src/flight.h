/* World pixels stay signed 16-bit like actors, even in a 4095-tile room.
   Only the remainder and velocity use sixteenths. */
#define SHOT_LOOP 1u
#define SHOT_SYNC 2u
typedef struct { uint16_t offset; uint8_t count; } track_t;
typedef struct {
    uint8_t speed, life, group, mask, pierce;
    uint16_t advance;
    uint8_t period, flags;
    int16_t left, top;
    uint8_t w, h;
    int16_t ox, oy;
    track_t tracks[4];
} projectile_t;

#include "game_projectiles.h"

#if HR_PROJECTILE_TYPES == 1
#define SHOT_TYPE(id) types
#else
#define SHOT_TYPE(id) (&types[(id) - 1])
#endif

#if HR_LAUNCHERS
uint8_t hr_launchers[HR_LAUNCHERS];
#endif
uint8_t flights, flight_drops;
hr_flight_t hr_flights[HR_FLIGHTS];
static uint8_t updating, pending;
#define PENDING 128u

static const uint8_t hr_group_bits[] = {1, 2, 4, 8, 16, 32, 64, 128};

#if HR_FLIGHT_CONTACTS
/* A newly spawned actor may reuse a target slot before the next check. */
void hr_forget_target(uint8_t slot) BANKED {
    if (!flights) return;
    uint8_t keep = ~hr_group_bits[slot & 7];
    for (uint8_t i = 0; i < HR_FLIGHTS; ++i) hr_flights[i].touching[slot >> 3] &= keep;
}
#endif

static const uint8_t quadrant[] = {
    0, 3, 6, 9, 12, 16, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46,
    49, 51, 54, 57, 60, 63, 65, 68, 71, 73, 76, 78, 81, 83, 85, 88,
    90, 92, 94, 96, 98, 100, 102, 104, 106, 107, 109, 111, 112, 113, 115, 116,
    117, 118, 120, 121, 122, 122, 123, 124, 125, 125, 126, 126, 126, 127, 127, 127,
    127
};

static int16_t sine(uint8_t angle) {
    uint8_t index = angle & 63u;
    int16_t value = quadrant[angle & 64u ? 64u - index : index];
    return angle & 128u ? -value : value;
}

uint8_t hr_shot_face(hr_actor_t *a) BANKED {
#ifdef HR_PLAYER
    if (a == &hero) {
        if (facing == J_UP) return 0;
        if (facing == J_DOWN) return 128;
        return facing == J_LEFT ? 192 : 64;
    }
#endif
    return a->dir < 0 ? 192 : 64;
}

static void aim(hr_flight_t *s, const projectile_t *p, uint8_t angle) {
    s->dir = angle < 32 || angle > 224 ? 0 : angle <= 96 ? 1 : angle < 160 ? 2 : 3;
    if (!(angle & 63u)) {
        int16_t speed = p->speed;
        if (angle == 192 || angle == 0) speed = -speed;
        s->dx = angle & 64u ? speed : 0;
        s->dy = angle & 64u ? 0 : speed;
        if (angle == 0) s->y -= p->advance;
        if (angle == 64) s->x += p->advance;
        if (angle == 128) s->y += p->advance;
        if (angle == 192) s->x -= p->advance;
        s->fx = s->fy = 0;
        return;
    }
    int16_t x = sine(angle), y = sine(angle + 64u);
    s->dx = (x * p->speed) >> 7;
    s->dy = -((y * p->speed) >> 7);
    int16_t dx = (x * (int16_t)p->advance) >> 3;
    int16_t dy = -((y * (int16_t)p->advance) >> 3);
    s->x += dx >> 4;
    s->y += dy >> 4;
    s->fx = dx & 15;
    s->fy = dy & 15;
}

uint8_t hr_launch(uint8_t kind, int16_t x, int16_t y, uint8_t angle) BANKED {
    if (!kind || kind > HR_PROJECTILE_TYPES) return 0;
    const projectile_t *p = SHOT_TYPE(kind);
    if (!p->life) return 0;
    hr_flight_t *s = hr_flights;
    for (uint8_t i = 0; i < HR_FLIGHTS; ++i, ++s) {
        if (s->kind) continue;
        s->kind = kind;
        if (updating) { s->kind |= PENDING; pending = 1; }
        s->x = x;
        s->y = y;
        s->life = p->life;
        s->frame = s->clock = 0;
#if HR_IMPACT_SPREAD > 1
        s->travel_x = s->travel_y = 0;
#endif
#if HR_FLIGHT_CONTACTS
        memset(s->touching, 0, sizeof(s->touching));
#endif
        aim(s, p, angle);
        ++flights;
        return 1;
    }
    if (flight_drops < 255) ++flight_drops;
    overflow |= 32;
    return 0;
}
