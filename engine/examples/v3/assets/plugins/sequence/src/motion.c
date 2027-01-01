#if HR_LANES
typedef struct {
    int16_t x, y;
    uint8_t index;
} Start;
static Start origin[HR_LANES];

static int16_t position(int16_t from, int16_t to, uint16_t duration) {
    if (scene_frame >= duration) return to;
    return from + (((int32_t)to - from) * scene_frame / duration);
}

#ifdef HR_USE_actors
void hr_walk(uint8_t lane, uint8_t kind, int16_t x, int16_t y, uint16_t duration) BANKED {
    if (lane >= HR_LANES || !scene || scene_frame > duration) return;
    Start *start = origin + lane;
    if (scene_frame == 1) {
        uint8_t i = 0;
        while (i < actor_count && (!actors[i].enabled || actors[i].kind != kind))
            ++i;
        if (i == actor_count || x > world_width - actors[i].w || y > world_height - actors[i].h) {
            hr_cancel_scene();
            return;
        }
#if HR_TASK_WALKS
        if (hr_actor_task[i]) {
            hr_cancel_scene();
            return;
        }
#endif
        start->index = i;
        start->x = actors[i].x;
        start->y = actors[i].y;
    }
    hr_actor_t *a = actors + start->index;
    a->x = position(start->x, x, duration);
    a->y = position(start->y, y, duration);
    a->vx = a->vy = a->xs = a->ys = 0;
}
#endif

void hr_pan(uint8_t lane, int16_t x, int16_t y, uint16_t duration) BANKED {
    if (lane >= HR_LANES || !scene || scene_frame > duration) return;
    Start *start = origin + lane;
    if (scene_frame == 1) {
        start->x = camera_x + 80;
        start->y = camera_y + 72;
    }
    x = position(start->x, x, duration);
    y = position(start->y, y, duration);
#ifdef HR_USE_camera
    hr_frame_camera(x, y);
#else
    camera_x = x - 80;
    camera_y = y - 72;
#endif
}
#endif
