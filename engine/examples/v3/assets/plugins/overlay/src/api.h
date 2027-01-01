typedef struct {
    uint8_t x, y, cutoff, from_x, from_y, to_x, to_y, frame, duration, rate;
} hr_overlay_t;
extern hr_overlay_t hr_overlay_state;
void hr_overlay(uint8_t x, uint8_t y) BANKED;
void hr_overlay_slide(uint8_t x, uint8_t y, uint8_t frames) BANKED;
void hr_overlay_move(uint8_t x, uint8_t y, uint8_t speed) BANKED;
#define HR_OVERLAY_MOVING (hr_overlay_state.duration || hr_overlay_state.rate)
void hr_overlay_cutoff(uint8_t line) BANKED;
void hr_overlay_layout(void) BANKED;
