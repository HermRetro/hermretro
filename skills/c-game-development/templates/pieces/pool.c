#include "pool.h"

void pool_init(pool_t *pool, uint8_t *links, uint8_t count) {
    pool->next = links;
    pool->count = count;
    pool->first = POOL_NONE;
    while (count) {
        links[--count] = pool->first;
        pool->first = count;
    }
}

uint8_t pool_take(pool_t *pool) {
    uint8_t slot = pool->first;
    if (slot == POOL_NONE) return POOL_NONE;
    pool->first = pool->next[slot];
    pool->next[slot] = slot;
    return slot;
}

uint8_t pool_live(const pool_t *pool, uint8_t slot) {
    return slot < pool->count && pool->next[slot] == slot;
}

void pool_release(pool_t *pool, uint8_t slot) {
    if (!pool_live(pool, slot)) return;
    pool->next[slot] = pool->first;
    pool->first = slot;
}
