#include "controls.h"

#ifdef HR_HAS_CRATE

static void flight(void) {
    hr_actor_t *a = &actors[thrown];
    for (uint8_t step = 0; step < HR_THROW_SPEED; ++step) {
        int16_t x = a->x + hr_controls.flight_x, y = a->y + hr_controls.flight_y;
        if (!a->enabled || !hr_clear(a, x, y)) break;
        a->x = x;
        a->y = y;
        if (!--hr_controls.distance_left) break;
        if (step + 1 == HR_THROW_SPEED) return;
    }
    thrown = 255;
}

static void release(void) {
    hr_actor_t *a = &actors[carrying];
    int8_t dx = (facing == J_RIGHT) - (facing == J_LEFT), dy = (facing == J_DOWN) - (facing == J_UP);
    int16_t x = hero.x + (dx < 0 ? -a->w : dx * hero.w), y = hero.y + (dy < 0 ? -a->h : dy * hero.h);
    if (!hr_clear(a, x, y)) return;
    a->x = x;
    a->y = y;
    if ((abilities & ABILITY_THROW) && thrown == 255 && (held & (J_UP | J_DOWN | J_LEFT | J_RIGHT))) {
        hr_controls.flight_x = dx;
        hr_controls.flight_y = dy;
        thrown = carrying;
        hr_controls.distance_left = HR_THROW_DISTANCE;
    }
    carrying = 255;
}

uint8_t HR(interact)(int8_t x, int8_t y) BANKED {
    hr_controls.pulling = 255;
    if (thrown != 255) flight();
    if (!(held & HR_OBJECT_BUTTON) || !HR_CONTACT_BODY(&hero)) return 0;
    if (carrying != 255) {
        if (pressed & HR_OBJECT_BUTTON) release();
        return 1;
    }
    for (uint8_t i = 1; i < actor_count; ++i) {
        hr_actor_t *a = &actors[i];
        if (i == thrown || !a->enabled || a->role != ROLE_CRATE || !HR_CONTACT_BODY(a)) continue;
        if (a->x + a->w + 2 < hero.x || hero.x + hero.w + 2 < a->x || a->y + a->h + 2 < hero.y ||
            hero.y + hero.h + 2 < a->y)
            continue;
        if ((abilities & ABILITY_PULL) &&
            ((x > 0 && a->x + a->w <= hero.x) || (x < 0 && hero.x + hero.w <= a->x) ||
             (y > 0 && a->y + a->h <= hero.y) || (y < 0 && hero.y + hero.h <= a->y))) {
            hr_controls.pulling = i;
            hr_controls.old_x = hero.x;
            hr_controls.old_y = hero.y;
            return 1;
        }
        if ((abilities & ABILITY_CARRY) && (pressed & HR_OBJECT_BUTTON)) {
            carrying = i;
            return 1;
        }
    }
    return 0;
}

void HR(objects)(void) BANKED {
    if (carrying != 255) {
        actors[carrying].x = hero.x;
        actors[carrying].y = hero.y - actors[carrying].h;
    } else if (hr_controls.pulling != 255) {
        hr_actor_t *a = &actors[hr_controls.pulling];
        int16_t x = a->x + (hero.x - hr_controls.old_x), y = a->y + (hero.y - hr_controls.old_y);
        if (hr_clear(a, x, y)) {
            a->x = x;
            a->y = y;
        }
    }
}
#endif
