/* Studio integrates velocity as a signed word before applying its high byte
   to movement. Rounding a rate first would lose slow starts and turns. */
#if defined(HR_STUDIO_PLATFORM) || defined(HR_STUDIO_ADVENTURE)
static int16_t slow_down(int16_t value, int16_t rate) {
    if (value > rate) return value - rate;
    if (value < -rate) return value + rate;
    return 0;
}
#endif

#ifdef HR_STUDIO_ADVENTURE
static int16_t adventure_axis(int16_t value, int8_t direction, uint8_t diagonal) {
    int16_t limit = hr_controls.running ? HR_ADV_RUN_VEL : HR_ADV_WALK_VEL;
    if (!direction) {
        if (value > limit) value = limit;
        if (value < -limit) value = -limit;
        return slow_down(value, HR_ADV_DEC);
    }
    int16_t target = direction < 0 ? -limit : limit;
    if (diagonal) target = (target >> 1) + (target >> 2);
    int16_t rate = hr_controls.running ? HR_ADV_RUN_ACC : HR_ADV_WALK_ACC;
    if ((value < 0 && target > 0) || (value > 0 && target < 0)) rate = HR_ADV_TURN_ACC;
    /* The diagonal target steers the velocity. Only the axial maximum
       clamps it. This matters when the rate does not divide the target. */
    if (value < target) value = value > limit - rate ? limit : value + rate;
    else if (value > target) value = value < rate - limit ? -limit : value - rate;
    if (value > limit) return limit;
    if (value < -limit) return -limit;
    return value;
}

#ifdef HR_STUDIO_SOLID_CONTACT
/* Studio keeps the impact velocity for one update. The next input is
   accelerated first, then constrained by the solid actor's displacement. */
static void adventure_contact(void) {
    uint8_t slot = hr_controls.touch_slot;
    if (!slot || slot >= actor_count || !HR_CONTACT_BODY(&hero)) return;
    hr_actor_t *b = actors + slot;
    if (!b->enabled || !b->awake || !HR_CONTACT_BODY(b) || !HR_SOLID_ACTOR(b)) return;
    uint8_t side = hr_controls.touch_side;
    uint8_t horizontal = side & (HR_LEFT | HR_RIGHT);
    int16_t at = hr_controls.touch_at;
    /* A scripted warp can separate the two before control returns. */
    if (horizontal) {
        if (hero.x != (side == HR_RIGHT ? at - hero.w : at + b->w)) return;
    } else if (hero.y != (side == HR_FLOOR ? at - hero.h : at + b->h)) return;
    /* The source compares displacement in 32nds, then uses the low
       byte as the high byte of the signed velocity word. */
    int16_t distance = (uint16_t)((horizontal ? b->x : b->y) - at) << 5;
    int16_t speed = (uint16_t)distance << 8;
    int16_t *v = horizontal ? &gs_adv_vel_x : &gs_adv_vel_y;
    if (side & (HR_FLOOR | HR_RIGHT)) {
        if (distance < *v) *v = speed < 0 ? speed : 0;
    } else if (distance > *v) *v = speed > 0 ? speed : 0;
}
#endif

static void adventure_walk(int8_t x, int8_t y) {
    uint8_t diagonal = x && y;
    gs_adv_vel_x = adventure_axis(velocity_word(gs_adv_vel_x, hero.vx), x, diagonal);
    gs_adv_vel_y = adventure_axis(velocity_word(gs_adv_vel_y, hero.vy), y, diagonal);
#ifdef HR_STUDIO_SOLID_CONTACT
    adventure_contact();
#endif
    hero.vx = gs_adv_vel_x >> 8;
    hero.vy = gs_adv_vel_y >> 8;
}
#endif

#ifdef HR_STUDIO_PLATFORM
static int16_t platform_axis(int16_t value, int8_t x) {
    if (!grounded && !HR_AIR_CONTROL) return value;
    if (x && ((x < 0 && value > 0) || (x > 0 && value < 0))) {
#ifdef HR_RUN_STAGE
        HR_RUN_STAGE = 255;
#endif
        return slow_down(value, HR_PLAT_TURN_ACC);
    }
    int16_t limit = hr_controls.running ? HR_PLAT_RUN_VEL : HR_PLAT_WALK_VEL;
    if (!x || value > limit || value < -limit)
        return slow_down(value, grounded ? HR_PLAT_DEC : HR_PLAT_AIR_DEC);
    int16_t speed = x < 0 ? -value : value;
    int16_t rate = HR_PLAT_WALK_ACC;
    if (hr_controls.running) {
#ifdef HR_RUN_STAGE
        HR_RUN_STAGE = 3;
#endif
        rate = HR_PLAT_RUN_ACC;
#if HR_HAS_RUN_RAMP
        if (HR_RUN_RAMP == 2) return x < 0 ? -limit : limit;
        if (HR_RUN_RAMP == 1 && speed < limit) {
            uint8_t walking = speed < HR_PLAT_WALK_VEL;
            if (walking) rate = HR_PLAT_WALK_ACC;
#ifdef HR_RUN_STAGE
            HR_RUN_STAGE = walking ? 1 : 2;
#endif
        }
#endif
    }
    speed = speed > limit - rate ? limit : speed + rate;
    if (speed < HR_PLAT_MIN_VEL) speed = HR_PLAT_MIN_VEL < limit ? HR_PLAT_MIN_VEL : limit;
    return x < 0 ? -speed : speed;
}

static void platform_walk(int8_t x) {
#ifdef HR_STUDIO_WALL_JUMP
    if (hr_controls.kick) {
        --hr_controls.kick;
        return;
    }
#endif
    gs_plat_vel_x = platform_axis(velocity_word(gs_plat_vel_x, hero.vx), x);
    hero.vx = gs_plat_vel_x >> 8;
}
#endif
