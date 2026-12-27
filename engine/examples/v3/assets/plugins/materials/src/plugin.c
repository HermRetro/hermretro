/* A pass reads a coherent version of the terrain into one buffer. Resolve
   conflicts into the other. Publish at most MAX_EDITS as an atomic patch. */
static int16_t left, top;
static uint8_t width, cells, pause_after;
#include "game_materials.h"
static uint8_t before[FIELD_CELLS], after[FIELD_CELLS];
static hr_cell_point_t points[MAX_EDITS];
static uint8_t edits[MAX_EDITS];
static uint8_t cursor, order, remaining, waiting, count;
static uint16_t version;
uint16_t material_steps;
uint8_t material_changes, material_blocked, material_busy;

enum { IDLE, GATHER, POWER, PLAN };
static int16_t tile_x(uint8_t i) {
    return left + (uint16_t)(i % width) * 8;
}
static int16_t tile_y(uint8_t i) {
    return top + (uint16_t)(i / width) * 8;
}
static uint8_t neighbor(uint8_t i, uint8_t direction) {
    switch (direction) {
    case 0:
        return i >= width ? i - width : 255;
    case 1:
        return (i + 1) % width ? i + 1 : 255;
    case 2:
        return i + width < cells ? i + width : 255;
    default:
        return i % width ? i - 1 : 255;
    }
}
static void edit(uint8_t i, uint8_t id) {
    after[i] = id;
    points[count].x = tile_x(i);
    points[count].y = tile_y(i);
    edits[count++] = id;
}
#include "reactions.h"

void HR(enter)(void) BANKED {
    locate();
    cursor = waiting = order = 0;
    material_busy = material_blocked = material_changes = 0;
    material_steps = 0;
}

static void begin(void) {
    version = hr_terrain_revision;
    material_busy = GATHER;
    cursor = count = 0;
#if CELL_WIRE != 255
    head = tail = 0;
    memset(powered, 0, cells);
#endif
}

static void gather(uint8_t i) {
    uint8_t tile = hr_get(tile_x(i), tile_y(i));
    before[i] = after[i] = tile;
#if CELL_WIRE != 255
    if (tile == CELL_SOURCE) {
        queue[tail++] = i;
        powered[i] = 1;
    }
#endif
}
static void plan(void) {
    cursor = order;
    remaining = cells;
    material_busy = PLAN;
}
static void publish(void) {
    material_blocked = count && !hr_patch(points, edits, count);
    material_changes = material_blocked ? 0 : count;
    if (!material_blocked) ++material_steps;
    order = cursor;
    waiting = pause_after;
    material_busy = IDLE;
}

void HR(update)(void) BANKED {
    if (!cells) return;
    if (waiting) {
        --waiting;
        return;
    }
    if (!material_busy || version != hr_terrain_revision) begin();
    if (material_busy == MATERIAL_PUBLISH) {
        publish();
        return;
    }
    for (uint8_t n = 0; n < HR(work); ++n) {
        if (material_busy == GATHER) {
            gather(cursor);
            if (++cursor == cells) {
#if CELL_WIRE != 255
                if (tail)
                    material_busy = POWER;
                else
#endif
                    plan();
            }
#if CELL_WIRE != 255
        } else if (material_busy == POWER) {
            energize(queue[head++]);
            if (head == tail) plan();
#endif
        } else {
            if (!react(cursor)) {
                material_busy = MATERIAL_PUBLISH;
                return;
            }
            if (++cursor == cells) cursor = 0;
            if (!--remaining || count == MAX_EDITS) {
                material_busy = MATERIAL_PUBLISH;
                return;
            }
        }
    }
}
