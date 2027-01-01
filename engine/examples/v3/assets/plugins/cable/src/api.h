#define CABLE_OFF 0
#define CABLE_JOIN 1
#define CABLE_HOST 2
#define CABLE_IDLE 0
#define CABLE_BUSY 1
#define CABLE_RECEIVED 2
#define CABLE_TIMEOUT 3
#define CABLE_INVALID 4
#define CABLE_MISMATCH 5

extern uint8_t cable_role, cable_state;
void hr_cable_open(uint8_t role) BANKED;
uint8_t hr_cable_begin(uint8_t packet) BANKED;
