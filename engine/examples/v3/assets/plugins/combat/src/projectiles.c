#include "combat.h"

typedef struct {
    int16_t x, y;
    int8_t dx, dy;
    uint8_t life, source, target, power, pose;
} Shot;

static Shot pool[HR(slots)];
uint8_t shots_active;

void HR(clear_shots)(void) BANKED {
    shots_active = 0;
    memset(pool, 0, sizeof(pool));
}

static void aim(Shot *s, uint8_t speed) {
    int16_t x = hero.x + (hero.w >> 1) - s->x;
    int16_t y = hero.y + (hero.h >> 1) - s->y;
    uint16_t length = x < 0 ? -x : x;
    uint16_t vertical = y < 0 ? -y : y;
    if (vertical > length) length = vertical;
    if (!length) length = 1;
    s->dx = x * speed / (int16_t)length;
    s->dy = y * speed / (int16_t)length;
}

void HR(shoot)(hr_actor_t *a, uint8_t power) BANKED {
    const hr_weapon_t *w = &hr_weapons[a->kind];
    Shot *s = pool;
    for (uint8_t i = 0; i < HR(slots); ++i, ++s) {
        if (s->life) continue;
        s->x = a->x + (a->w >> 1);
        s->y = a->y + (a->h >> 1);
        s->life = w->lifetime;
        s->source = a->kind;
        s->power = power;
        s->pose = w->pose;
        ++shots_active;
        if (a == &hero) {
            s->target = ROLE_ENEMY;
            s->dx = facing == J_RIGHT ? w->speed : (facing == J_LEFT ? -w->speed : 0);
            s->dy = facing == J_DOWN ? w->speed : (facing == J_UP ? -w->speed : 0);
        } else {
            s->target = ROLE_PLAYER;
            aim(s, w->speed);
        }
        return;
    }
    overflow |= 32;
}

static uint8_t hit(Shot *s) {
    hr_actor_t *a = actors;
    uint8_t count = s->target == ROLE_PLAYER ? 1 : actor_count;
    for (uint8_t i = 0; i < count; ++i, ++a) {
        if (a->role != s->target || !a->enabled || !a->awake) continue;
        if ((uint16_t)(s->x - a->x) >= a->w || (uint16_t)(s->y - a->y) >= a->h) continue;
#ifdef HR_CUSTOM_HITS
        if (!hr_intersects(a, s->x, s->y, 1, 1)) continue;
#endif
        if (a == &hero && guarding && guarding <= HR_PARRY) {
            s->target = ROLE_ENEMY;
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

static uint8_t advance(Shot *s) {
    /* Sweep to prevent a fast bolt from passing through a thin hurtbox.
       Query terrain once per tile, even if we take sixteen pixel steps. */
    int8_t dx = s->dx < 0 ? -s->dx : s->dx;
    int8_t dy = s->dy < 0 ? -s->dy : s->dy;
    int8_t length = dx > dy ? dx : dy;
    int8_t x = length >> 1, y = length >> 1;
    uint8_t probe = 1;
    for (int8_t k = 0; k < length; ++k) {
        int16_t old_x = s->x, old_y = s->y;
        x += dx;
        y += dy;
        if (x >= length) {
            x -= length;
            s->x += s->dx < 0 ? -1 : 1;
        }
        if (y >= length) {
            y -= length;
            s->y += s->dy < 0 ? -1 : 1;
        }
        if (probe || (((old_x ^ s->x) | (old_y ^ s->y)) & ~7)) {
            uint16_t m = hr_at(s->x, s->y);
            if (m & MAT_BREAKABLE) {
                hr_put(s->x, s->y, 0);
                return 0;
            }
            if ((m & MAT_SOLID) || s->y >= world_height) return 0;
            probe = 0;
        }
        if (hit(s)) return 0;
    }
    return s->life - 1;
}

void HR(fly)(void) BANKED {
    if (!shots_active) return;
    Shot *s = pool;
    for (uint8_t i = 0; i < HR(slots); ++i, ++s) {
        if (!s->life) continue;
        s->life = advance(s);
        if (!s->life) --shots_active;
    }
}

void HR(draw_shots)(void) BANKED {
    if (!shots_active) return;
    Shot *s = pool;
    for (uint8_t i = 0; i < HR(slots); ++i, ++s) {
        if (s->life) hr_draw(s->pose, s->x - camera_x - 4, s->y - camera_y - 4, s->dx < 0 ? S_FLIPX : 0);
    }
}
