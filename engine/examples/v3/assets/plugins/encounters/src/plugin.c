static uint16_t distance(int16_t d) {
    return d < 0 ? -d : d;
}
static int16_t approach(int16_t d, int16_t step) {
    return d < -step ? -step : d > step ? step : d;
}

/* A bounded, tile-by-tile sight test, symmetrical in all four quadrants. */
uint8_t hr_sees(hr_actor_t *a, int16_t x, int16_t y) BANKED {
    if (distance(x - a->x) > a->distance || distance(y - a->y) > a->distance) return 0;
    int16_t from_x = (a->x + (a->w >> 1)) >> 3, from_y = (a->y + (a->h >> 1)) >> 3;
    x >>= 3;
    y >>= 3;
    int16_t dx = distance(x - from_x), dy = -distance(y - from_y);
    int16_t error = dx + dy;
    int8_t sx = from_x < x ? 1 : -1, sy = from_y < y ? 1 : -1;
    while (from_x != x || from_y != y) {
        int16_t e = error + error;
        if (e >= dy) {
            error += dy;
            from_x += sx;
        }
        if (e <= dx) {
            error += dx;
            from_y += sy;
        }
        if (hr_at(from_x << 3, from_y << 3) & MAT_SOLID) return 0;
    }
    return 1;
}

void hr_noise(int16_t x, int16_t y, uint8_t radius) BANKED {
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || a->role != ROLE_ENEMY) continue;
        if (distance(a->x - x) <= radius && distance(a->y - y) <= radius) {
#ifdef HR_HEARING
            a->heard_x = x;
            a->heard_y = y;
            a->heard = 1;
#endif
            a->alert = HR(noise_ticks);
#if defined(HR_AI_SEEK) || defined(HR_AI_PATH) || defined(HR_AI_WANDER)
            /* A path owns its waypoint until a reaction takes over. */
            if (a->ai == AI_SEEK || a->ai == AI_PATH || a->ai == AI_WANDER) continue;
#endif
            a->target_x = x;
            a->target_y = y;
        }
    }
}

#ifdef HR_AI_SEEK
#include "navigation.h"
#endif

void HR(enter)(void) BANKED {
#ifdef HR_AI_SEEK
    hr_seek.turn = hr_seek.tail = 0;
#endif
}

#if defined(HR_AI_ORBIT) || defined(HR_AI_FORMATION)
static const int8_t wave[] = {0, 6,  12,  18,  23,  27,  30,  31,  32,  31,  30,  27,  23,  18,  12,  6,
                              0, -6, -12, -18, -23, -27, -30, -31, -32, -31, -30, -27, -23, -18, -12, -6};
static int16_t offset(uint8_t time, uint8_t scale) {
    return (wave[time & 31] * (int16_t)scale) >> 5;
}
#endif

#ifdef HR_HEARING
/* Investigation follows the sound for its full duration. Guards and ambushers
   can still interrupt a diversion when they see the player. */
static void listen(hr_actor_t *a) {
    if (a->heard) {
        a->target_x = a->heard_x;
        a->target_y = a->heard_y;
        if (a->ai == AI_INVESTIGATE) return;
    }
    if (hr_sees(a, hero.x, hero.y)) {
        a->target_x = hero.x;
        a->target_y = hero.y;
        a->alert = 90;
        a->heard = 0;
    }
    if (a->ai == AI_AMBUSH) a->hidden = !a->alert;
    if (!a->alert || (a->ai == AI_GUARD && (distance(a->target_x - a->start_x) > a->distance ||
                                            distance(a->target_y - a->start_y) > a->distance))) {
        a->target_x = a->start_x;
        a->target_y = a->start_y;
    }
}
#endif

static void act(hr_actor_t *a) {
    int16_t dx = 0, dy = 0;
    int16_t speed = a->speed;
#ifdef HR_USE_combat
    if (a->condition == EFFECT_STUN || (a->condition == EFFECT_SLOW && (updates & 1))) return;
#endif
    if (HR_RECOILING(a)) {
        hr_move(a);
        return;
    }
    if (++a->timer < a->delay) return;
    a->timer = 0;
    switch (a->ai) {
    case AI_PATROL:
    case AI_VERTICAL: {
        uint8_t vertical = a->ai == AI_VERTICAL;
#ifdef HR_REACTIONS
        /* A detour can end off the original patrol line. Rejoin it before
           resuming the normal turns, including through a narrow opening. */
        if (vertical ? a->x != a->start_x : a->y != a->start_y) {
            dx = a->start_x - a->x;
            dy = a->start_y - a->y;
            break;
        }
#endif
        int16_t position = vertical ? a->y - a->start_y : a->x - a->start_x;
        if (a->hits || (a->dir > 0 ? position >= a->distance : position <= -(int16_t)a->distance))
            a->dir = -a->dir;
        int16_t step = approach(a->dir * (int16_t)a->distance - position, speed);
        if (vertical)
            dy = step;
        else
            dx = step;
        break;
    }
#ifdef HR_AI_ORBIT
    case AI_ORBIT:
        ++a->state;
        dx = a->start_x + offset(a->state, a->distance) - a->x;
        dy = a->start_y + offset(a->state + 8, a->distance) - a->y;
        break;
#endif
#ifdef HR_AI_FORMATION
    case AI_FORMATION:
        dx = a->start_x + offset(updates >> 2, a->distance) - a->x;
        dy = a->start_y + offset((updates >> 2) + 8, a->distance >> 2) - a->y;
        break;
#endif
#ifdef HR_AI_WANDER
    case AI_WANDER:
        if (a->hits || !a->state || (a->x == a->target_x && a->y == a->target_y)) {
            a->target_x = a->start_x + (int16_t)hr_random(a->distance) - (a->distance >> 1);
            a->target_y = a->start_y + (int16_t)hr_random(a->distance) - (a->distance >> 1);
            a->state = 1;
        }
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#ifdef HR_AI_PATH
    case AI_PATH:
        hr_path(a);
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#ifdef HR_PLAYER
#ifdef HR_AI_SEEK
    case AI_SEEK:
        if (!a->state || (a->x == a->target_x && a->y == a->target_y)) return;
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#ifdef HR_AI_TURRET
    case AI_TURRET:
        a->dir = hero.x < a->x ? -1 : 1;
        a->flip = a->dir < 0 ? S_FLIPX : 0;
        return;
#endif
#ifdef HR_AI_BOSS
    case AI_BOSS:
        a->phase = 0;
        if (a->health <= a->max_health / 3)
            a->phase = 2;
        else if (a->health <= a->max_health / 2)
            a->phase = 1;
        speed += a->phase;
        dx = hero.x - a->x;
        dy = a->phase ? hero.y - a->y : 0;
        break;
#endif
#ifdef HR_AI_FOLLOW
    case AI_FOLLOW:
        dx = hero.x - a->x;
        dy = hero.y - a->y;
        if (distance(dx) + distance(dy) <= a->distance) return;
        break;
#endif
#if defined(HR_AI_CHASE) || defined(HR_AI_FLEE)
    case AI_CHASE:
    case AI_FLEE:
        dx = hero.x - a->x;
        dy = hero.y - a->y;
        if (distance(dx) > a->distance || distance(dy) > a->distance) return;
        if (a->ai == AI_FLEE) {
            dx = -dx;
            dy = -dy;
        }
        break;
#endif
#ifdef HR_HEARING
    case AI_AMBUSH:
    case AI_GUARD:
    case AI_INVESTIGATE:
        listen(a);
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#endif
    default:
        return;
    }
    if (!dx && !dy) {
        a->hits = 0;
        return;
    }
    dx = approach(dx, speed);
    dy = approach(dy, speed);
    if (dx) {
        a->dir = dx < 0 ? -1 : 1;
        a->flip = dx < 0 ? S_FLIPX : 0;
    }
    if (a->y + dy + a->h > world_height) dy = world_height - a->h - a->y;
#ifdef HR_PLAYER
    int16_t x = a->x, y = a->y;
    uint8_t ride = a->role == ROLE_PLATFORM && HR_CONTACT_BODY(a) && HR_CONTACT_BODY(&hero) &&
                   hero.y + hero.h == y && hero.x < x + a->w &&
                   hero.x + hero.w > x && !(held & J_DOWN);
#endif
    a->hits = hr_slide(a, dx, dy);
#ifdef HR_PLAYER
    if (ride) hr_slide(&hero, a->x - x, a->y - y);
#endif
}

#ifdef HR_REACTIONS
/* A change of mode invalidates its pending motion and path cursor. Keep
   independent timers such as weapon cooldowns and damage protection. */
static void react(void) {
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || !a->awake) continue;
        uint8_t next = hr_reaction(a);
        if (a->ai == next) continue;
        if (a->ai == AI_AMBUSH) a->hidden = 0;
        a->ai = next;
        a->timer = a->hits = a->state = 0;
        a->target_x = a->x;
        a->target_y = a->y;
    }
}
#endif

void HR(update)(void) BANKED {
    if (won || lost) return;
#ifdef HR_REACTIONS
    react();
#endif
#ifdef HR_AI_SEEK
    navigate();
#endif
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || !a->awake) continue;
        if (a->alert) --a->alert;
#if HR_TASK_WALKS
        if (HR_TASK_DRIVES(i)) continue;
#endif
        if (a->ai != AI_STILL) act(a);
#ifdef HR_HEARING
        if (!a->alert) a->heard = 0;
#endif
    }
}
