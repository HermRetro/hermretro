uint8_t camera_locked;
int16_t focus_x, focus_y;
hr_camera_t hr_lens = {0, 0, 0, 0, 137, HR_CAMERA_XY};

/* Keep the smoothing origin in the room. The streamer also clamps
   arbitrary positions from games with their own camera code. */
static int16_t clamp_axis(int16_t position, int16_t low, int16_t high) {
    if (position < low || high < low) return low;
    return position > high ? high : position;
}

#ifdef HR_VIEW_LIMITS
#include "view.h"
#define VIEW_X(x) clamp_axis((x), hr_view.left, hr_view.right)
#define VIEW_Y(y) clamp_axis((y), hr_view.top, hr_view.bottom)
#else
#define VIEW_X(x) clamp_axis((x), 0, world_width - 160)
#define VIEW_Y(y) clamp_axis((y), 0, world_height - 144)
#endif

static void center_on(int16_t x, int16_t y) {
    hr_lens.base_x = camera_x = VIEW_X(x);
    hr_lens.base_y = camera_y = VIEW_Y(y);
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

#if HR_TASK_FOCUS
static int16_t towards(int16_t from, int16_t target, uint8_t pixels) {
    if (from < target && target - from > pixels) return from + pixels;
    if (from > target && from - target > pixels) return from - pixels;
    return target;
}

uint8_t hr_camera_towards(int16_t x, int16_t y, uint8_t pixels) BANKED {
    /* Clamp the destination first. A clipped endpoint must still complete. */
    int16_t left = VIEW_X(x - 80);
    int16_t top = VIEW_Y(y - 72);
    int16_t dx = towards(hr_lens.base_x, left, pixels);
    int16_t dy = towards(hr_lens.base_y, top, pixels);
    hr_frame_camera(dx + 80, dy + 72);
    return dx == left && dy == top;
}
#endif

void hr_track(void) BANKED {
    camera_locked = 0;
}
void hr_shake(uint8_t frames, uint8_t amount) BANKED {
    hr_shake_axes(frames, amount, HR_CAMERA_XY);
}

void hr_shake_axes(uint16_t frames, uint8_t amount, uint8_t axes) BANKED {
    hr_lens.shake_time = frames;
    hr_lens.shake_range = amount > 24 ? 24 : amount;
    hr_lens.shake_axes = axes;
}

#if defined(HR_DYNAMIC_VIEW) || defined(HR_CAMERA_ANCHORS)
static int16_t shift(int16_t center, int16_t offset) {
    int32_t target = (int32_t)center + offset;
    if (target < 0) return 0;
    return target > 32767 ? 32767 : (int16_t)target;
}
#endif

#ifdef HR_CAMERA_ANCHORS
#define HR_BODY_CENTER 256
typedef struct { int16_t x, y; } hr_camera_anchor_t;
#include "game_camera_anchors.h"

static int16_t anchored(int16_t position, uint8_t size, int16_t box_offset, int16_t point) {
    if (point == HR_BODY_CENTER) return position + (size >> 1);
    return shift(position, point - box_offset);
}
#endif

#ifdef HR_DYNAMIC_VIEW
#include "tracking.h"
#define DEAD_X hr_tracking.dead_x
#define DEAD_Y hr_tracking.dead_y
#else
#define DEAD_X HR(dead_x)
#define DEAD_Y HR(dead_y)
#endif

#if defined(HR_LIVE_DASH_ZONE) || defined(HR_DYNAMIC_VIEW) || HR(smooth) != 1 || HR(dead_x) || HR(dead_y)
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
#ifdef HR_CAMERA_ANCHORS
        const hr_camera_anchor_t *point = &hr_camera_anchors[stage];
        focus_x = anchored(hero.x, hero.w, HR_BOX_X(&hero), point->x);
        focus_y = anchored(hero.y, hero.h, HR_BOX_Y(&hero), point->y);
#else
        focus_x = actors[0].x + (actors[0].w >> 1);
        focus_y = actors[0].y + (actors[0].h >> 1);
#endif
#if HR(lead)
        if (actors[0].dir < 0) focus_x -= HR(lead);
        else if (focus_x > 32767 - HR(lead)) focus_x = 32767;
        else focus_x += HR(lead);
#endif
#ifdef HR_DYNAMIC_VIEW
        apply_tracking();
#endif
    }
}

void HR(enter)(void) BANKED {
    camera_locked = hr_lens.shake_time = 0;
#ifdef HR_DYNAMIC_VIEW
    reset_tracking();
#endif
#ifdef HR_VIEW_LIMITS
    hr_reset_camera_bounds();
#endif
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
    uint8_t dead_x = DEAD_X, dead_y = DEAD_Y;
#ifdef HR_LIVE_DASH_ZONE
    if (hr_controls.dash_frame) {
        dead_x = HR_DASH_ZONE;
        if (hr_mode[stage] == CONTROL_TOPDOWN) dead_y = dead_x;
    }
#endif
#ifdef HR_USE_shooter
    if (!camera_locked && hr_mode[stage] == CONTROL_SHOOTER)
        center_on(scroll_x, scroll_y);
    else
#endif
    center_on(approach(hr_lens.base_x, focus_x - 80, dead_x),
              approach(hr_lens.base_y, focus_y - 72, dead_y));
#else
    center_on(focus_x - 80, focus_y - 72);
#endif
#ifdef HR_VIEW_LIMITS
    if (!camera_locked) advance_bounds();
#endif
    if (hr_lens.shake_time) {
        --hr_lens.shake_time;
        if (hr_lens.shake_axes & HR_CAMERA_X) camera_x = VIEW_X(hr_lens.base_x + jitter());
        if (hr_lens.shake_axes & HR_CAMERA_Y) camera_y = VIEW_Y(hr_lens.base_y + jitter());
    }
}
