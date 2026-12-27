uint8_t camera_locked;
int16_t focus_x, focus_y;
static int16_t base_x, base_y;
static uint8_t shake_time, shake_range;

void hr_follow(int16_t x, int16_t y) BANKED {
    camera_locked = 1;
    focus_x = x;
    focus_y = y;
}
void hr_frame_camera(int16_t x, int16_t y) BANKED {
    hr_follow(x, y);
    camera_x = base_x = x - 80;
    camera_y = base_y = y - 72;
}

void hr_track(void) BANKED {
    camera_locked = 0;
}
void hr_shake(uint8_t frames, uint8_t amount) BANKED {
    shake_time = frames;
    shake_range = amount > 24 ? 24 : amount;
}

static int16_t approach(int16_t current, int16_t target, uint8_t dead) {
    int16_t d = target - current;
    if (d > dead)
        d -= dead;
    else if (d < -(int16_t)dead)
        d += dead;
    else
        return current;
    if (d > 0) return current + 1 + (d - 1) / HR(smooth);
    return current - 1 + (d + 1) / HR(smooth);
}

static void aim(void) {
    if (!camera_locked) {
        focus_x = actors[0].x + (actors[0].w >> 1) + (actors[0].dir < 0 ? -HR(lead) : HR(lead));
        focus_y = actors[0].y + (actors[0].h >> 1);
    }
}

void HR(enter)(void) BANKED {
    camera_locked = shake_time = 0;
    aim();
    base_x = focus_x - 80;
    base_y = focus_y - 72;
    camera_x = base_x;
    camera_y = base_y;
}
void HR(camera)(void) BANKED {
    aim();
    camera_x = base_x = approach(base_x, focus_x - 80, HR(dead_x));
    camera_y = base_y = approach(base_y, focus_y - 72, HR(dead_y));
    if (shake_time) {
        --shake_time;
        camera_x += (int16_t)hr_random(shake_range * 2 + 1) - shake_range;
        camera_y += (int16_t)hr_random(shake_range * 2 + 1) - shake_range;
    }
}
