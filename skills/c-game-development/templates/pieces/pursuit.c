#include "pursuit.h"

int16_t pursuit_axis(int16_t position, int16_t target, int8_t speed, uint8_t gap) {
    uint16_t distance;
    int16_t move = speed;
    if (position == target || !speed) return 0;
    distance = position < target ? (uint16_t)target - position : (uint16_t)position - target;
    if (speed > 0) {
        if (distance <= gap) return 0;
        distance -= gap;
        if (distance < (uint8_t)speed) move = distance;
    } else if (gap) {
        if (distance >= gap) return 0;
        if (gap - distance < (uint16_t)-move) move = -(int16_t)(gap - distance);
    }
    return position < target ? move : -move;
}
