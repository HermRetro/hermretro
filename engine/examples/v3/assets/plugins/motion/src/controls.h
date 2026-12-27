/* Movement uses sixteenths for velocity and whole pixels for collision. */
static int16_t approach(int16_t value, int16_t target, int16_t step) {
    if (target - value > step) return value + step;
    if (value - target > step) return value - step;
    return target;
}

void HR(platform)(int8_t y, uint16_t terrain, uint16_t under) BANKED;
void HR(reset_jump)(void) BANKED;
void HR(reset_steering)(void) BANKED;
void HR(steer)(int8_t x, uint16_t terrain) BANKED;
void HR(attract)(int8_t x, int8_t y) BANKED;
void HR(objects)(void) BANKED;
uint8_t HR(interact)(int8_t x, int8_t y) BANKED;
