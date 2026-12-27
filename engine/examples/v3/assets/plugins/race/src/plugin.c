/* Ordered checkpoint timing works with any player controller. All race
   distance and time are measured in game space, independent of scrolling. */
typedef struct {
    int16_t x, y;
} Point;

#if HR_RIVALS
typedef struct {
    int16_t dx, dy;
    uint16_t frames;
    uint8_t direction;
} Leg;
typedef struct {
    uint8_t index, kind;
    Leg legs[HR_CHECKPOINTS];
} Lane;
hr_rival_t race_rivals[HR_RIVALS];
#endif
#include "game_track.h"

uint8_t race_started, race_lap, race_next, race_place, race_done, race_finishers;
uint8_t race_current, race_best_lap;
uint16_t race_time, race_split, race_last, race_best;

static void face(hr_actor_t *a, uint8_t id, uint8_t direction) {
    if (skins[id][0] == 255) return;
    a->pose = skins[id][direction & 15];
    a->flip = 0;
}

void HR(enter)(void) BANKED {
    if (stage != HR_RACE_ROOM) return;
    race_next = race_place = race_current = 1;
    race_best_lap = 0;
    race_started = race_done = race_lap = race_finishers = 0;
    race_time = race_split = race_last = race_best = 0;
    heading = HR_START_HEADING;
    face(&hero, 0, heading);
#if HR_RIVALS
    memset(race_rivals, 0, sizeof(race_rivals));
    for (uint8_t i = 0; i < HR_RIVALS; ++i) {
        race_rivals[i].next = 1;
        face(&actors[lanes[i].index], i + 1, lanes[i].legs[0].direction);
    }
#endif
}

#ifdef HR_FINISH_HEADING
/* Check the previous center so turning around inside the gate cannot
   convert a wrong-way arrival into a lap. Heading 0 points east. */
static uint8_t crossing(const Point *gate) {
#ifdef HR_MODE_VEHICLE
    if (hr_mode[stage] == CONTROL_VEHICLE && (throttle < 0 || ((heading + 3 - HR_FINISH_HEADING) & 15) > 6))
        return 0;
#endif
#if HR_FINISH_X
    if ((hero.old_x + (hero.w >> 1) - gate->x) * HR_FINISH_X < -HR_REACH) return 1;
#endif
#if HR_FINISH_Y
    if ((hero.old_y + (hero.h >> 1) - gate->y) * HR_FINISH_Y < -HR_REACH) return 1;
#endif
    return 0;
}
#endif

#if HR_RACE_FRAMES
static uint16_t add_frames(uint16_t value, uint8_t delta) {
    uint16_t next = value + delta;
    return next < value ? 65535u : next;
}
#endif

static void advance(void) {
#if HR_RACE_FRAMES
    /* Start on the first driving tick. A stall on the grid before the
       first input does not count against the driver's time. */
    uint8_t delta = race_time ? hr_vblanks : 1;
    race_time = add_frames(race_time, delta);
    race_split = add_frames(race_split, delta);
#else
    if (race_time != 65535u) ++race_time;
    if (race_split != 65535u) ++race_split;
#endif
    const Point *gate = &gates[race_next];
    int16_t x = hero.x + (hero.w >> 1) - gate->x;
    int16_t y = hero.y + (hero.h >> 1) - gate->y;
    if (x < -HR_REACH || x > HR_REACH || y < -HR_REACH || y > HR_REACH) return;
    if (!race_next) {
#ifdef HR_FINISH_HEADING
        if (!crossing(gate)) return;
#endif
        race_last = race_split;
        if (!race_lap || race_last < race_best) {
            race_best = race_last;
            race_best_lap = race_current;
        }
        race_split = 0;
        race_done = ++race_lap == HR_LAPS;
        if (!race_done) ++race_current;
    }
    if (++race_next == HR_CHECKPOINTS) race_next = 0;
}

#if HR_RIVALS
/* Integer DDA. Each lane lands exactly on its next waypoint even at
   fractional speed. No division or terrain queries in the frame loop. */
static int8_t step(uint16_t *remainder, int16_t delta, uint16_t frames) {
    uint16_t total = *remainder + (uint16_t)(delta < 0 ? -delta : delta);
    int8_t moved = 0;
    while (total >= frames) {
        total -= frames;
        ++moved;
    }
    *remainder = total;
    return delta < 0 ? -moved : moved;
}

static void drive(hr_actor_t *a, hr_rival_t *r, const Lane *lane) {
    const Leg *leg = &lane->legs[r->next ? r->next - 1 : HR_CHECKPOINTS - 1];
    a->state = leg->direction;
    a->dir = leg->dx < 0 ? -1 : 1;
    a->flip = leg->dx < 0 ? S_FLIPX : 0;
    if (leg->dx) a->x += step(&r->rx, leg->dx, leg->frames);
    if (leg->dy) a->y += step(&r->ry, leg->dy, leg->frames);
    if (++r->elapsed < leg->frames) return;
    r->elapsed = 0;
    if (!r->next && ++r->lap == HR_LAPS) ++race_finishers;
    if (++r->next == HR_CHECKPOINTS) r->next = 0;
}

static uint16_t remaining(const hr_actor_t *a) {
    const Point *next = &gates[race_next];
    int16_t x = a->x + (a->w >> 1) - next->x;
    int16_t y = a->y + (a->h >> 1) - next->y;
    return (uint16_t)(x < 0 ? -x : x) + (uint16_t)(y < 0 ? -y : y);
}

static uint8_t ahead(const hr_rival_t *r, const hr_actor_t *a, uint16_t player_distance) {
    if (r->lap != race_lap) return r->lap > race_lap;
    if (r->next != race_next) return !r->next || (race_next && r->next > race_next);
    return remaining(a) < player_distance;
}
#endif

void HR(after_collision)(void) BANKED {
    if (stage != HR_RACE_ROOM || !hero.enabled) return;
    face(&hero, 0, heading);
    if (race_done || won || lost) return;
    if (!race_started) {
        if (!(held & (J_A | J_B | J_UP | J_DOWN | J_LEFT | J_RIGHT))) return;
        race_started = 1;
    }
    advance();
#if HR_RIVALS
    uint8_t place = 1;
    uint16_t player_distance = remaining(&hero);
    /* A dead heat favors the player. Count earlier finishes once. */
    uint8_t finish = race_finishers + 1;
    for (uint8_t i = 0; i < HR_RIVALS; ++i) {
        const Lane *lane = lanes + i;
        hr_actor_t *a = actors + lane->index;
        hr_rival_t *r = race_rivals + i;
        if (!a->enabled || a->kind != lane->kind) continue;
        if (r->lap < HR_LAPS) {
            drive(a, r, lane);
            face(a, i + 1, a->state);
        }
        if (ahead(r, a, player_distance)) ++place;
    }
    race_place = race_done ? finish : place;
#endif
}
