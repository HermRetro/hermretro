#include "motion.h"

/* Subtract unsigned so even a full reversal fits in 16 bits. */
static int16_t toward(int16_t speed, int16_t target, uint8_t amount) {
    if (speed < target) {
        if ((uint16_t)target - (uint16_t)speed <= amount) return target;
        return speed + amount;
    }
    if ((uint16_t)speed - (uint16_t)target <= amount) return target;
    return speed - amount;
}

int16_t motion_steer(int16_t speed, int16_t target, uint8_t accel, uint8_t drag) {
    return toward(speed, target, target ? accel : drag);
}

int16_t motion_gravity(int16_t speed, uint8_t pull, int16_t terminal) {
    if (terminal >= 0 ? speed >= terminal : speed <= terminal) return terminal;
    return toward(speed, terminal, pull);
}
