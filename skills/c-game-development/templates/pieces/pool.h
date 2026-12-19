#ifndef POOL_H
#define POOL_H

#include <stdint.h>

/* Supply one byte per slot, separate from your objects. A live slot points to itself.
   Initialize each object when taken. Released indices may be reused immediately. */
#define POOL_NONE 255u

typedef struct {
    uint8_t *next;
    uint8_t count, first;
} pool_t;

void pool_init(pool_t *pool, uint8_t *links, uint8_t count);
uint8_t pool_take(pool_t *pool); /* POOL_NONE when full */
uint8_t pool_live(const pool_t *pool, uint8_t slot);
void pool_release(pool_t *pool, uint8_t slot);

#endif
