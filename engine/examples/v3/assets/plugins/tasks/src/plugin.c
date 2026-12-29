#include "game_tasks.h"

hr_task_t hr_tasks[HR_TASK_COUNT];
uint8_t camera_task, dialogue_task, input_task;
#if HR_TASK_WALKS
uint8_t hr_actor_task[HR_CAPACITY];
#endif
uint8_t hr_runnable[HR_TASK_GROUPS];
static uint8_t ready[HR_TASK_GROUPS];
static uint8_t leaving;
#ifdef HR_SPRITE_MASK
uint8_t hr_sprites_hidden;
#endif

#define VALID(id) ((id) && (id) <= HR_TASK_COUNT)
#define SLOT(id) hr_tasks[(id) - 1u]
#define GROUP(id) (((id) - 1u) >> 3)
#define MASK(id) (1u << (((id) - 1u) & 7))

static uint8_t in_room(uint8_t id) {
    if (!VALID(id)) return 0;
#ifdef HR_USE_world
    uint8_t room = definitions[id - 1].room;
    return room == 255 || room == stage;
#else
    return 1;
#endif
}

#if defined(HR_TASK_BUTTONS) || defined(HR_TASK_TIMERS)
#include "listeners.h"
#endif

#ifdef HR_TASK_GATES
#include "gates.h"
#endif
#ifdef HR_TASK_THREADS
#include "game_threads.h"
#endif

uint8_t hr_task_active(uint8_t id) BANKED {
    return VALID(id) && (SLOT(id).state == HR_TASK_RUNNING || SLOT(id).state == HR_TASK_PAUSED);
}

uint8_t hr_task_start(uint8_t id) BANKED {
    if (leaving || !in_room(id) || hr_task_active(id)) return 0;
    hr_task_t *job = &SLOT(id);
    job->frame = 1;
    job->step = invoke(id, 0);
    job->state = HR_TASK_RUNNING;
    hr_runnable[GROUP(id)] |= MASK(id);
    return 1;
}

uint8_t hr_task_pause(uint8_t id) BANKED {
    if (!VALID(id) || SLOT(id).state != HR_TASK_RUNNING ||
        HR_TASK_OWNS(id) || HR_TASK_WAITING(id)) return 0;
    SLOT(id).state = HR_TASK_PAUSED;
    hr_runnable[GROUP(id)] &= ~MASK(id);
    return 1;
}

uint8_t hr_task_resume(uint8_t id) BANKED {
    if (!VALID(id) || SLOT(id).state != HR_TASK_PAUSED) return 0;
    SLOT(id).state = HR_TASK_RUNNING;
    hr_runnable[GROUP(id)] |= MASK(id);
    return 1;
}

static void end(uint8_t id, uint8_t state) {
    hr_task_t *job = &SLOT(id);
    ready[GROUP(id)] &= ~MASK(id);
    hr_runnable[GROUP(id)] &= ~MASK(id);
    job->state = state;
    job->step = 0;
#ifdef HR_TASK_GATES
    if (hr_script_owner == id) release_script();
#endif
#ifdef HR_TASK_WAITS
    drop_wait(id);
#endif
#if HR_TASK_WALKS
    if (job->target) {
        hr_actor_task[job->target - 1] = 0;
        job->target = 0;
    }
#endif
#if HR_TASK_PANS
    if (camera_task == id) hr_task_track(id);
#endif
#ifdef HR_USE_interface
    if (dialogue_task == id) hrp_interface_leave();
#endif
    if (input_task == id) input_task = 0;
    invoke(id, state == HR_TASK_DONE ? 254 : 255);
}

uint8_t hr_task_stop(uint8_t id) BANKED {
    if (!hr_task_active(id)) return 0;
    end(id, HR_TASK_STOPPED);
    return 1;
}

void HR(fail)(uint8_t id) BANKED {
    if (hr_task_active(id)) end(id, HR_TASK_FAILED);
}

void HR(leave)(void) BANKED {
    leaving = 1;
    for (uint8_t id = 1; id <= HR_TASK_COUNT; ++id) hr_task_stop(id);
    leaving = 0;
}

void HR(enter)(void) BANKED {
#ifdef HR_SPRITE_MASK
    hr_sprites_hidden = 0;
#endif
    memset(hr_tasks, 0, sizeof(hr_tasks));
    camera_task = dialogue_task = input_task = 0;
#ifdef HR_TASK_GATES
    release_script();
    hr_scene_paused = 0;
#endif
#ifdef HR_TASK_WAITS
    hr_waiting = 0;
    memset(hr_wait_depth, 0, sizeof(hr_wait_depth));
#endif
    memset(ready, 0, sizeof(ready));
    memset(hr_runnable, 0, sizeof(hr_runnable));
#if defined(HR_TASK_BUTTONS) || defined(HR_TASK_TIMERS)
    reset_listeners();
#endif
#if HR_TASK_WALKS
    memset(hr_actor_task, 0, sizeof(hr_actor_task));
#endif
    for (uint8_t id = 1; id <= HR_TASK_COUNT; ++id) {
        if (definitions[id - 1].start) hr_task_start(id);
    }
}

void HR(load)(void) BANKED {
#ifndef HR_USE_world
    HR(leave)();
    HR(enter)();
#endif
}

void HR(restart)(void) BANKED {
#ifndef HR_USE_world
    HR(leave)();
    HR(enter)();
#endif
}

static void run(uint8_t id, uint8_t group, uint8_t bit) {
    hr_task_t *job = &SLOT(id);
    if (job->state != HR_TASK_RUNNING) return;
#ifdef HR_TASK_GATES
    /* Frame zero requests a lock before the first step. Setup events must
       finish before the first draw, even when another task queued them. */
    if (!job->frame) {
        if (!hr_script_lock(id)) return;
        job->frame = 1;
    }
#endif
    uint8_t next = invoke(id, job->step);
    if (!(ready[group] & bit) || next == HR_TASK_BUSY) return;
    if (!next) {
        next = definitions[id - 1].repeat;
        if (!next) {
            end(id, HR_TASK_DONE);
            return;
        }
        job->frame = 1;
    } else if (next != job->step) {
        job->frame = 1;
    } else if (job->frame != 65535u) {
        ++job->frame;
    }
    job->step = next;
}

/* The button mask takes effect before movement. Only Studio callbacks
   execute later, from this same snapshot. Check ready on every turn so
   a task stopped and restarted during a tick waits for the next tick. */
static void run_ready(uint8_t late) {
    for (uint8_t group = 0; group < HR_TASK_GROUPS; ++group) {
        if (!ready[group]) continue;
#ifdef HR_TASK_LATE_INPUT
        uint8_t selected = late ? late_inputs[group] : ~late_inputs[group];
        if (!(ready[group] & selected)) continue;
#else
        (void)late;
        const uint8_t selected = 0xff;
#endif
        uint8_t id = (group << 3) + 1;
        for (uint8_t bit = 1; bit; bit <<= 1, ++id) {
            if (hr_locks) return;
            if (ready[group] & bit & selected) {
                run(id, group, bit);
#ifdef HR_TASK_GATES
                if (HR_TASK_OWNS(id)) return;
#endif
            }
        }
    }
}

#ifdef HR_TASK_LATE_INPUT
void HR(late_input)(void) BANKED {
#ifdef HR_TASK_GATES
    if (!hr_script_owner) run_ready(1);
#else
    run_ready(1);
#endif
    memset(ready, 0, sizeof(ready));
}
#endif

/* Snapshot before invoking anything. New starts wait a tick, and a stop
   clears its queued turn even if the same ID immediately starts again.
   Empty groups skip eight tasks at a time, including every inactive room. */
void HR(update)(void) BANKED {
    input_task = 0;
#ifdef HR_TASK_GATES
    if (hr_script_owner) {
        uint8_t id = hr_script_owner;
        uint8_t group = GROUP(id);
        ready[group] = hr_runnable[group];
        run(id, group, MASK(id));
#ifdef HR_TASK_LATE_INPUT
        memset(ready, 0, sizeof(ready));
#endif
        return;
    }
#endif
#ifdef HR_TASK_BUTTONS
    dispatch_buttons();
#endif
#ifdef HR_TASK_TIMERS
    dispatch_timers();
#endif
    memcpy(ready, hr_runnable, sizeof(ready));
    run_ready(0);
}
