#include "tween.h"

uint16_t tween_progress(uint8_t elapsed, uint8_t duration, uint8_t curve) {
    uint16_t t;
    if (elapsed >= duration) return 256;
    t = ((uint16_t)elapsed << 8) / duration;
    if (curve == TWEEN_IN) return (t * t) >> 8;
    if (curve == TWEEN_OUT) return 2 * t - ((t * t) >> 8);
    if (curve != TWEEN_IN_OUT) return t;
    if (t < 128) return (t * t) >> 7;
    t = 256 - t;
    return 256 - ((t * t) >> 7);
}

int16_t tween_value(int16_t from, int16_t to, uint16_t progress) {
    uint16_t span, offset;
    if (progress >= 256) return to;
    span = from < to ? (uint16_t)to - from : (uint16_t)from - to;
    /* Split into bytes so the product needs no long arithmetic. */
    offset = (span >> 8) * progress + (((span & 255u) * progress) >> 8);
    return (int16_t)(from < to ? from + offset : from - offset);
}
