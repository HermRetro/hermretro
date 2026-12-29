/* Imported state overrides follow the same transitions as motion callbacks,
   including a scripted change or the last update of a dash. */
#ifdef HR_STUDIO_POSES
#define HR_POSE_ACTIVE(state, flag) (motion_state == HR_MOTION_##state)
#else
#define HR_POSE_ACTIVE(state, flag) (flag)
#endif

#if defined(HR_STUDIO_PLATFORM) && defined(HR_CLIP_JUMP) && !defined(HR_STUDIO_POSES)
#define HR_PLATFORM_AIR_TRACK
#endif

#if defined(HR_CLIP_WALK) || defined(HR_CLIP_RUN)
static inline uint8_t hr_walk_pose(void) {
#ifdef HR_STUDIO_ADVENTURE
    /* Adventure chooses a walking pose from the pad even when an
       obstacle cancels velocity, then idles as soon as it is released. */
    if (hr_mode[stage] == CONTROL_TOPDOWN) return held & (J_UP | J_DOWN | J_LEFT | J_RIGHT);
#endif
    return hero.vx || hero.vy;
}
#endif

static uint8_t player_clip(void) {
#if defined(HR_MOTION_EVENTS) && defined(HR_CLIP_BLANK)
    if (motion_state == HR_MOTION_BLANK) return HR_CLIP_BLANK;
#endif
#if defined(HR_MOTION_EVENTS) && defined(HR_CLIP_KNOCKBACK)
    if (motion_state == HR_MOTION_KNOCKBACK) return HR_CLIP_KNOCKBACK;
#endif
#ifdef HR_CLIP_HURT
    if (hero.hurt) return HR_CLIP_HURT;
#endif
#if defined(HR_USE_combat) && defined(HR_CLIP_ATTACK)
    if ((hero.windup || hero.cooldown || hero.active) && hero.clip == HR_CLIP_ATTACK) return 0;
#endif
#ifdef HR_CLIP_DASH
    if (HR_POSE_ACTIVE(DASH, dashing)) return HR_CLIP_DASH;
#endif
#ifdef HR_CLIP_HANG
    if (hanging) return HR_CLIP_HANG;
#endif
#ifdef HR_CLIP_FLOAT
    if (HR_POSE_ACTIVE(FLOAT, hr_controls.floating)) return HR_CLIP_FLOAT;
#endif
#if defined(HR_CLIP_PUSH) && (HR_HAS_PUSH_DELAY || defined(HR_STUDIO_POSES))
    if (HR_POSE_ACTIVE(PUSH, hr_controls.push_held)) return HR_CLIP_PUSH;
#endif
#ifdef HR_CLIP_SLIDE
    if (HR_POSE_ACTIVE(WALL, sliding)) return HR_CLIP_SLIDE;
#endif
#ifdef HR_CLIP_CLIMB
    if (HR_POSE_ACTIVE(LADDER, on_ladder)) return HR_CLIP_CLIMB;
#endif
#ifdef HR_CLIP_SWIM
    if (in_water) return HR_CLIP_SWIM;
#endif
#ifdef HR_PLATFORM_AIR_TRACK
    /* Studio holds one directional air track from launch through the
       landing step. An explicit controller state still selects its own clip. */
    if (hr_mode[stage] == CONTROL_PLATFORMER && (!grounded || dashing)) return HR_CLIP_JUMP;
#else
#ifdef HR_CLIP_JUMP
    if (HR_POSE_ACTIVE(JUMP, hero.vy < 0)) return HR_CLIP_JUMP;
#endif
#ifdef HR_CLIP_FALL
    if (HR_POSE_ACTIVE(FALL, hero.vy > 0)) return HR_CLIP_FALL;
#endif
#endif
#ifdef HR_CLIP_WALK
#ifdef HR_CLIP_RUN
    if (HR_POSE_ACTIVE(RUN, hr_controls.running && hr_walk_pose())) return HR_CLIP_RUN;
#endif
    if (hr_walk_pose()) return HR_CLIP_WALK;
#elif defined(HR_CLIP_RUN)
    if (hr_walk_pose()) return HR_CLIP_RUN;
#endif
#ifdef HR_CLIP_IDLE
    return HR_CLIP_IDLE;
#else
    return 0;
#endif
}

#undef HR_POSE_ACTIVE

static void pose(void) {
    hero.flip = (hero.dir < 0 ? S_FLIPX : 0) | (inverted ? S_FLIPY : 0);
    uint8_t next = player_clip();
    if (next) HR_CLIP(&hero, next);
}
