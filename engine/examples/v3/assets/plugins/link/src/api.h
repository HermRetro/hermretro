#define LINK_GUEST 0
#define LINK_HOST 1
#define LINK_IDLE 0
#define LINK_BUSY 1
#define LINK_RECEIVED 2
#define LINK_TIMEOUT 3
#define LINK_INVALID 4
#define LINK_MISMATCH 5

extern uint8_t link_state;
extern uint16_t link_value;
uint8_t hr_exchange(uint8_t host, uint8_t channel, uint16_t value) BANKED;
void hr_link_cancel(void) BANKED;
