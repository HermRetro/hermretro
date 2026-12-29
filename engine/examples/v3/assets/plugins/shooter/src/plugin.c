/* Scroll and ship use world pixels. Keep the player in the viewport
   without ever teleporting it through a wall when the view advances. */
int16_t scroll_x, scroll_y;
uint8_t scroll_wait, scroll_end, scroll_paused, scroll_wall;

#define VERTICAL (hrp_shooter_direction >= 2)
#define REVERSE (hrp_shooter_direction & 1)
#define SPEED ((HR_SPEED + 15) >> 4)

static int16_t clamp(int16_t n, int16_t low, int16_t high) {
    return n < low ? low : (n > high ? high : n);
}

static int16_t origin(int16_t at, int16_t size, int16_t extent, int16_t view, uint8_t reverse) {
    if (extent <= view) return 0;
    return reverse ? clamp(at, 0, extent - view) : clamp(at + size - view, 0, extent - view);
}

void HR(enter)(void) BANKED {
    scroll_x = scroll_y = scroll_wait = scroll_end = scroll_paused = scroll_wall = 0;
    if (hr_mode[stage] != CONTROL_SHOOTER) return;
    scroll_x = origin(hero.x, hero.w, world_width, 160, REVERSE && !VERTICAL);
    scroll_y = origin(hero.y, hero.h, world_height, 144, REVERSE && VERTICAL);
    facing = VERTICAL ? (REVERSE ? J_UP : J_DOWN) : (REVERSE ? J_LEFT : J_RIGHT);
    hero.dir = facing == J_LEFT ? -1 : 1;
#if hrp_shooter_walls == 2
    hr_collisions(&hero, 0, HR_CONTACT_BODY(&hero));
#endif
}

static int16_t advance(int16_t at, int16_t start, int16_t limit) {
    if (limit <= start) return start;
    if (scroll_paused || camera_locked) return at;
#ifdef HR_SCROLL_SUBPIXELS
    uint16_t step = scroll_wait + HR_SCROLL_SUBPIXELS;
    scroll_wait = step & 15;
    int16_t pixels = step >> 4;
    return clamp(at + (REVERSE ? -pixels : pixels), start, limit);
#else
    if (scroll_wait) {
        --scroll_wait;
        return at;
    }
    scroll_wait = HR(every) - 1;
    return clamp(at + (REVERSE ? -HR(scroll) : HR(scroll)), start, limit);
#endif
}

/* Clamp input in screen space before collision. No screen edge can
   cause wall damage or let a ship fall past the bottom of a small map. */
static int16_t delta(int16_t at, int16_t camera, int16_t view, int16_t extent,
                     uint8_t size, int8_t input, int16_t shift) {
    int16_t last = (extent < view ? extent : view) - size;
    return clamp(at - camera + input * SPEED, 0, last) + shift - at;
}

void hr_shooter_step(void) BANKED {
    int8_t x = !!(held & J_RIGHT) - !!(held & J_LEFT);
    int8_t y = !!(held & J_DOWN) - !!(held & J_UP);
#ifdef HR_VIEW_LIMITS
    int16_t start = VERTICAL ? hr_view.top : hr_view.left;
    int16_t limit = VERTICAL ? hr_view.bottom : hr_view.right;
#else
    int16_t start = 0;
    int16_t limit = VERTICAL ? world_height - 144 : world_width - 160;
#endif
    int16_t next_x = VERTICAL ? scroll_x : advance(scroll_x, start, limit);
    int16_t next_y = VERTICAL ? advance(scroll_y, start, limit) : scroll_y;
#if hrp_shooter_movement
    if (VERTICAL) y = 0;
    else x = 0;
#endif
#if hrp_shooter_aim
    if (x) {
        hero.dir = x;
        facing = x > 0 ? J_RIGHT : J_LEFT;
    } else if (y) facing = y > 0 ? J_DOWN : J_UP;
#endif
    int16_t dx = delta(hero.x, scroll_x, 160, world_width, hero.w, x, next_x);
    int16_t dy = delta(hero.y, scroll_y, 144, world_height, hero.h, y, next_y);
    int16_t old_x = hero.x, old_y = hero.y;
    scroll_wall = hero.hits = hr_slide(&hero, dx, dy);
    hero.vx = (hero.x - old_x) * 16;
    hero.vy = (hero.y - old_y) * 16;
    scroll_x = clamp(next_x, hero.x + hero.w - 160, hero.x);
    scroll_y = clamp(next_y, hero.y + hero.h - 144, hero.y);
    int16_t offset = VERTICAL ? scroll_y : scroll_x;
    scroll_end = limit <= start || offset == (REVERSE ? start : limit);
#if hrp_shooter_walls == 1
    if (scroll_wall) hr_hit(&hero, HR(damage));
#endif
}
