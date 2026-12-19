#include "impact.h"

int16_t impact_bounce(int16_t incoming, uint8_t loss) {
    if (incoming > loss) return loss - incoming;
    if (incoming >= -(int16_t)loss) return 0;
    if (incoming == INT16_MIN && !loss) return INT16_MAX;
    return -(incoming + loss);
}

int16_t impact_push(int16_t speed, int16_t impulse, int16_t limit) {
    if (limit <= 0) return 0;
    if (impulse > 0 && speed > limit - impulse) return limit;
    if (impulse < 0 && speed < -limit - impulse) return -limit;
    speed += impulse;
    if (speed > limit) return limit;
    return speed < -limit ? -limit : speed;
}
