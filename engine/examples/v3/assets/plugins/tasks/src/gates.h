/* A script lock belongs to one running task, including across waits.
   It does not stop the scheduler, camera, music or drawing. */
uint8_t hr_script_owner, hr_script_depth, hr_scene_paused;

static void release_script(void) {
    hr_script_owner = hr_script_depth = 0;
}

#ifdef HR_TASK_WAITS
uint8_t hr_wait_depth[HR_TASK_COUNT], hr_waiting;

static void drop_wait(uint8_t id) {
    if (HR_TASK_WAITING(id)) {
        HR_TASK_WAITING(id) = 0;
        --hr_waiting;
    }
}

/* A join yields script execution so its dependency can run. The controller
   stays blocked until the caller reacquires its depth or is cancelled. */
uint8_t hr_task_wait(uint8_t id, uint8_t other) BANKED {
    if (!VALID(id) || !VALID(other) || id == other) return 0;
    if (hr_task_active(other)) {
        if (HR_TASK_OWNS(id)) {
            HR_TASK_WAITING(id) = hr_script_depth;
            ++hr_waiting;
            release_script();
        }
        return 1;
    }
    if (HR_TASK_WAITING(id)) {
        if (hr_script_owner) return 1;
        hr_script_owner = id;
        hr_script_depth = HR_TASK_WAITING(id);
        drop_wait(id);
    }
    return 0;
}
#endif

uint8_t hr_script_lock(uint8_t id) BANKED {
    if (!VALID(id) || SLOT(id).state != HR_TASK_RUNNING) return 0;
    if ((hr_script_owner && hr_script_owner != id) || HR_TASK_WAITING(id)) return 0;
    if (hr_script_depth == 255) {
        hrp_tasks_fail(id);
        return 0;
    }
    hr_script_owner = id;
    ++hr_script_depth;
    return 1;
}

void hr_script_unlock(uint8_t id) BANKED {
    if (id && hr_script_owner == id && !--hr_script_depth) release_script();
}
