#include "camera.h"

int16_t camera_follow(int16_t origin, int16_t target, uint8_t near_edge, uint8_t far_edge,
                      int16_t limit, uint8_t step) {
    int16_t goal;
    if (limit <= 0) return 0;
    if (origin < 0) origin = 0;
    if (origin > limit) origin = limit;
    if (target < 0) target = 0;
    if (target - origin < near_edge) {
        goal = target > near_edge ? target - near_edge : 0;
        if (step && origin - goal > step) return origin - step;
        return goal;
    }
    if (target - origin > far_edge) {
        goal = target - far_edge;
        if (goal > limit) goal = limit;
        if (step && goal - origin > step) return origin + step;
        return goal;
    }
    return origin;
}
