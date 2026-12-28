#define HR_POINT_TEST 0
#define HR_POINT_ENTER 1
#define HR_POINT_LEAVE 2
#define HR_POINT_PRESS 3
#define HR_POINT_CANCEL 4
extern uint8_t pointer_focus;
uint8_t hr_focus(uint8_t id) BANKED;
void hr_pointer_step(void) BANKED;
uint8_t hr_pointer_event(uint8_t id, uint8_t event) BANKED;
