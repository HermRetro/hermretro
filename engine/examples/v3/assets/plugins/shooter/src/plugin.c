/* Scroll and ship use world pixels. Keep the player in the viewport
   without ever teleporting it through a wall when the view advances. */
int16_t scroll_x, scroll_y;
uint8_t scroll_wait, scroll_end, scroll_paused, scroll_wall;

#ifdef HR_STUDIO_SHIP_SPEED
/* Studio keeps one finer bit per axis. Leave the actor's shared
   sixteenth-pixel remainder in the units used by the other controllers. */
uint8_t scroll_half_x, scroll_half_y;

static int16_t carry(int16_t step, uint8_t *half) {
    step += *half;
    *half = step & 1;
    return step >> 1;
}
#endif

#if hrp_shooter_follow_arrival
uint8_t scroll_heading;
#define DIRECTION scroll_heading
#else
#define DIRECTION HR_SCROLL_FACING
#endif
#define VERTICAL (DIRECTION & (J_UP | J_DOWN))
#define REVERSE (DIRECTION & (J_LEFT | J_UP))

static int16_t clamp(int16_t n, int16_t low, int16_t high) {
    return n < low ? low : (n > high ? high : n);
}

static int16_t origin(int16_t at, int16_t size, int16_t extent, int16_t view, uint8_t reverse) {
    if (extent <= view) return 0;
    return reverse ? clamp(at, 0, extent - view) : clamp(at + size - view, 0, extent - view);
}

void HR(enter)(void) BANKED {
    scroll_x = scroll_y = scroll_wait = scroll_end = scroll_paused = scroll_wall = 0;
#ifdef HR_STUDIO_SHIP_SPEED
    scroll_half_x = scroll_half_y = 0;
#endif
    if (hr_mode[stage] != CONTROL_SHOOTER) return;
#if hrp_shooter_follow_arrival
    /* The entry direction owns the scroll even if the ship turns to shoot. */
    scroll_heading = facing;
#endif
    scroll_x = origin(hero.x, hero.w, world_width, 160, REVERSE && !VERTICAL);
    scroll_y = origin(hero.y, hero.h, world_height, 144, REVERSE && VERTICAL);
    facing = DIRECTION;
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
    scroll_wait = step & 31;
    int16_t pixels = step >> 5;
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
                     uint8_t size, int16_t input, uint8_t *fraction, int16_t shift) {
    int16_t last = (extent < view ? extent : view) - size;
    int16_t offset = (at - camera) * 16 + input + *fraction;
    offset = clamp(offset, 0, last * 16);
    *fraction = offset & 15;
    return (offset >> 4) + shift - at;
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
#if hrp_shooter_aim == 2
    facing = DIRECTION;
    if (VERTICAL && x) facing = x > 0 ? J_RIGHT : J_LEFT;
    else if (!VERTICAL && y) facing = y > 0 ? J_DOWN : J_UP;
    hero.dir = facing == J_LEFT ? -1 : 1;
#elif hrp_shooter_aim == 1
    if (x) {
        hero.dir = x;
        facing = x > 0 ? J_RIGHT : J_LEFT;
    } else if (y) facing = y > 0 ? J_DOWN : J_UP;
#endif
#ifdef HR_STUDIO_SHIP_SPEED
    /* Studio uses signed sine and negative cosine, rounded before negation. */
    int16_t scale = (x && y ? 90 : 127) * HR_STUDIO_SHIP_SPEED;
    int16_t vx = carry((x * scale) >> 7, &scroll_half_x);
    int16_t vy = carry(-((-y * scale) >> 7), &scroll_half_y);
#else
    int16_t speed = HR_SPEED;
#if HR_NORMALIZE_DIAGONAL
    if (x && y) speed = ((uint16_t)speed * 181u + 128u) >> 8;
#endif
    int16_t vx = x * speed, vy = y * speed;
#endif
    int16_t dx = delta(hero.x, scroll_x, 160, world_width, hero.w, vx, &hero.xs, next_x);
    int16_t dy = delta(hero.y, scroll_y, 144, world_height, hero.h, vy, &hero.ys, next_y);
    int16_t old_x = hero.x, old_y = hero.y;
    scroll_wall = hero.hits = hr_slide(&hero, dx, dy);
    if (scroll_wall & (HR_LEFT | HR_RIGHT)) hero.xs = 0;
    if (scroll_wall & (HR_FLOOR | HR_CEILING)) hero.ys = 0;
#ifdef HR_STUDIO_SHIP_SPEED
    if (scroll_wall & (HR_LEFT | HR_RIGHT)) scroll_half_x = 0;
    if (scroll_wall & (HR_FLOOR | HR_CEILING)) scroll_half_y = 0;
#endif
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
