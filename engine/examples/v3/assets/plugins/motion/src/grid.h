/* A square body sweeps its old cell and exactly one destination. Check
   the whole destination before the first pixel, then again during travel
   in case a mechanism changes it. Irregular bodies, moving platforms and
   one-way terrain use the general pixel solver. */
#if !defined(HR_HAS_PLATFORM) && !defined(HR_TERRAIN_LEDGE) && !defined(HR_SLOPES)
#define HR_FLAT_GRID
static uint8_t grid_step(int8_t dx, int8_t dy, uint8_t step) {
    if (hero.w != HR_GRID || hero.h != HR_GRID) return 0;
    hr_actor_t *lead = &hero;
#ifdef HR_HAS_CRATE
    if (abilities & ABILITY_PUSH) {
        int16_t x = hero.x + dx * HR_GRID, y = hero.y + dy * HR_GRID;
        hr_actor_t *box = actors + 1;
        for (uint8_t i = 1; i < actor_count; ++i, ++box) {
            if (!box->enabled || box->role != ROLE_CRATE || box->x != x || box->y != y || i == carrying)
                continue;
            if (box->w != HR_GRID || box->h != HR_GRID || i == thrown) return 0;
            lead = box;
            break;
        }
    }
#endif
    if (!hr_clear(lead, lead->x + dx * hr_controls.grid_left, lead->y + dy * hr_controls.grid_left)) {
        hero.vx = hero.vy = 0;
        hero.hits = dx < 0 ? HR_LEFT : dx > 0 ? HR_RIGHT : dy < 0 ? HR_CEILING : HR_FLOOR;
        return 1;
    }
    hero.hits = 0;
    hero.x += dx * step;
    hero.y += dy * step;
#ifdef HR_HAS_CRATE
    if (lead != &hero) {
        lead->x += dx * step;
        lead->y += dy * step;
    }
#endif
    return 1;
}
#endif

static void grid(int8_t x, int8_t y) {
    if (!hr_controls.grid_left) {
        if (hr_controls.grid_dir && !hero.hits &&
            (hr_at(hero.x + (hero.w >> 1), hero.y + (hero.h >> 1)) & MAT_ICE)) {
            x = (hr_controls.grid_dir == J_RIGHT) - (hr_controls.grid_dir == J_LEFT);
            y = (hr_controls.grid_dir == J_DOWN) - (hr_controls.grid_dir == J_UP);
        }
        if (!x && !y) {
            hero.vx = hero.vy = 0;
            return;
        }
        hr_controls.grid_dir = x ? (x > 0 ? J_RIGHT : J_LEFT) : (y > 0 ? J_DOWN : J_UP);
        facing = hr_controls.grid_dir;
        if ((!x && y > 0 && hero.y + hero.h > world_height - HR_GRID) || (!x && y < 0 && hero.y < HR_GRID)) {
            hr_controls.grid_dir = 0;
            return;
        }
        hr_controls.grid_left = HR_GRID;
    }
    uint8_t step = (HR_SPEED + 15) >> 4;
    if (step > hr_controls.grid_left) step = hr_controls.grid_left;
    facing = hr_controls.grid_dir;
    x = (facing == J_RIGHT) - (facing == J_LEFT);
    y = (facing == J_DOWN) - (facing == J_UP);
    hero.vx = x * (step << 4);
    hero.vy = y * (step << 4);
#ifdef HR_FLAT_GRID
    if (!grid_step(x, y, step))
#endif
        hr_move(&hero);
    hr_controls.grid_left = hero.hits ? 0 : hr_controls.grid_left - step;
}
