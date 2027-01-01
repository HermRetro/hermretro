/* Positions in pixels, velocity in sixteenths of a pixel per update. */
typedef struct {
    int16_t x, y;
    uint8_t kind, role, ai, pose, w, h, health, damage, speed, distance, delay;
    int8_t dir;
    uint8_t flags;
#ifdef HR_USE_waves
    uint8_t wave;
#endif
} hr_spawn_t;

typedef struct {
    int16_t x, y, start_x, start_y, vx, vy, target_x, target_y;
#ifdef HR_USE_contact
    int16_t old_x, old_y;
#endif
    uint16_t id;
    uint8_t kind, role, ai, pose, w, h, health, damage, speed, distance, delay;
    int8_t dir;
    uint8_t persistent, enabled, awake, xs, ys, hits, hurt, timer, state;
    uint8_t clip, frame, clock, flip, cooldown, phase, hidden, max_health, alert;
#ifdef HR_PLAYBACK
    uint8_t play, period;
#endif
#ifdef HR_RESIZABLE
    int16_t box_dx, box_dy;
#endif
#ifdef HR_REACTIONS
    uint8_t base_ai;
#endif
#ifdef HR_REACTION_TIMERS
    uint8_t reaction;
#if HR_REACTION_TIMERS
    uint8_t reaction_ticks[HR_REACTION_TIMERS];
#endif
#endif
#ifdef HR_HEARING
    int16_t heard_x, heard_y;
    uint8_t heard;
#endif
#ifdef HR_USE_waves
    uint8_t wave;
#endif
#ifdef HR_USE_combat
    uint8_t condition, duration, windup, active, power;
#endif
    uint8_t ignore;
#ifdef HR_CUSTOM_RECOVERY
    uint8_t recoil_at;
#endif
#ifdef HR_ACTOR_SURFACES
    uint8_t surface;
#endif
} hr_actor_t;

#ifdef HR_ACTOR_SURFACES
#define HR_SOLID_ACTOR(a) ((a)->surface & HR_SURFACE_SOLID)
#define HR_PLATFORM_ACTOR(a) ((a)->role == ROLE_PLATFORM || ((a)->surface & (HR_SURFACE_PLATFORM | HR_SURFACE_SOLID)))
#else
#define HR_SOLID_ACTOR(a) 0
#define HR_PLATFORM_ACTOR(a) ((a)->role == ROLE_PLATFORM)
#endif

#ifdef HR_RESIZABLE
#define HR_BOX_X(a) ((a)->box_dx)
#define HR_BOX_Y(a) ((a)->box_dy)
#define HR_SHEET_BODY(a,x,y,w,h) hr_resize_actor(a,x,y,w,h,0)
uint8_t hr_resize_actor(hr_actor_t *a, int16_t dx, int16_t dy, int16_t w, int16_t h, uint8_t clear) BANKED;
#else
#define HR_BOX_X(a) 0
#define HR_BOX_Y(a) 0
#define HR_SHEET_BODY(a,x,y,w,h) ((void)0)
#endif
#define HR_ANCHOR_X(a) ((a)->x - HR_BOX_X(a))
#define HR_ANCHOR_Y(a) ((a)->y - HR_BOX_Y(a))

#ifdef HR_CUSTOM_RECOVERY
#define HR_RECOILING(a) ((a)->recoil_at && (a)->hurt >= (a)->recoil_at)
#else
#define HR_RECOILING(a) ((a)->hurt >= 30)
#endif

/* Zero-initialized slots participate in both kinds of collision. The arrival
   latch is independent of script-controlled collision filters. */
#define HR_IGNORE_WORLD 1
#define HR_IGNORE_ACTORS 2
#define HR_ARRIVING 4
#ifdef HR_PINNED
#define HR_ON_SCREEN(a) ((a)->ignore & HR_PINNED)
#else
#define HR_ON_SCREEN(a) 0
#endif
#define HR_SCROLL_X(a) (HR_ON_SCREEN(a) ? 0 : camera_x)
#define HR_SCROLL_Y(a) (HR_ON_SCREEN(a) ? 0 : camera_y)
#define HR_WORLD_BODY(a) (!((a)->ignore & HR_IGNORE_WORLD))
#define HR_CONTACT_BODY(a) (!((a)->ignore & HR_IGNORE_ACTORS))
void hr_collisions(hr_actor_t *a, uint8_t world, uint8_t contacts) BANKED;

extern hr_actor_t actors[HR_CAPACITY];
extern uint8_t actor_count;
extern uint8_t collected[(HR_PLACEMENTS + 7) / 8];
extern uint8_t won, lost, retries, checkpoint, refused;
extern int16_t checkpoint_x, checkpoint_y;
void hr_move(hr_actor_t *a) BANKED;
uint8_t hr_terrain_clear(int16_t x, int16_t y, uint8_t w, uint8_t h) BANKED;
uint8_t hr_clear(hr_actor_t *a, int16_t x, int16_t y) BANKED;
uint8_t hr_begin_push(hr_actor_t *box, int8_t dx, int8_t dy) BANKED;
uint8_t hr_slide(hr_actor_t *a, int16_t dx, int16_t dy) BANKED;
#ifdef HR_HAS_PLATFORM
void hr_carry_rider(hr_actor_t *a, int16_t x, int16_t y) BANKED;
#endif
void hr_place(void) BANKED;
void hr_touch(hr_actor_t *other) BANKED;
void hr_take(hr_actor_t *a) BANKED;
void hr_retry(void) BANKED;
void hr_restart(void) BANKED;
void hr_commit_reset(void) BANKED;
#if hrp_transition_retries
void hr_cancel_reset(void) BANKED;
#endif
void hr_hit(hr_actor_t *a, uint8_t damage) BANKED;
void hr_follow(int16_t x, int16_t y) BANKED;
void hr_shake(uint8_t frames, uint8_t amount) BANKED;
#define HR_CAMERA_X 1
#define HR_CAMERA_Y 2
#define HR_CAMERA_XY 3
void hr_shake_axes(uint16_t frames, uint8_t amount, uint8_t axes) BANKED;
typedef struct {
    int16_t base_x, base_y;
    uint16_t shake_time;
    uint8_t shake_range, noise, shake_axes;
} hr_camera_t;
extern hr_camera_t hr_lens;
extern uint8_t camera_locked;
extern int16_t focus_x, focus_y;
void hr_track(void) BANKED;
void hr_frame_camera(int16_t x, int16_t y) BANKED;
uint8_t hr_spawn(uint8_t kind, int16_t x, int16_t y, uint8_t pose) BANKED;

#define HR_LEFT 1
#define HR_RIGHT 2
#define HR_CEILING 4
#define HR_FLOOR 8
#define HR_CLIP(a, label)                                                                                    \
    do {                                                                                                     \
        if ((a)->clip != (label)) {                                                                          \
            (a)->clip = (label);                                                                             \
            (a)->clock = (a)->frame = 0;                                                                     \
        }                                                                                                    \
    } while (0)
#define HR_OVERLAP(a, b)                                                                                     \
    ((a)->x < (b)->x + (b)->w && (a)->x + (a)->w > (b)->x && (a)->y < (b)->y + (b)->h &&                     \
     (a)->y + (a)->h > (b)->y)
