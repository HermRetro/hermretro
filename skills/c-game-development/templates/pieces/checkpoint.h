#ifndef CHECKPOINT_H
#define CHECKPOINT_H

#include <stdint.h>

/* Reserve a RAM buffer the size of your own restart data. No heap or cartridge writes.
   checkpoint_t point = { &backup, sizeof backup, 0 }; use separate, non-overlapping
   objects. Store plain state, not pointers into mutable data. Zero saved to clear. */
typedef struct {
    void *buffer;
    uint16_t capacity, saved;
} checkpoint_t;

uint8_t checkpoint_store(checkpoint_t *point, const void *state, uint16_t bytes);
uint8_t checkpoint_restore(const checkpoint_t *point, void *state, uint16_t bytes);

#endif
