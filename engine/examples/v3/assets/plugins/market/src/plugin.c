typedef struct {
    int16_t *stock;
    int16_t capacity, price, scarcity, spread;
    uint8_t item;
} Stall;

typedef struct {
    int16_t *timer;
    int16_t period;
    uint8_t first, count;
} Batch;

typedef struct {
    uint8_t stall;
    int16_t count;
} Change;
#include "game_market.h"

uint8_t market_error, market_blocked;

static uint8_t reject(uint8_t reason) {
    market_error = reason;
    return 0;
}

/* Buyers pay the current price. A seller receives the price after the
   stock returns, minus the spread. Round trips cannot create money. */
static int16_t quote(uint8_t id, int16_t amount) {
    if (id >= HR_STALLS || !amount || amount < -99 || amount > 99) return reject(MARKET_LIMIT);
    const Stall *s = &hr_stalls[id];
    int16_t stock = *s->stock;
    if (stock < 0 || stock > s->capacity || amount > stock || amount < stock - s->capacity)
        return reject(MARKET_STOCK);
    int16_t shortage = s->capacity - stock;
    int16_t total = 0;
    while (amount) {
        uint8_t buying = amount > 0;
        if (!buying) --shortage;
        int16_t unit = s->price + shortage * s->scarcity;
        if (!buying) unit -= s->spread;
        if (total > 32767 - unit) return reject(MARKET_LIMIT);
        total += unit;
        if (buying) ++shortage;
        amount += buying ? -1 : 1;
    }
    market_error = 0;
    return total;
}

int16_t hr_quote(uint8_t id, int16_t amount) BANKED {
    return quote(id, amount);
}

uint8_t hr_trade(uint8_t id, int16_t amount) BANKED {
    int16_t cost = quote(id, amount);
    if (!cost) return 0;
    const Stall *s = &hr_stalls[id];
    if (*hr_wallet < 0 || (amount > 0 ? *hr_wallet < cost : *hr_wallet > 32767 - cost))
        return reject(MARKET_FUNDS);
    /* Inventory is the final fallible operation, including stack and equipment checks. */
    if (!hr_give(s->item, amount)) return reject(MARKET_ITEMS);
    *hr_wallet += amount > 0 ? -cost : cost;
    *s->stock -= amount;
    return 1;
}

#if HR_PRODUCERS
static uint8_t produce(const Batch *batch) {
    const Change *changes = hr_trades + batch->first;
    for (uint8_t i = 0; i < batch->count; ++i) {
        const Stall *s = hr_stalls + changes[i].stall;
        int16_t stock = *s->stock, value = changes[i].count;
        if (stock < 0 || stock > s->capacity || value < -stock || value > s->capacity - stock) return 0;
    }
    for (uint8_t i = 0; i < batch->count; ++i)
        *hr_stalls[changes[i].stall].stock += changes[i].count;
    return 1;
}
#endif

uint8_t hr_produce(uint8_t id) BANKED {
#if HR_PRODUCERS
    if (id >= HR_PRODUCERS) return reject(MARKET_LIMIT);
    if (!produce(hr_recipes + id)) return reject(MARKET_STOCK);
    market_error = 0;
    return 1;
#else
    (void)id;
    return reject(MARKET_LIMIT);
#endif
}

void HR(update)(void) BANKED {
#if HR_PRODUCERS
    const Batch *batch = hr_recipes;
    for (uint8_t i = 0; i < HR_PRODUCERS; ++i, ++batch) {
        if (!batch->timer) continue;
        if ((uint16_t)*batch->timer < batch->period - 1)
            ++*batch->timer;
        else {
            *batch->timer = 0;
            if (!produce(batch) && market_blocked < 255) ++market_blocked;
        }
    }
#endif
}

void HR(load)(void) BANKED {
    market_error = market_blocked = 0;
}
void HR(restart)(void) BANKED {
    market_error = market_blocked = 0;
}
