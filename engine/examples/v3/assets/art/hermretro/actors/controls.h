/* Private controller memory. Keep held-object, jump and steering state
   together so retries and time reversal reset the same data. */
#if HR_GRID_DELAY || HR_TURN_BUFFER
typedef struct {
    uint8_t next, expires, repeat, wait;
} hr_grid_input_t;
#endif

typedef struct {
    uint8_t wait_dash, grid_left, grid_dir, dash_dir, steering;
    uint8_t grace, buffer, rising, kick;
    int8_t launch, lip;
    int16_t old_x, old_y;
    uint8_t pulling, distance_left;
    int8_t flight_x, flight_y;
    uint8_t running, floating, wall_jumps, hold_left, dropping, on_platform;
#if HR_PUSH_DELAY
    uint8_t push_target, push_dir, push_wait, push_held;
#endif
#if HR_GRID_DELAY || HR_TURN_BUFFER
    hr_grid_input_t grid_input;
#endif
} hr_controls_t;
extern hr_controls_t hr_controls;
#if HR_DROP_JUMP
#define HR_DROP_ACTIVE ((held & HR_DROP_BUTTON) && (pressed & HR_JUMP_BUTTON))
#else
#define HR_DROP_ACTIVE (held & HR_DROP_BUTTON)
#endif
