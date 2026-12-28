uint8_t camera_locked;
int16_t focus_x, focus_y;
hr_camera_t hr_lens = {0, 0, 0, 0, 137};

/* Keep the smoothing origin in the room. The streamer also clamps
   arbitrary positions from games with their own camera code. */
static int16_t clamp_axis(int16_t position, int16_t extent) {
    if (position < 0 || extent < 0) return 0;
    return position > extent ? extent : position;
}

static void center_on(int16_t x, int16_t y) {
    hr_lens.base_x = camera_x = clamp_axis(x, world_width - 160);
    hr_lens.base_y = camera_y = clamp_axis(y, world_height - 144);
}

/* Cosmetic noise must never consume a gameplay random number. */
static int8_t jitter(void) {
    hr_lens.noise = (uint8_t)(hr_lens.noise * 65u + 17u);
    return (int8_t)(((uint16_t)hr_lens.noise * (hr_lens.shake_range * 2 + 1)) >> 8) - hr_lens.shake_range;
}

void hr_follow(int16_t x, int16_t y) BANKED {
    camera_locked = 1;
    focus_x = x;
    focus_y = y;
}
void hr_frame_camera(int16_t x, int16_t y) BANKED {
    hr_follow(x, y);
    center_on(x - 80, y - 72);
}

void hr_track(void) BANKED {
    camera_locked = 0;
}
void hr_shake(uint8_t frames, uint8_t amount) BANKED {
    hr_lens.shake_time = frames;
    hr_lens.shake_range = amount > 24 ? 24 : amount;
}

#if HR(smooth) != 1 || HR(dead_x) || HR(dead_y)
#define SMOOTH_FOLLOW
static int16_t approach(int16_t current, int16_t target, uint8_t dead) {
    /* Use the unsigned distance for both directions. Rounding magnitude
       up by a pixel prevents the camera stalling just outside its dead zone. */
    uint16_t distance = target > current ? (uint16_t)target - current : (uint16_t)current - target;
    if (distance <= dead) return current;
    uint16_t step = 1 + (distance - dead - 1) / HR(smooth);
    return target > current ? current + step : current - step;
}

#endif

static void aim(void) {
    if (!camera_locked) {
#ifdef HR_USE_shooter
        if (hr_mode[stage] == CONTROL_SHOOTER) {
            focus_x = scroll_x + 80;
            focus_y = scroll_y + 72;
            return;
        }
#endif
        focus_x = actors[0].x + (actors[0].w >> 1) + (actors[0].dir < 0 ? -HR(lead) : HR(lead));
        focus_y = actors[0].y + (actors[0].h >> 1);
    }
}

void HR(enter)(void) BANKED {
    camera_locked = hr_lens.shake_time = 0;
    aim();
    center_on(focus_x - 80, focus_y - 72);
}
void HR(camera)(void) BANKED {
#ifdef HR_USE_rewind
    if (rewinding) return;
#endif
    aim();
    if (world_width <= 160 && world_height <= 144 && !hr_lens.shake_time) {
        hr_lens.base_x = hr_lens.base_y = camera_x = camera_y = 0;
        return;
    }
#ifdef SMOOTH_FOLLOW
#ifdef HR_USE_shooter
    if (!camera_locked && hr_mode[stage] == CONTROL_SHOOTER)
        center_on(scroll_x, scroll_y);
    else
#endif
    center_on(approach(hr_lens.base_x, focus_x - 80, HR(dead_x)),
              approach(hr_lens.base_y, focus_y - 72, HR(dead_y)));
#else
    center_on(focus_x - 80, focus_y - 72);
#endif
    if (hr_lens.shake_time) {
        --hr_lens.shake_time;
        camera_x = clamp_axis(hr_lens.base_x + jitter(), world_width - 160);
        camera_y = clamp_axis(hr_lens.base_y + jitter(), world_height - 144);
    }
}
