#include "checkpoint.h"

#include <string.h>

uint8_t checkpoint_store(checkpoint_t *point, const void *state, uint16_t bytes) {
    if (!bytes || bytes > point->capacity) return 0;
    memcpy(point->buffer, state, bytes);
    point->saved = bytes;
    return 1;
}

uint8_t checkpoint_restore(const checkpoint_t *point, void *state, uint16_t bytes) {
    if (!bytes || bytes != point->saved || bytes > point->capacity) return 0;
    memcpy(state, point->buffer, bytes);
    return 1;
}
