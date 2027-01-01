/* Movement uses sixteenths for velocity and whole pixels for collision. */
static int16_t approach(int16_t value, int16_t target, int16_t step) {
    if (target - value > step) return value + step;
    if (value - target > step) return value - step;
    return target;
}

#ifdef HR_STUDIO_PLATFORM
enum { STUDIO_JUMP_NONE, STUDIO_JUMP_GROUND, STUDIO_JUMP_AIR, STUDIO_JUMP_RISING, STUDIO_JUMP_AFTER_MOVE };
#endif

#ifdef HR_STUDIO_MOTION
static int16_t velocity_word(int16_t stored, int16_t current) {
    /* A collision, warp or other controller can replace the visible speed. */
    return (stored >> 8) == current ? stored : (int16_t)((uint16_t)current << 8);
}
#endif

void HR(platform)(int8_t y, uint16_t terrain, uint16_t under) BANKED;
void HR(reset_jump)(void) BANKED;
void HR(reset_steering)(void) BANKED;
void HR(steer)(int8_t x, uint16_t terrain) BANKED;
void HR(attract)(int8_t x, int8_t y) BANKED;
void HR(objects)(void) BANKED;
uint8_t HR(interact)(int8_t x, int8_t y) BANKED;
