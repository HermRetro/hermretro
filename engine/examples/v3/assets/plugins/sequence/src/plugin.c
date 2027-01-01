#include "game_dispatch.h"

uint8_t scene, scene_result;
uint16_t scene_frame;
static uint8_t hr_scene_cue, hr_scene_skip_mask;
#if HR_TASK_PANS
static int16_t saved_focus_x, saved_focus_y;
#endif

uint8_t hr_scene(uint8_t id) BANKED {
    if (scene || hr_locks) return 0;
    hr_scene_cue = hr_scene_first_step(id, &hr_scene_skip_mask);
    if (!hr_scene_cue) return 0;
#ifdef HR_NOTICES
    if (message_left) hrp_interface_leave();
#endif
    scene = id;
#if HR_TASK_PANS
    /* A cutscene borrows the camera from a suspended task. */
    saved_focus_x = focus_x;
    saved_focus_y = focus_y;
#endif
    scene_result = 0;
    scene_frame = 1;
    hr_locks |= HR_LOCK_SCENE;
    return 1;
}

static void hr_scene_end_scene(uint8_t result) {
    if (!scene) return;
    uint8_t id = scene;
    scene_result = result;
    scene = 0;
    hr_locks &= ~HR_LOCK_SCENE;
#ifdef HR_USE_interface
    if (dialogue) hrp_interface_leave();
#endif
#ifdef HR_USE_camera
#if HR_TASK_PANS
    if (camera_task) hr_frame_camera(saved_focus_x, saved_focus_y);
    else
#endif
    if (result != SCENE_DONE) hr_track();
#endif
    hr_scene_completed(id, result);
}

void hr_cancel_scene(void) BANKED {
    hr_scene_end_scene(SCENE_CANCEL);
}
void HR(leave)(void) BANKED {
    hr_cancel_scene();
}
void HR(load)(void) BANKED {
    hr_cancel_scene();
}

void HR(input)(void) BANKED {
    if (!scene || paused) return;
    if (pressed & hr_scene_skip_mask) {
        hr_consume(0xff);
        hr_scene_end_scene(SCENE_SKIP);
        return;
    }
#ifdef HR_USE_interface
    if (dialogue) return;
#endif
    uint8_t id = scene;
    uint8_t next = hr_scene_next_step(hr_scene_cue);
    if (scene != id) return;
    if (!next) {
        hr_scene_end_scene(SCENE_DONE);
        return;
    }
    if (hr_scene_cue != next) {
        scene_frame = 1;
        hr_scene_cue = next;
    } else if (scene_frame != 65535u)
        ++scene_frame;
}
