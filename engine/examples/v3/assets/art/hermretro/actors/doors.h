/* Roll back the axis that crossed a closed door. Someone already inside
 * (e.g. a door relocked on the player) must still be allowed to leave. */
static void hr_stop_at_door(const hr_actor_t *door) {
    if (hero.old_x + hero.w <= door->x || hero.old_x >= door->x + door->w) {
        hero.x = hero.old_x;
        hero.vx = 0;
        hero.xs = 0;
    } else if (hero.old_y + hero.h <= door->y || hero.old_y >= door->y + door->h) {
        hero.y = hero.old_y;
        hero.vy = 0;
        hero.ys = 0;
    } else
        return;
#ifdef HR_MODE_GRID
    hr_controls.grid_left = hr_controls.grid_dir = 0;
#if HR_GRID_DELAY
    /* No step took place. Keep a held direction in contact with the lock. */
    hr_controls.grid_input.wait = 0;
#endif
#endif
}
