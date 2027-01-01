#include "combat.h"

uint8_t guarding, parries, HR_ATTACK_COMBO, charging;
uint8_t hr_combo_time;
#if HR_SHIELD_FRAMES
uint8_t shield_wait;

/* The same counter gates damage, parries and the game's visible effect.
   Count the press as update one and the first exposed update as cooldown. */
static void shield(void) {
    if (guarding && guarding < HR_SHIELD_FRAMES) {
        ++guarding;
        return;
    }
    if (guarding) {
        guarding = 0;
        shield_wait = HR_SHIELD_COOLDOWN;
    } else if (shield_wait) {
        --shield_wait;
    }
    if (!shield_wait && (pressed & HR_BLOCK)) {
        guarding = 1;
        hr_consume(HR_BLOCK);
    }
}
#endif

void HR(enter)(void) BANKED {
    guarding = charging = HR_ATTACK_COMBO = hr_combo_time = parries = 0;
#if HR_SHIELD_FRAMES
    shield_wait = 0;
#endif
    HR(clear_shots)();
    for (uint8_t i = 1; i < actor_count; ++i) {
        if (actors[i].role == ROLE_ENEMY) actors[i].cooldown = HR(grace);
    }
}

void HR(update)(void) BANKED {
    if (won || lost) return;
#if HR_SHIELD_FRAMES
    shield();
#elif HR_BLOCK
    if (held & HR_BLOCK) {
        if (guarding < 255) ++guarding;
    } else
        guarding = 0;
#endif
    if (hr_combo_time && !--hr_combo_time) HR_ATTACK_COMBO = 0;
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || !a->awake || !a->duration) continue;
        if ((a->condition == EFFECT_POISON || a->condition == EFFECT_BURN) && !(a->duration & 31))
            hr_hit(a, 1);
        if (!--a->duration) a->condition = EFFECT_NONE;
    }
}

static void fire(hr_actor_t *a) {
    const hr_weapon_t *w = &hr_weapons[a->kind];
    uint16_t power = w->damage;
    if (a == &hero) {
        if (++HR_ATTACK_COMBO > w->combo) HR_ATTACK_COMBO = 1;
        hr_combo_time = 60;
        power += HR_ATTACK_COMBO - 1;
#if HR_EQUIP
        power += hr_bonus(0);
#endif
        if (w->charge && charging >= w->charge) power *= 2;
        charging = 0;
    }
    if (power > 255) power = 255;
    a->cooldown = w->cooldown;
    if (a->phase && w->cooldown > 1) a->cooldown >>= 1;
    if (w->style == 1) {
        a->active = w->active - 1;
        a->power = power;
        HR(melee)(a, power);
    } else
        HR(shoot)(a, power);
}

static uint8_t ready(hr_actor_t *a, const hr_weapon_t *w) {
    if (a == &hero) {
        if (guarding) return 0;
        if (w->charge) {
            if (held & w->button) {
                if (charging != 255) ++charging;
                return 0;
            }
            return charging && (released & w->button);
        }
        return (w->repeat ? held : pressed) & w->button;
    }
    if (a->role != ROLE_ENEMY) return 0;
    uint8_t limit = w->style == 1 ? w->reach + 8 : (w->reach ? w->reach : a->distance);
    return (uint16_t)(hero.x - a->x + limit) <= 2u * limit && (uint16_t)(hero.y - a->y + limit) <= 2u * limit;
}

void HR(after_collision)(void) BANKED {
    if (won || lost) return;
    HR(fly)();
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || !a->awake || a->kind >= HR_KINDS || a->condition == EFFECT_STUN || a->health == 0)
            continue;
        const hr_weapon_t *w = &hr_weapons[a->kind];
        if (!w->style) continue;
        if (a->active) {
            --a->active;
            HR(melee)(a, a->power);
            continue;
        }
        if (a->cooldown) continue;
        if (a->windup) {
            if (!--a->windup) fire(a);
        } else if (ready(a, w)) {
            if (w->clip) {
                a->clip = w->clip;
                a->clock = a->frame = 0;
            }
            if (w->telegraph)
                a->windup = w->telegraph;
            else
                fire(a);
        }
    }
}

void HR(render)(void) BANKED {
    HR(draw_shots)();
}
