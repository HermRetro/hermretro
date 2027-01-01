#include "combat.h"
#include "pose_draw.h"

hr_shot_t hr_shots[HR(slots)];
uint8_t shots_active;

void HR(clear_shots)(void) BANKED {
    shots_active = 0;
    memset(hr_shots, 0, sizeof(hr_shots));
}

static uint16_t magnitude(int16_t value) {
    return value < 0 ? -value : value;
}

/* Keep the exact ray from the firing position. Rounding a shallow angle to
   integer velocity would let a stationary target dodge every slow shot. */
static void aim(hr_shot_t *s, uint8_t direction) {
    if (direction) {
        s->dx = (direction == J_RIGHT) - (direction == J_LEFT);
        s->dy = (direction == J_DOWN) - (direction == J_UP);
        s->error = 0;
    } else {
        s->dx = hero.x + (hero.w >> 1) - s->x;
        s->dy = hero.y + (hero.h >> 1) - s->y;
        uint16_t dx = magnitude(s->dx), dy = magnitude(s->dy);
        s->error = (dx > dy ? dx : dy) >> 1;
    }
}

void HR(shoot)(hr_actor_t *a, uint8_t power) BANKED {
    const hr_weapon_t *w = &hr_weapons[a->kind];
    hr_shot_t *s = hr_shots;
    for (uint8_t i = 0; i < HR(slots); ++i, ++s) {
        if (s->life) continue;
        s->x = a->x + (a->w >> 1);
        s->y = a->y + (a->h >> 1);
        s->life = w->lifetime;
        s->source = a->kind;
        s->power = power;
        s->pose = w->pose;
        s->speed = w->speed;
        s->target = a == &hero ? ROLE_ENEMY : ROLE_PLAYER;
        uint8_t direction = w->direction;
        if (!direction && a == &hero) direction = facing;
        aim(s, direction);
        ++shots_active;
        return;
    }
    overflow |= 32;
}

static uint8_t hit(hr_shot_t *s, uint16_t length) {
    hr_actor_t *a = actors;
    uint8_t count = s->target == ROLE_PLAYER ? 1 : actor_count;
    for (uint8_t i = 0; i < count; ++i, ++a) {
        if (a->role != s->target) continue;
        if ((uint16_t)(s->x - a->x) >= a->w || (uint16_t)(s->y - a->y) >= a->h) continue;
        if (!a->enabled || !a->awake || !HR_CONTACT_BODY(a)) continue;
#ifdef HR_CUSTOM_HITS
        if (!hr_intersects(a, s->x, s->y, 1, 1)) continue;
#endif
        if (a == &hero && guarding && guarding <= HR_PARRY) {
            s->target = ROLE_ENEMY;
            s->error = length - 1 - s->error;
            s->dx = -s->dx;
            s->dy = -s->dy;
            if (parries < 255) ++parries;
            return 0;
        }
        HR(connect)(a, s->source, s->power);
        return 1;
    }
    return 0;
}

#ifndef HR_CUSTOM_HITS
#include "straight.h"
#endif

static uint8_t advance(hr_shot_t *s) {
#ifdef STRAIGHT_FLIGHT
    if (!guarding || s->target != ROLE_PLAYER) {
        if (!s->dy && s->dx) return straight(s, 0);
        if (!s->dx && s->dy) return straight(s, 1);
    }
#endif
    /* Sweep to prevent a fast bolt from passing through a thin hurtbox.
       Query terrain once per tile, even if we take sixteen pixel steps. */
    uint16_t dx = magnitude(s->dx), dy = magnitude(s->dy);
    uint16_t length = dx > dy ? dx : dy;
    if (!length) {
        hit(s, 1);
        return 0;
    }
#if defined(HR_TERRAIN_SOLID) || defined(HR_TERRAIN_BREAKABLE)
    uint8_t probe = 1;
#endif
    for (uint8_t k = 0; k < s->speed; ++k) {
#if defined(HR_TERRAIN_SOLID) || defined(HR_TERRAIN_BREAKABLE)
        int16_t old_x = s->x, old_y = s->y;
#endif
        s->error += dx > dy ? dy : dx;
        if (dx >= dy || s->error >= length) s->x += s->dx < 0 ? -1 : 1;
        if (dy >= dx || s->error >= length) s->y += s->dy < 0 ? -1 : 1;
        if (s->error >= length) s->error -= length;
#if defined(HR_TERRAIN_SOLID) || defined(HR_TERRAIN_BREAKABLE)
        if (probe || (((old_x ^ s->x) | (old_y ^ s->y)) & ~7)) {
            uint16_t m = hr_at(s->x, s->y);
            if (m & MAT_BREAKABLE) {
                hr_put(s->x, s->y, 0);
                return 0;
            }
            if ((m & MAT_SOLID) || s->y >= world_height) return 0;
            probe = 0;
        }
#else
        if ((uint16_t)s->x >= world_width || (uint16_t)s->y >= world_height) return 0;
#endif
        if (hit(s, length)) return 0;
    }
    return s->life - 1;
}

void HR(fly)(void) BANKED {
    uint8_t remaining = shots_active;
    hr_shot_t *s = hr_shots;
    for (uint8_t i = 0; remaining && i < HR(slots); ++i, ++s) {
        if (!s->life) continue;
        --remaining;
        s->life = advance(s);
        if (!s->life) --shots_active;
    }
}

void HR(draw_shots)(void) BANKED {
    uint8_t remaining = shots_active;
    hr_shot_t *s = hr_shots;
    for (uint8_t i = 0; remaining && i < HR(slots); ++i, ++s) {
        if (!s->life) continue;
        --remaining;
        hr_draw_pose(s->pose, s->x - camera_x - 4, s->y - camera_y - 4, s->dx < 0 ? S_FLIPX : 0);
    }
}
