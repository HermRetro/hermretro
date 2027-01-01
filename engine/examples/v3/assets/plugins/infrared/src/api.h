extern uint8_t ir_seen, ir_events;
extern volatile uint8_t ir_active, ir_listening;
uint8_t hr_ir_pulse(void) BANKED;
void hr_ir_listen(uint8_t on) BANKED;
void hr_ir_off(void) BANKED;
