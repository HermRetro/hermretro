/* Dial's algorithm with positive tile-entry costs in 1..15. Every edge
   into a tile has the same cost, so its first discovery from the cheapest
   settled neighbor is final. Each tile needs only one queue link. */
#include "game_paths.h"
#define WALL 65534u

static uint16_t costs[HR_PATH_CELLS], links[HR_PATH_CELLS], heads[16];
static uint8_t steps[HR_PATH_CELLS];
static uint16_t destination, limit, revision, queued, distance;
uint8_t path_status, path_next;
uint16_t path_cost, path_visited;

static uint16_t index_of(int16_t x, int16_t y) {
    if (x < HR_PATH_X || x >= HR_PATH_X + HR_PATH_W || y < HR_PATH_Y || y >= HR_PATH_Y + HR_PATH_H)
        return PATH_NONE;
    return (y - HR_PATH_Y) * HR_PATH_W + x - HR_PATH_X;
}

static void clear(uint8_t state) {
    path_status = state;
    path_next = path_visited = 0;
    path_cost = PATH_NONE;
}

static uint8_t current(void) {
    if (path_status == PATH_IDLE || path_status >= PATH_STALE) return 0;
    if (stage != HR_PATH_ROOM || revision != hr_terrain_revision) {
        clear(PATH_STALE);
        return 0;
    }
    return 1;
}

uint16_t hr_distance(int16_t x, int16_t y) BANKED {
    uint16_t id = index_of(x, y);
    if (!current() || id == PATH_NONE || costs[id] >= WALL) return PATH_NONE;
    return costs[id];
}

static uint8_t directions(int16_t x, int16_t y) {
    uint16_t id = index_of(x, y);
    if (!current() || id == PATH_NONE || costs[id] >= WALL) return 0;
    return steps[id];
}

uint8_t hr_path_step(int16_t x, int16_t y) BANKED {
    return directions(x, y) >> 4;
}

uint8_t hr_path_back(int16_t x, int16_t y) BANKED {
    return directions(x, y) & 15;
}

static void obstacles(void) {
#if defined(HR_USE_actors) && HR_OBSTACLES
    const hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || a->hidden || a->role >= 16 || !(HR_OBSTACLES & (1u << a->role))) continue;
        uint16_t cell = index_of((a->x + (a->w >> 1)) >> 3, (a->y + (a->h >> 1)) >> 3);
        if (cell != PATH_NONE) costs[cell] = WALL;
    }
#endif
}

static uint8_t begin(int16_t x, int16_t y, uint16_t goal, uint16_t budget) {
    uint16_t id = index_of(x, y);
    if (stage != HR_PATH_ROOM || id == PATH_NONE) {
        clear(PATH_OUTSIDE);
        return 0;
    }
    clear(PATH_PENDING);
    revision = hr_terrain_revision;
    memset(costs, 255, sizeof(costs));
    memset(heads, 255, sizeof(heads));
    obstacles();
    if (!prices[hr_get(x * 8, y * 8)]) {
        clear(PATH_BLOCKED);
        return 0;
    }
    costs[id] = distance = steps[id] = 0;
    destination = goal;
    limit = budget;
    links[id] = PATH_NONE;
    heads[0] = id;
    queued = 1;
    return 1;
}

uint8_t hr_plan_path(int16_t x, int16_t y, int16_t goal_x, int16_t goal_y, uint16_t budget) BANKED {
    uint16_t goal = index_of(goal_x, goal_y);
    if (goal == PATH_NONE) {
        clear(PATH_OUTSIDE);
        return 0;
    }
    return begin(x, y, goal, budget);
}

uint8_t hr_reach(int16_t x, int16_t y, uint16_t budget) BANKED {
    return begin(x, y, PATH_NONE, budget);
}

static void visit(uint16_t id, int16_t x, int16_t y, uint8_t forward, uint8_t back) {
    if (costs[id] != PATH_NONE) return;
    uint8_t cost = prices[hr_get(x, y)];
    if (!cost) {
        costs[id] = WALL;
        return;
    }
    uint16_t total = distance + cost;
    if (total > limit) return;
    costs[id] = total;
    steps[id] = (forward << 4) | back;
    uint8_t bucket = total & 15;
    links[id] = heads[bucket];
    heads[bucket] = id;
    ++queued;
}

static void expand(void) {
    while (heads[distance & 15] == PATH_NONE)
        ++distance;
    uint8_t bucket = distance & 15;
    uint16_t id = heads[bucket];
    heads[bucket] = links[id];
    --queued;
    ++path_visited;
    uint8_t first = steps[id] >> 4;
    if (id == destination) {
        path_status = PATH_FOUND;
        path_next = first;
        path_cost = distance;
        return;
    }
    uint8_t col = id % HR_PATH_W, row = id / HR_PATH_W;
    int16_t x = (HR_PATH_X + col) * 8, y = (HR_PATH_Y + row) * 8;
    if (col) visit(id - 1, x - 8, y, first ? first : J_LEFT, J_RIGHT);
    if (row) visit(id - HR_PATH_W, x, y - 8, first ? first : J_UP, J_DOWN);
    if (col + 1 < HR_PATH_W) visit(id + 1, x + 8, y, first ? first : J_RIGHT, J_LEFT);
    if (row + 1 < HR_PATH_H) visit(id + HR_PATH_W, x, y + 8, first ? first : J_DOWN, J_UP);
    if (!queued) path_status = destination == PATH_NONE ? PATH_RANGE : PATH_BLOCKED;
}

void HR(enter)(void) BANKED {
    clear(PATH_IDLE);
}
void HR(input)(void) BANKED {
#ifdef HR_USE_rewind
    if (rewinding) clear(PATH_STALE);
#endif
}
void HR(update)(void) BANKED {
    if (!current()) return;
    for (uint8_t i = 0; i < HR(work) && path_status == PATH_PENDING; ++i)
        expand();
}
