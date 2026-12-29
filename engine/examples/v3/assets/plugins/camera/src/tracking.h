/* Tracking changes are local to a room. Locks compare against the steady
   camera so cosmetic shake never advances a one-way limit. */
hr_tracking_t hr_tracking;

void hr_track_axes(uint8_t axes, uint8_t prevent) BANKED {
    hr_tracking.axes = axes & HR_CAMERA_XY;
    hr_tracking.prevent = prevent;
    camera_locked = 0;
}

static void reset_tracking(void) {
    hr_tracking.offset_x = hr_tracking.offset_y = 0;
    hr_tracking.dead_x = HR(dead_x);
    hr_tracking.dead_y = HR(dead_y);
    hr_tracking.axes = HR_CAMERA_XY;
    hr_tracking.prevent = 0;
}

static int16_t shift(int16_t center, int16_t offset) {
    int32_t target = (int32_t)center + offset;
    if (target < 0) return 0;
    return target > 32767 ? 32767 : (int16_t)target;
}

static void apply_tracking(void) {
    int16_t x = hr_lens.base_x + 80;
    int16_t y = hr_lens.base_y + 72;
    focus_x = shift(focus_x, hr_tracking.offset_x);
    focus_y = shift(focus_y, hr_tracking.offset_y);
    if (!(hr_tracking.axes & HR_CAMERA_X) ||
        (hr_tracking.prevent & (focus_x < x ? J_LEFT : J_RIGHT))) focus_x = x;
    if (!(hr_tracking.axes & HR_CAMERA_Y) ||
        (hr_tracking.prevent & (focus_y < y ? J_UP : J_DOWN))) focus_y = y;
}
