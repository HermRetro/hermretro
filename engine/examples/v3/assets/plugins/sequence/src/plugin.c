#include "game_dispatch.h"

uint8_t scene, scene_result;
uint16_t scene_frame;
static uint8_t cue, skip_mask;

uint8_t hr_scene(uint8_t id) BANKED {
    if (scene || hr_locks) return 0;
    cue = first_step(id, &skip_mask);
    if (!cue) return 0;
    scene = id;
    scene_result = 0;
    scene_frame = 1;
    hr_locks |= HR_LOCK_SCENE;
    return 1;
}

static void end_scene(uint8_t result) {
    if (!scene) return;
    uint8_t id = scene;
    scene_result = result;
    scene = 0;
    hr_locks &= ~HR_LOCK_SCENE;
#ifdef HR_USE_interface
    if (dialogue) hrp_interface_leave();
#endif
#ifdef HR_USE_camera
    if (result != SCENE_DONE) hr_track();
#endif
    completed(id, result);
}

void hr_cancel_scene(void) BANKED {
    end_scene(SCENE_CANCEL);
}
void HR(leave)(void) BANKED {
    hr_cancel_scene();
}
void HR(load)(void) BANKED {
    hr_cancel_scene();
}

void HR(input)(void) BANKED {
    if (!scene || paused) return;
    if (pressed & skip_mask) {
        hr_consume(0xff);
        end_scene(SCENE_SKIP);
        return;
    }
#ifdef HR_USE_interface
    if (dialogue) return;
#endif
    uint8_t id = scene;
    uint8_t next = next_step(cue);
    if (scene != id) return;
    if (!next) {
        end_scene(SCENE_DONE);
        return;
    }
    if (cue != next) {
        scene_frame = 1;
        cue = next;
    } else if (scene_frame != 65535u)
        ++scene_frame;
}
