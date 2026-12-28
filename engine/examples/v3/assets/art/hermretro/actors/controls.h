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
#if HR_GRID_DELAY || HR_TURN_BUFFER
    hr_grid_input_t grid_input;
#endif
} hr_controls_t;
extern hr_controls_t hr_controls;
