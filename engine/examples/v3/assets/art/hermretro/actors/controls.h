/* Private controller memory. Keep held-object, jump and steering state
   together so retries and time reversal reset the same data. */
#if HR_GRID_DELAY || HR_TURN_BUFFER
typedef struct {
    uint8_t next, expires, repeat, wait;
} hr_grid_input_t;
#endif

typedef struct {
#if HR_HAS_DASH_TAP
    uint8_t tap_dir, tap_left;
#endif
#if HR_DASH_SAMPLE
    uint8_t dash_frame;
#endif
    uint8_t wait_dash, grid_left, grid_dir, dash_dir, steering;
#ifdef HR_STUDIO_GRID_SPEED
    uint8_t grid_fraction;
#endif
#ifdef HR_STUDIO_POINTER_SPEED
    uint8_t pointer_half_x, pointer_half_y;
#endif
    uint8_t grace, buffer, rising, kick;
    int8_t launch, lip;
    int16_t old_x, old_y;
    uint8_t pulling, distance_left;
    int8_t flight_x, flight_y;
    uint8_t running, floating, wall_jumps, hold_left, dropping, on_platform;
#if HR_AXIS_PRIORITY
    uint8_t horizontal;
#endif
#ifdef HR_STUDIO_SOLID_CONTACT
    uint8_t touch_slot, touch_side;
    int16_t touch_at;
#endif
#if HR_HAS_PUSH_DELAY
    uint8_t push_target, push_dir, push_wait, push_held;
#elif HR_GRID_DELAY
    uint8_t push_target;
#endif
#if HR_GRID_DELAY || HR_TURN_BUFFER
    hr_grid_input_t grid_input;
#endif
} hr_controls_t;
extern hr_controls_t hr_controls;
#ifdef HR_DROP_CHORD
#define HR_DROP_INPUT ((held & HR_DROP_BUTTON) && (held & HR_DROP_CHORD) && \
                       (HR_DROP_EDGE == 1 || (pressed & (HR_DROP_BUTTON | HR_DROP_CHORD))))
#elif HR_DROP_JUMP && HR_DROP_EDGE == 1
#define HR_DROP_INPUT ((held & HR_DROP_BUTTON) && (held & HR_JUMP_BUTTON))
#elif HR_DROP_JUMP && HR_DROP_EDGE == 2
#define HR_DROP_INPUT ((held & HR_DROP_BUTTON) && (held & HR_JUMP_BUTTON) && (pressed & (HR_DROP_BUTTON | HR_JUMP_BUTTON)))
#elif HR_DROP_JUMP
#define HR_DROP_INPUT ((held & HR_DROP_BUTTON) && (pressed & HR_JUMP_BUTTON))
#elif HR_DROP_EDGE == 2
#define HR_DROP_INPUT (pressed & HR_DROP_BUTTON)
#else
#define HR_DROP_INPUT (held & HR_DROP_BUTTON)
#endif
#ifdef HR_LIVE_DROP_ENABLED
#define HR_DROP_ACTIVE (HR_DROP_ENABLED && HR_DROP_INPUT)
#else
#define HR_DROP_ACTIVE HR_DROP_INPUT
#endif
#ifdef HR_LIVE_DASH_MASK
#define HR_DASH_IGNORES(bit) (hr_controls.dash_frame && !(HR_DASH_MASK & (bit)))
#endif
