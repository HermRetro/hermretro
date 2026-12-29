extern int16_t scroll_x, scroll_y;
extern uint8_t scroll_wait, scroll_end, scroll_paused, scroll_wall;
#define HR_SCROLL_FACING (hrp_shooter_direction == 0 ? J_RIGHT : hrp_shooter_direction == 1 ? J_LEFT : \
                          hrp_shooter_direction == 2 ? J_DOWN : J_UP)
#if hrp_shooter_follow_arrival
extern uint8_t scroll_heading;
#endif
void hr_shooter_step(void) BANKED;
