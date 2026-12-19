#include "shake.h"

int16_t shake_offset(shake_t *shake, uint8_t strength) {
    int16_t magnitude;
    if (!shake->left) return 0;
    shake->left--;
    if (!strength) return 0;
    shake->seed = (uint8_t)(shake->seed * 5u + 1u);
    /* The low bit alternates. Keep even a one-pixel shake visible. */
    magnitude = 1 + (((uint16_t)strength * (shake->seed >> 1)) >> 7);
    return shake->seed & 1u ? -magnitude : magnitude;
}
