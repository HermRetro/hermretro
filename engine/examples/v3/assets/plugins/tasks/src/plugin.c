#include "game_tasks.h"

hr_task_t hr_tasks[HR_TASK_COUNT];
uint8_t camera_task, dialogue_task, input_task;
#if HR_TASK_WALKS
uint8_t hr_actor_task[HR_CAPACITY];
#endif
static uint16_t ready;
static uint8_t leaving;

#define VALID(id) ((id) && (id) <= HR_TASK_COUNT)
#define SLOT(id) hr_tasks[(id) - 1u]
#define MASK(id) ((uint16_t)1u << ((id) - 1u))

uint8_t hr_task_active(uint8_t id) BANKED {
    return VALID(id) && (SLOT(id).state == HR_TASK_RUNNING || SLOT(id).state == HR_TASK_PAUSED);
}

uint8_t hr_task_start(uint8_t id) BANKED {
    if (leaving || !VALID(id) || hr_task_active(id)) return 0;
#ifdef HR_USE_world
    uint8_t room = definitions[id - 1].room;
    if (room != 255 && room != stage) return 0;
#endif
    hr_task_t *job = &SLOT(id);
    job->frame = 1;
    job->step = invoke(id, 0);
    job->state = HR_TASK_RUNNING;
    return 1;
}

uint8_t hr_task_pause(uint8_t id) BANKED {
    if (!VALID(id) || SLOT(id).state != HR_TASK_RUNNING) return 0;
    SLOT(id).state = HR_TASK_PAUSED;
    return 1;
}

uint8_t hr_task_resume(uint8_t id) BANKED {
    if (!VALID(id) || SLOT(id).state != HR_TASK_PAUSED) return 0;
    SLOT(id).state = HR_TASK_RUNNING;
    return 1;
}

static void end(uint8_t id, uint8_t state) {
    hr_task_t *job = &SLOT(id);
    ready &= ~MASK(id);
    job->state = state;
    job->step = 0;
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

#if HR_TASK_WALKS
void HR(fail)(uint8_t id) BANKED {
    if (hr_task_active(id)) end(id, HR_TASK_FAILED);
}
#endif

void HR(leave)(void) BANKED {
    leaving = 1;
    for (uint8_t id = 1; id <= HR_TASK_COUNT; ++id) hr_task_stop(id);
    leaving = 0;
}

void HR(enter)(void) BANKED {
    memset(hr_tasks, 0, sizeof(hr_tasks));
    camera_task = dialogue_task = input_task = 0;
    ready = 0;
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

/* One decision per running task per simulation update. A start inside a
   callback takes effect on the next update, independent of declaration order.
   Stopping clears that bit even if the callback immediately reuses the ID. */
void HR(update)(void) BANKED {
    input_task = 0;
    ready = 0;
    for (uint8_t id = 1; id <= HR_TASK_COUNT; ++id) {
        if (SLOT(id).state == HR_TASK_RUNNING) ready |= MASK(id);
    }
    for (uint8_t id = 1; id <= HR_TASK_COUNT; ++id) {
        hr_task_t *job = &SLOT(id);
        if (hr_locks) break;
        if (!(ready & MASK(id)) || job->state != HR_TASK_RUNNING) continue;
        uint8_t next = invoke(id, job->step);
        if (!(ready & MASK(id)) || next == HR_TASK_BUSY) continue;
        if (!next) {
            next = definitions[id - 1].repeat;
            if (!next) {
                end(id, HR_TASK_DONE);
                continue;
            }
            job->frame = 1;
        } else if (next != job->step) {
            job->frame = 1;
        } else if (job->frame != 65535u) {
            ++job->frame;
        }
        job->step = next;
    }
}
