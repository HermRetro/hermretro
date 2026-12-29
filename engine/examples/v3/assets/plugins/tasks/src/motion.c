#if HR_TASK_PANS || HR_TASK_WALKS
/* Use a full product even for worlds wider than 255px. The endpoints
   are nonnegative world coordinates and the final update lands exactly. */
static int16_t position(int16_t from, int16_t to, uint16_t frame, uint16_t duration) {
    if (frame >= duration) return to;
    return from + (((int32_t)to - from) * frame / duration);
}
#endif

#if HR_TASK_PANS
uint8_t hr_task_pan(uint8_t id, int16_t x, int16_t y, uint16_t duration, uint8_t next) BANKED {
    if (!id || id > HR_TASK_COUNT || !duration || x < 0 || y < 0) return 0;
    hr_task_t *job = &hr_tasks[id - 1];
    if (job->frame == 1) {
        if ((camera_task || camera_locked) && camera_task != id) return HR_TASK_BUSY;
        camera_task = id;
        job->x = camera_x + 80;
        job->y = camera_y + 72;
    }
    hr_frame_camera(position(job->x, x, job->frame, duration), position(job->y, y, job->frame, duration));
    return job->frame >= duration ? next : job->step;
}

void hr_task_track(uint8_t id) BANKED {
    if (id && (!camera_task || camera_task == id)) {
        camera_task = 0;
        hr_track();
    }
}
#endif

#if HR_TASK_FOCUS
/* A focus move holds its endpoint after the task completes. While moving
   it participates in the same ownership rules as a timed pan. */
uint8_t hr_task_focus(uint8_t id, int16_t x, int16_t y, uint8_t rate, uint8_t next) BANKED {
    if (!id || id > HR_TASK_COUNT) return 0;
    hr_task_t *job = &hr_tasks[id - 1];
    if (job->frame == 1) {
        if (camera_task && camera_task != id) return HR_TASK_BUSY;
        camera_task = id;
        job->x = x < 0 ? 0 : x;
        job->y = y < 0 ? 0 : y;
        job->fraction = 0;
    }
    if (rate) {
        uint16_t distance = job->fraction + rate;
        job->fraction = distance & 15;
        if (!hr_camera_towards(job->x, job->y, distance >> 4)) return job->step;
    } else {
        hr_frame_camera(job->x, job->y);
    }
    camera_task = 0;
    return next;
}
#endif

#if HR_TASK_WALKS
uint8_t hr_task_walk(uint8_t id, uint8_t kind, int16_t x, int16_t y, uint16_t duration, uint8_t next) BANKED {
    if (!id || id > HR_TASK_COUNT || !duration || x < 0 || y < 0) return 0;
    hr_task_t *job = &hr_tasks[id - 1];
    if (job->frame == 1) {
        uint8_t i = 0;
        while (i < actor_count && (!actors[i].enabled || actors[i].kind != kind)) ++i;
        if (i == actor_count || x > world_width - actors[i].w || y > world_height - actors[i].h) {
            HR(fail)(id);
            return 0;
        }
        if (HR_TASK_DRIVES(i)) return HR_TASK_BUSY;
        hr_actor_task[i] = id;
        job->target = i + 1;
        job->x = actors[i].x;
        job->y = actors[i].y;
    }
    uint8_t slot = job->target - 1;
    if (slot >= actor_count || !actors[slot].enabled || actors[slot].kind != kind) {
        HR(fail)(id);
        return 0;
    }
    hr_actor_t *a = actors + slot;
    a->x = position(job->x, x, job->frame, duration);
    a->y = position(job->y, y, job->frame, duration);
    a->vx = a->vy = a->xs = a->ys = 0;
    if (job->frame < duration) return job->step;
    /* Keep controllers and AI off the landing pixel until the next tick. */
    a->ignore |= HR_TASK_MOVED;
    hr_actor_task[slot] = job->target = 0;
    return next;
}
#endif
