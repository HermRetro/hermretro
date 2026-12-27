extern uint8_t transition_phase, transition_light;
void HR(palette)(uint8_t first, uint8_t count, const uint16_t *values) NONBANKED;
void HR(begin)(void) BANKED;
void hr_change_room(void) BANKED;
