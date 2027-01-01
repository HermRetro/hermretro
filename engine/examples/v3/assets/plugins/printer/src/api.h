#define PRINT_IDLE 0
#define PRINT_BUSY 1
#define PRINT_DONE 2
#define PRINT_MISSING 3
#define PRINT_ERROR 4
#define PRINT_TIMEOUT 5
#define PRINT_CANCELLED 6

extern uint8_t print_state, print_status, print_strips;
uint8_t hr_print(uint8_t id) BANKED;
void hr_cancel_print(void) BANKED;
