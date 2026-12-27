#include "game_ghost.h"

typedef struct {
    int16_t x, y;
    uint8_t pose, flip;
} Sample;

static Sample frames[HR(samples)];
static uint8_t delay_left;
uint16_t ghost_count, ghost_index;
int16_t ghost_x, ghost_y;
uint8_t ghost_playing, ghost_recording, ghost_done;

void hr_stop_ghost(void) BANKED {
    ghost_playing = ghost_recording = delay_left = 0;
}

void HR(enter)(void) BANKED {
    hr_stop_ghost();
    ghost_count = ghost_index = ghost_done = 0;
}

void HR(load)(void) BANKED {
    HR(enter)();
}

void hr_record(void) BANKED {
    HR(enter)();
    ghost_recording = 1;
}

static void show(void) {
    const Sample *frame = &frames[ghost_index];
    ghost_x = frame->x;
    ghost_y = frame->y;
    delay_left = HR(every);
}

void hr_replay(void) BANKED {
    hr_stop_ghost();
    if (!ghost_count) return;
    ghost_done = ghost_index = 0;
    ghost_playing = 1;
    show();
}

void HR(animate)(void) BANKED {
    if (HR_GHOST_STOP) {
        hr_stop_ghost();
        return;
    }
    if (HR_GHOST_PLAY) {
        hr_replay();
        return;
    }
    if (HR_GHOST_RECORD) hr_record();
    if (ghost_recording) {
        if (delay_left) {
            --delay_left;
            return;
        }
        Sample *frame = &frames[ghost_count++];
        frame->x = HR_GHOST_X;
        frame->y = HR_GHOST_Y;
        frame->pose = HR_GHOST_POSE;
        frame->flip = HR_GHOST_FLIP;
        delay_left = HR(every) - 1;
        if (ghost_count == HR(samples)) ghost_recording = 0;
    } else if (ghost_playing && !--delay_left) {
        if (++ghost_index == ghost_count) {
#if hrp_ghost_loop
            ghost_index = 0;
#else
            ghost_playing = 0;
            ghost_done = 1;
            return;
#endif
        }
        show();
    }
}

void HR(render)(void) BANKED {
    if (!ghost_playing) return;
    const Sample *frame = &frames[ghost_index];
    hr_draw(frame->pose, ghost_x - camera_x, ghost_y - camera_y, frame->flip);
}
