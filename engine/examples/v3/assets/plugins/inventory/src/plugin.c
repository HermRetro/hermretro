#include "game_items.h"

uint8_t item_error, item_order[HR_ITEMS];

void HR(init)(void) BANKED {
    item_error = 0;
    for (uint8_t i = 0; i < HR_ITEMS; ++i)
        item_order[i] = i;
}

void HR(load)(void) BANKED {
    HR(init)();
}

static uint8_t hr_item_reject(uint8_t error) {
    item_error = error;
    return 0;
}

static uint8_t hr_item_worn(const hr_item_t *item) {
#if HR_EQUIP
    return item->slot < HR_EQUIP && *hr_gear[item->slot] == item->code && *item->quantity > 0;
#else
    (void)item;
    return 0;
#endif
}

uint8_t hr_equipped(uint8_t id) BANKED {
    return id < HR_ITEMS && hr_item_worn(&hr_items[id]);
}

uint8_t hr_equip(uint8_t id) BANKED {
#if HR_EQUIP
    if (id >= HR_ITEMS) return hr_item_reject(ITEM_UNAVAILABLE);
    const hr_item_t *item = &hr_items[id];
    if (item->slot >= HR_EQUIP) return hr_item_reject(ITEM_UNAVAILABLE);
    if (*item->quantity < 1) return hr_item_reject(ITEM_MISSING);
    *hr_gear[item->slot] = hr_item_worn(item) ? -1 : (int16_t)item->code;
    item_error = 0;
    return 1;
#else
    (void)id;
    return hr_item_reject(ITEM_UNAVAILABLE);
#endif
}

uint8_t hr_bonus(uint8_t defense) BANKED {
    uint16_t sum = 0;
    const hr_item_t *item = hr_items;
    for (uint8_t i = 0; i < HR_ITEMS; ++i, ++item) {
        if (hr_item_worn(item)) sum += defense ? item->defense : item->attack;
    }
    return sum > 255 ? 255 : sum;
}

/* Validate the entire transaction before changing any balances. */
static uint8_t hr_item_available(const hr_item_t *item, uint16_t amount) {
    if (*item->quantity < 0 || (uint16_t)*item->quantity < amount) return hr_item_reject(ITEM_MISSING);
    if (*item->quantity == amount && hr_item_worn(item)) return hr_item_reject(ITEM_EQUIPPED);
    return 1;
}

static uint8_t hr_item_fits(const hr_item_t *item, uint16_t amount) {
    if (amount > item->maximum || (uint16_t)*item->quantity > item->maximum - amount)
        return hr_item_reject(ITEM_FULL);
    return 1;
}

uint8_t hr_give(uint8_t id, int16_t amount) BANKED {
    if (id >= HR_ITEMS) return hr_item_reject(ITEM_UNAVAILABLE);
    const hr_item_t *item = &hr_items[id];
    if (amount < 0 ? !hr_item_available(item, 0u - (uint16_t)amount) : !hr_item_fits(item, amount)) return 0;
    *item->quantity += amount;
    item_error = 0;
    return 1;
}

uint8_t hr_buy(uint8_t id) BANKED {
    if (id >= HR_ITEMS) return hr_item_reject(ITEM_UNAVAILABLE);
    const hr_item_t *item = &hr_items[id];
    if (*hr_purse < 0 || (uint16_t)*hr_purse < item->price) return hr_item_reject(ITEM_MONEY);
    if (!hr_item_fits(item, 1)) return 0;
    ++*item->quantity;
    *hr_purse -= item->price;
    item_error = 0;
    return 1;
}

uint8_t hr_sell(uint8_t id) BANKED {
    if (id >= HR_ITEMS) return hr_item_reject(ITEM_UNAVAILABLE);
    const hr_item_t *item = &hr_items[id];
    if (!hr_item_available(item, 1)) return 0;
    uint16_t gain = item->price >> 1;
    if (!gain) return hr_item_reject(ITEM_UNAVAILABLE);
    if ((uint16_t)*hr_purse > 32767u - gain) return hr_item_reject(ITEM_MONEY);
    --*item->quantity;
    *hr_purse += gain;
    item_error = 0;
    return 1;
}

uint8_t hr_craft(uint8_t id) BANKED {
    if (id >= HR_ITEMS) return hr_item_reject(ITEM_UNAVAILABLE);
    const hr_item_t *item = &hr_items[id];
    if (!item->count) return hr_item_reject(ITEM_UNAVAILABLE);
    if (!hr_item_fits(item, item->produces)) return 0;
    const hr_part_t *recipe = hr_parts + item->first;
    for (uint8_t i = 0; i < item->count; ++i)
        if (!hr_item_available(&hr_items[recipe[i].kind], recipe[i].amount)) return 0;
    for (uint8_t i = 0; i < item->count; ++i)
        *hr_items[recipe[i].kind].quantity -= recipe[i].amount;
    *item->quantity += item->produces;
    item_error = 0;
    return 1;
}

uint8_t hr_use(uint8_t id) BANKED {
    if (id >= HR_ITEMS) return hr_item_reject(ITEM_UNAVAILABLE);
    const hr_item_t *item = &hr_items[id];
    if (!item->heal && !item->action) return hr_equip(id);
    if (!hr_item_available(item, 1)) return 0;
#ifdef HR_PLAYER
    if (item->heal) {
        if (hero.health >= hero.max_health && !item->action) return hr_item_reject(ITEM_FULL);
        uint16_t hp = (uint16_t)hero.health + item->heal;
        hero.health = hp < hero.max_health ? hp : hero.max_health;
    }
#endif
    --*item->quantity;
    item_error = 0;
    if (item->action) hr_item_action(id);
    return 1;
}

#if HR_ITEMS > 1
static uint8_t hr_item_earlier(uint8_t mode, const hr_item_t *a, const hr_item_t *b) {
    if (mode == SORT_QUANTITY && *a->quantity != *b->quantity) return *a->quantity > *b->quantity;
    if (mode == SORT_PRICE && a->price != b->price) return a->price > b->price;
    return a->rank < b->rank;
}

void hr_sort(uint8_t mode) BANKED {
    for (uint8_t i = 1; i < HR_ITEMS; ++i) {
        uint8_t j = i, id = item_order[i];
        while (j && hr_item_earlier(mode, &hr_items[id], &hr_items[item_order[j - 1]])) {
            item_order[j] = item_order[j - 1];
            --j;
        }
        item_order[j] = id;
    }
}
#else
void hr_sort(uint8_t mode) BANKED {
    (void)mode;
}
#endif
