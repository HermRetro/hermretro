/* The room table shares this bank. The live view also belongs to rewind. */
#include "game_camera_limits.h"
hr_limits_t hr_view;

#ifdef HR_USE_shooter
static uint8_t contains_ship(int16_t left, int16_t top, int16_t right, int16_t bottom) {
    if (hr_mode[stage] != CONTROL_SHOOTER) return 1;
    return hero.x >= left && hero.y >= top &&
           hero.x + hero.w <= right + 160 && hero.y + hero.h <= bottom + 144;
}

static void align_scroll(void) {
    if (hr_mode[stage] != CONTROL_SHOOTER) return;
    scroll_x = clamp_axis(scroll_x, hr_view.left, hr_view.right);
    scroll_y = clamp_axis(scroll_y, hr_view.top, hr_view.bottom);
}
#endif

void hr_reset_camera_bounds(void) BANKED {
    hr_view = hr_limits[stage];
#ifdef HR_USE_shooter
    /* A warp may override the authored spawn. Keep the ship visible. */
    if (!contains_ship(hr_view.left, hr_view.top, hr_view.right, hr_view.bottom)) {
        hr_view.left = hr_view.top = 0;
        hr_view.right = world_width > 160 ? world_width - 160 : 0;
        hr_view.bottom = world_height > 144 ? world_height - 144 : 0;
    }
    align_scroll();
#endif
}

uint8_t hr_limit_camera(int16_t left, int16_t top, int16_t right, int16_t bottom) BANKED {
    if (left < 0 || top < 0 || left > right || top > bottom) return 0;
    if (right > 0 && right > world_width - 160) return 0;
    if (bottom > 0 && bottom > world_height - 144) return 0;
#ifdef HR_USE_shooter
    if (!contains_ship(left, top, right, bottom)) return 0;
#endif
    hr_view.left = left;
    hr_view.top = top;
    hr_view.right = right;
    hr_view.bottom = bottom;
#ifdef HR_USE_shooter
    align_scroll();
#endif
    return 1;
}

/* A rectangle includes the view itself. Clip it to the room, and treat a
   rectangle smaller than one screen as a fixed view on that axis. */
uint8_t hr_bound_view(int16_t x, int16_t y, int16_t width, int16_t height) BANKED {
    x = clamp_axis(x, 0, world_width - 160);
    y = clamp_axis(y, 0, world_height - 144);
    int16_t right = x + (clamp_axis(width, 160, world_width - x) - 160);
    int16_t bottom = y + (clamp_axis(height, 144, world_height - y) - 144);
    return hr_limit_camera(x, y, right, bottom);
}

static void advance_bounds(void) {
    switch (hr_view.advance) {
        case J_RIGHT: hr_view.left = hr_lens.base_x; break;
        case J_LEFT: hr_view.right = hr_lens.base_x; break;
        case J_DOWN: hr_view.top = hr_lens.base_y; break;
        case J_UP: hr_view.bottom = hr_lens.base_y; break;
    }
}
