/* Direction may be -1. Some SM83 compilers widen an int8_t times a
   uint8_t as an unsigned product, turning an eight-pixel step into 2040. */
static int8_t grid_delta(int8_t direction, uint8_t distance) {
    if (!direction) return 0;
    return direction < 0 ? -distance : distance;
}

/* A square body sweeps its old cell and exactly one destination. Check
   the whole destination before the first pixel, then again during travel
   in case a mechanism changes it. Irregular bodies, moving platforms and
   one-way terrain use the general pixel solver. */
#if !defined(HR_HAS_PLATFORM) && !defined(HR_TERRAIN_LEDGE) && !defined(HR_SLOPES) && !defined(HR_SIDE_WALLS)
#define HR_FLAT_GRID
static uint8_t grid_step(int8_t dx, int8_t dy) {
    if (hero.w != HR_GRID || hero.h != HR_GRID) return 0;
    hr_actor_t *lead = &hero;
#ifdef HR_HAS_CRATE
    if (HR_CONTACT_BODY(&hero) && (abilities & ABILITY_PUSH)) {
        int16_t x = hero.x + grid_delta(dx, HR_GRID), y = hero.y + grid_delta(dy, HR_GRID);
        hr_actor_t *box = actors + 1;
        for (uint8_t i = 1; i < actor_count; ++i, ++box) {
            if (!box->enabled || box->role != ROLE_CRATE || !HR_CONTACT_BODY(box) || box->x != x ||
                box->y != y || i == carrying)
                continue;
            if (box->w != HR_GRID || box->h != HR_GRID || i == thrown) return 0;
            lead = box;
            break;
        }
    }
#endif
    int16_t end_x = lead->x + grid_delta(dx, hr_controls.grid_left);
    int16_t end_y = lead->y + grid_delta(dy, hr_controls.grid_left);
    if (
#if defined(HR_HAS_CRATE) && (HR_HAS_PUSH_DELAY || defined(HR_MOTION_EVENTS))
        (lead != &hero && !hr_begin_push(lead, dx, dy)) ||
#endif
        !hr_clear(lead, end_x, end_y)) {
        hero.vx = hero.vy = 0;
        hero.hits = dx < 0 ? HR_LEFT : dx > 0 ? HR_RIGHT : dy < 0 ? HR_CEILING : HR_FLOOR;
        return 1;
    }
    hero.hits = 0;
    hero.x += dx;
    hero.y += dy;
#ifdef HR_HAS_CRATE
    if (lead != &hero) {
        lead->x += dx;
        lead->y += dy;
    }
#endif
    return 1;
}
#endif

#if HR_GRID_DELAY || HR_TURN_BUFFER
#include "grid_input.h"
#endif

static void grid(int8_t x, int8_t y) {
#if HR_GRID_DELAY || HR_TURN_BUFFER
    grid_capture();
#endif
    if (!hr_controls.grid_left) {
        if (hr_controls.grid_dir && !hero.hits && HR_WORLD_BODY(&hero) &&
            (hr_at(hero.x + (hero.w >> 1), hero.y + (hero.h >> 1)) & MAT_ICE)) {
            x = (hr_controls.grid_dir == J_RIGHT) - (hr_controls.grid_dir == J_LEFT);
            y = (hr_controls.grid_dir == J_DOWN) - (hr_controls.grid_dir == J_UP);
        }
#if HR_GRID_DELAY || HR_TURN_BUFFER
        else {
            uint8_t key = grid_choose();
            x = (key == J_RIGHT) - (key == J_LEFT);
            y = (key == J_DOWN) - (key == J_UP);
            if (x) hero.dir = x;
        }
#endif
        if (!x && !y) {
            hero.vx = hero.vy = 0;
            return;
        }
        hr_controls.grid_dir = x ? (x > 0 ? J_RIGHT : J_LEFT) : (y > 0 ? J_DOWN : J_UP);
        facing = hr_controls.grid_dir;
        if ((!x && y > 0 && hero.y + hero.h > world_height - HR_GRID) || (!x && y < 0 && hero.y < HR_GRID)) {
            hr_controls.grid_dir = 0;
            hero.vx = hero.vy = 0;
            hero.hits = y > 0 ? HR_FLOOR : HR_CEILING;
            return;
        }
        hr_controls.grid_left = HR_GRID;
#ifdef HR_STUDIO_GRID_SPEED
        hr_controls.grid_fraction = 0;
#endif
    }
    facing = hr_controls.grid_dir;
    x = (facing == J_RIGHT) - (facing == J_LEFT);
    y = (facing == J_DOWN) - (facing == J_UP);
#ifdef HR_STUDIO_GRID_SPEED
    /* Count distance along the grid edge separately from pixels crossed.
       Negative motion crosses its first pixel as soon as the tip leaves
       the origin. Its last fraction must still finish before turning. */
    uint8_t old = hr_controls.grid_fraction;
    uint16_t distance = old + (uint16_t)HR_STUDIO_GRID_SPEED;
    uint8_t left = hr_controls.grid_left;
    uint8_t step = distance >> 5;
    if (step > left) step = left;
    left -= step;
    uint8_t part = left ? distance & 31 : 0;
    uint8_t backwards = x < 0 || y < 0;
    if (backwards) {
        if (part) ++step;
        if (old) {
            --step;
            --hr_controls.grid_left;
        }
    }
    hero.xs = hero.ys = 0;
#else
    uint8_t step = (HR_SPEED + 15) >> 4;
    if (step > hr_controls.grid_left) step = hr_controls.grid_left;
#endif
    int8_t dx = grid_delta(x, step), dy = grid_delta(y, step);
    hero.vx = dx * 16;
    hero.vy = dy * 16;
    if (!step) hero.hits = 0;
#ifdef HR_FLAT_GRID
    else if (!grid_step(dx, dy)) hr_move(&hero);
#else
    else hr_move(&hero);
#endif
#if HR_GRID_DELAY && HR_HAS_PUSH_DELAY
    /* Start the repeat timer on the first moving tick. During windup
       sample the pad every tick so releasing still cancels the push. */
    if (hero.hits && hr_controls.push_held)
        hr_controls.grid_input.repeat = hr_controls.grid_input.wait = 0;
#endif
#ifdef HR_STUDIO_GRID_SPEED
    hr_controls.grid_left = hero.hits ? 0 : left;
    hr_controls.grid_fraction = hero.hits ? 0 : part;
    if (!hero.hits && part) {
        uint8_t sub = (backwards ? 32 - part : part) >> 1;
        if (x) hero.xs = sub;
        else hero.ys = sub;
    }
#else
    hr_controls.grid_left = hero.hits ? 0 : hr_controls.grid_left - step;
#endif
}
