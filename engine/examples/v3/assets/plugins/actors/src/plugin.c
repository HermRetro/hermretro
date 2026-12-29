hr_actor_t actors[HR_CAPACITY];
uint8_t actor_count;
uint8_t collected[(HR_PLACEMENTS + 7) / 8];
uint8_t won, lost, retries, checkpoint = 255, refused;
int16_t checkpoint_x, checkpoint_y;
#ifdef HR_EMOTES
uint8_t hr_bubble_slot, hr_bubble_pose;
int16_t hr_bubble_x, hr_bubble_y;

int8_t hr_bubble_offset(uint16_t frame) BANKED {
    if (frame > 12u) return 0;
    return frame <= 7u ? 1 - (int8_t)frame : (int8_t)frame - 13;
}
#endif
#ifdef HR_SKIP_ACTOR
int16_t hr_actor_shift[HR_CAPACITY];
#endif

/* Effect commands last one simulation step. Pausing the simulation keeps
   that drawing intact. Cancellation cannot strand an actor off screen. */
static inline void reset_effects(void) {
#ifdef HR_EMOTES
    hr_bubble_slot = 0;
#endif
#ifdef HR_SKIP_ACTOR
    memset(hr_actor_shift, 0, sizeof(hr_actor_shift));
#endif
}

void HR(enter)(void) BANKED {
    reset_effects();
    memset(actors, 0, sizeof(actors));
    actor_count = 0;
    hr_place();
#ifdef HR_PLAYER
    if (spawn_x >= 0) hero.x = spawn_x;
    if (spawn_y >= 0) hero.y = spawn_y;
#ifdef HR_TRAVEL_DOOR
    /* A return can put the hero on the door that pushed this room. Require
       the player to step off it before it can start another trip. */
    if (ticks || spawn_x >= 0 || spawn_y >= 0) {
        for (uint8_t i = 1; i < actor_count; ++i) {
            hr_actor_t *door = actors + i;
            if (HR_TRAVEL_DOOR(door) && HR_OVERLAP(&hero, door)) door->ignore |= HR_ARRIVING;
        }
    }
#endif
#endif
}

void hr_collisions(hr_actor_t *a, uint8_t world, uint8_t contacts) BANKED {
    a->ignore = (a->ignore & ~(HR_IGNORE_WORLD | HR_IGNORE_ACTORS)) |
                (world ? 0 : HR_IGNORE_WORLD) | (contacts ? 0 : HR_IGNORE_ACTORS);
}

#ifdef HR_RESIZABLE
/* Every offset is relative to the original body. Repeated crouches must not
   accumulate drift or turn an expansion into a sweep from the old origin. */
uint8_t hr_resize_actor(hr_actor_t *a, int16_t dx, int16_t dy, int16_t w, int16_t h, uint8_t clear) BANKED {
    if (dx < -255 || dx > 255 || dy < -255 || dy > 255 || w < 1 || w > 128 || h < 1 || h > 128)
        return 0;
#if HR_TASK_WALKS
    if (hr_actor_task[a - actors]) return 0;
#endif
    int16_t next_x = HR_ANCHOR_X(a) + dx, next_y = HR_ANCHOR_Y(a) + dy;
    if (next_x < 0 || next_y < 0 || next_x > world_width - w || next_y > world_height - h)
        return 0;
    if (clear && HR_WORLD_BODY(a) && !hr_terrain_clear(next_x, next_y, (uint8_t)w, (uint8_t)h))
        return 0;
    a->start_x += dx - a->box_dx;
    a->start_y += dy - a->box_dy;
#ifdef HR_USE_contact
    a->old_x += dx - a->box_dx;
    a->old_y += dy - a->box_dy;
#endif
    a->x = next_x;
    a->y = next_y;
    a->w = (uint8_t)w;
    a->h = (uint8_t)h;
    a->box_dx = dx;
    a->box_dy = dy;
    return 1;
}
#endif

void hr_take(hr_actor_t *a) BANKED {
    if (a->persistent) collected[a->id >> 3] |= (uint8_t)(1u << (a->id & 7));
    a->enabled = 0;
#if HR_TASK_WALKS
    /* Release the slot before a spawn can reuse it for the same kind. */
    uint8_t owner = hr_actor_task[a - actors];
    if (owner) hrp_tasks_fail(owner);
#endif
}

uint8_t hr_spawn(uint8_t kind, int16_t x, int16_t y, uint8_t pose) BANKED {
#if defined(HR_PLAYER) && HR_CAPACITY == 1
    /* The only slot always belongs to the player. */
    (void)kind;
    (void)x;
    (void)y;
    (void)pose;
#else
    uint8_t i = 0;
#ifdef HR_PLAYER
    i = 1;
#endif
    while (i < HR_CAPACITY && i < actor_count) {
#ifdef HR_NAMED_SLOT
        if (actors[i].ignore & HR_NAMED_SLOT) {
            ++i;
            continue;
        }
#endif
#ifdef HR_USE_waves
        if (!actors[i].enabled && !actors[i].wave) break;
#else
        if (!actors[i].enabled) break;
#endif
        ++i;
    }
    if (i < HR_CAPACITY) {
        if (i == actor_count) ++actor_count;
#if HR_FLIGHT_CONTACTS
        hr_forget_target(i);
#endif
        hr_actor_t *a = actors + i;
        memset(a, 0, sizeof(*a));
        a->kind = kind;
        a->pose = pose;
#ifdef HR_USE_contact
        a->old_x = x;
        a->old_y = y;
#endif
        a->x = a->start_x = x;
        a->y = a->start_y = y;
        a->w = 8;
        a->h = sprite_height;
        a->max_health = a->health = a->speed = a->delay = a->dir = 1;
        a->enabled = a->awake = 1;
        return i;
    }
#endif
    overflow |= 16;
    return 255;
}

/* Keep the two coordinate checks separate from the updates below so the
   compiler can hold the actor in registers throughout the active loop. */
static uint8_t in_range(const hr_actor_t *a) {
    if (a->role == ROLE_PLAYER) return 1;
#ifdef HR_KEEP_AWAKE
    if (a->ignore & HR_KEEP_AWAKE) return 1;
#endif
    return (uint16_t)(a->x - camera_x + 64) < 288u && (uint16_t)(a->y - camera_y + 64) < 272u;
}

void HR(update)(void) BANKED {
    reset_effects();
    hr_actor_t *a = actors;
    for (uint8_t left = actor_count; left; --left, ++a) {
        if (!a->enabled) continue;
#if HR_TASK_WALKS
        a->ignore &= ~HR_TASK_MOVED;
#endif
        a->awake = in_range(a);
        if (!a->awake) continue;
#ifdef HR_USE_contact
        a->old_x = a->x;
        a->old_y = a->y;
#endif
        if (a->hurt) --a->hurt;
        if (a->cooldown) --a->cooldown;
    }
}

void HR(animate)(void) BANKED {
#ifdef HR_CLIPS
    uint8_t i;
    hr_actor_t *a = actors;
    for (i = 0; i < actor_count; ++i, ++a) {
        if (a->enabled && a->awake && a->clip) {
#ifndef HR_PLAYBACK
            /* Most frames only count down. Skip the switch to the clip
               data bank unless the next frame is due. Explicit playback
               also handles pause and seek before advancing the clock. */
            if (a->clock > 1) --a->clock;
            else
#endif
                hr_animate(a);
#ifdef HR_DIRECTED
            if (HR_DIRECTED(a)) a->flip &= ~S_FLIPX;
#endif
        }
    }
#endif
}

#ifdef HR_APPEARANCES
#include "game_appearances.h"
#endif
#ifdef HR_ACTOR_GROUPS
#include "pose_groups.h"
#endif
#include "pose_draw.h"
#ifdef HR_DRAW_ORIGINS
#include "game_origins.h"
#endif

void HR(render)(void) BANKED {
    uint8_t i;
    hr_actor_t *a = actors;
#ifdef HR_EMOTES
    if (hr_bubble_slot && hr_bubble_slot <= actor_count) {
        hr_actor_t *owner = actors + hr_bubble_slot - 1;
        if (owner->enabled)
            hr_draw_pose(hr_bubble_pose, HR_ANCHOR_X(owner) + hr_bubble_x - HR_SCROLL_X(owner),
                         HR_ANCHOR_Y(owner) + hr_bubble_y - HR_SCROLL_Y(owner), 0);
    }
#endif
    for (i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || a->hidden || (a->hurt & 2)) continue;
#if defined(HR_EMPTY_POSE) && !defined(HR_LAYERS) && !defined(HR_APPEARANCES)
        if (a->pose == HR_EMPTY_POSE) continue;
#endif
#ifdef HR_USE_combat
        if ((a->windup & 2) && !a->clip) continue;
#endif
        int16_t x = HR_ANCHOR_X(a) - HR_SCROLL_X(a), y = HR_ANCHOR_Y(a) - HR_SCROLL_Y(a);
#ifdef HR_SKIP_ACTOR
        if (hr_actor_shift[i] == HR_SKIP_ACTOR) continue;
        x += hr_actor_shift[i];
#endif
#ifdef HR_DRAW_ORIGINS
        if (a->kind < HR_DRAW_ORIGINS) {
            const int8_t *offset = hr_draw_origin(a);
            x += offset[0];
            y += offset[1];
        }
#endif
#if !defined(HR_SINGLE_POSES) && (!defined(HR_ACTOR_GROUPS) || defined(HR_LAYERS))
        if ((uint16_t)(x + 128) >= 288u || (uint16_t)(y + 128) >= 272u) continue;
#endif
#ifdef HR_APPEARANCES
        uint8_t pose = hr_appearance(a);
        if (pose == 255) continue;
#else
        uint8_t pose = a->pose;
#endif
        hr_draw_pose(pose, x, y, a->flip);
#ifdef HR_LAYERS
#ifdef HR_POSE_COUNT
        if (pose >= HR_POSE_COUNT) continue;
#endif
        hr_layers(a, x, y);
#endif
    }
}
