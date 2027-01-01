/* Keep the direction and stride selected when the controller enters a dash.
   A wall-crossing dash still needs a clear landing in the current room. */
#ifdef HR_STUDIO_DASH
#ifdef HR_LIVE_DASH_MASK
static uint8_t dash_landing(uint8_t dir, int16_t distance) {
    if (HR_DASH_MASK & 16) return 1;
#if HR_HAS_DASH_GRAVITY
    if (HR_DASH_GRAVITY) return 0;
#endif
    int16_t x = hero.xs * 2 + gs_half_x;
    int16_t y = hero.ys * 2 + gs_half_y;
    if (dir == J_LEFT) x -= distance;
    if (dir == J_RIGHT) x += distance;
    if (dir == J_UP) y -= distance;
    if (dir == J_DOWN) y += distance;
    return hr_terrain_clear(hero.x + (x >> 5), hero.y + (y >> 5), hero.w, hero.h);
}
#endif

static uint8_t studio_dash(void) {
    uint8_t dir = gs_dash_pending ? gs_dash_pending : facing;
    gs_dash_pending = 0;
    int16_t distance = 0;
#ifdef HR_STUDIO_PLATFORM_DASH
    if (hr_mode[stage] == CONTROL_PLATFORMER) {
        distance = gs_plat_dash_dist;
        dir = hero.dir < 0 ? J_LEFT : J_RIGHT;
    }
#endif
#ifdef HR_STUDIO_ADVENTURE_DASH
    if (hr_mode[stage] == CONTROL_TOPDOWN) distance = gs_adv_dash_dist;
#endif
    if (distance <= 0 || !dashing) return 0;
    gs_dash_stride = distance / dashing;
    if (gs_dash_stride > 1024) gs_dash_stride = 1024;
#ifdef HR_LIVE_DASH_MASK
    if (!dash_landing(dir, gs_dash_stride * dashing)) return 0;
#endif
    hr_controls.dash_dir = dir;
    uint16_t wait = (uint16_t)HR_DASH_WAIT + dashing;
    hr_controls.wait_dash = wait > 255 ? 255 : wait;
    return 1;
}
#endif
