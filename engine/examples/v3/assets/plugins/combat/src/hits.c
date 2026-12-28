#include "combat.h"

void hr_strike(hr_actor_t *target, uint8_t power, uint8_t element) BANKED {
    if (target->hurt || !target->enabled || target->kind >= HR_KINDS || element > ELEMENT_WATER) return;
    if (target == &hero && guarding) {
        if (guarding <= HR_PARRY && parries < 255) ++parries;
        return;
    }
    uint8_t resistance = hr_resist[target->kind][element];
    if (resistance) power -= (uint16_t)power * resistance / 100;
#if HR_EQUIP
    if (target == &hero) {
        uint8_t armor = hr_bonus(1);
        power = armor < power ? power - armor : 0;
    }
#endif
    if (!power) return;
    hr_hit(target, power);
}

void HR(connect)(hr_actor_t *target, uint8_t weapon, uint8_t power) BANKED {
    const hr_weapon_t *w = &hr_weapons[weapon];
    uint8_t health = target->health;
    hr_strike(target, power, w->element);
    if (health == target->health) return;
    target->windup = target->active = 0;
    if (w->effect) {
        target->condition = w->effect;
        target->duration = w->duration;
    }
    if (w->hitstop) stopped = w->hitstop;
}

void HR(melee)(hr_actor_t *a, uint8_t power) BANKED {
    if (!HR_CONTACT_BODY(a)) return;
    const hr_weapon_t *w = &hr_weapons[a->kind];
    uint8_t dir = a == &hero ? facing : (hero.x < a->x ? J_LEFT : J_RIGHT);
    int16_t left = a->x, top = a->y, right = left + a->w, bottom = top + a->h;
    if (dir == J_LEFT)
        left -= w->reach;
    else if (dir == J_RIGHT)
        right += w->reach;
    else if (dir == J_UP)
        top -= w->reach;
    else
        bottom += w->reach;
    hr_actor_t *b = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++b) {
        if (!b->enabled || !b->awake || !HR_CONTACT_BODY(b) || b->role != (a == &hero ? ROLE_ENEMY : ROLE_PLAYER))
            continue;
        if (left >= b->x + b->w || right <= b->x || top >= b->y + b->h || bottom <= b->y) continue;
#ifdef HR_CUSTOM_HITS
        if (!hr_intersects(b, left, top, right - left, bottom - top)) continue;
#endif
        HR(connect)(b, a->kind, power);
    }
}
