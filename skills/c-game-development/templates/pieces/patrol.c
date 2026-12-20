#include "patrol.h"

uint8_t patrol_step(patrol_t *path, int16_t low, int16_t high, uint8_t speed) {
    if (high <= low) {
        path->position = low;
        return 0;
    }
    if (path->position <= low) {
        path->position = low;
        path->back = 0;
    } else if (path->position >= high) {
        path->position = high;
        path->back = 1;
    }
    if (path->back) {
        if ((uint16_t)(path->position - (uint16_t)low) > speed) {
            path->position -= speed;
            return 0;
        }
        path->position = low;
    } else {
        if ((uint16_t)(high - (uint16_t)path->position) > speed) {
            path->position += speed;
            return 0;
        }
        path->position = high;
    }
    path->back = !path->back;
    return 1;
}
