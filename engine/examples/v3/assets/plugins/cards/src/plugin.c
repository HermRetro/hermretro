typedef struct {
    int16_t *copies;
    uint8_t cost, exhaust;
} hr_deck_card_t;
#include "game_cards.h"

/* Draw from the low end and discard to the high end. The total in the
   piles and hand never exceeds the collection at the start of play. */
uint8_t deck_pile[HR_DECK_CAPACITY], deck_hand[HR_HAND];
uint16_t deck_seed;
uint8_t deck_count, deck_stock, deck_discarded, deck_exhausted;
uint8_t deck_energy, deck_turn, deck_error, deck_last;
static uint8_t hr_deck_busy;

static uint8_t hr_deck_reject(uint8_t reason) {
    deck_error = reason;
    return 0;
}

static void hr_deck_shuffle(void) {
#if HR_SHUFFLE
    /* A private stream makes the deal independent of combat or visual effects. */
    uint8_t mask = 127;
    for (uint8_t i = deck_stock; i > 1; --i) {
        uint8_t j;
        while ((mask >> 1) >= i - 1)
            mask >>= 1;
        do {
            deck_seed ^= deck_seed << 7;
            deck_seed ^= deck_seed >> 9;
            deck_seed ^= deck_seed << 8;
            j = deck_seed & mask;
        } while (j >= i);
        uint8_t tmp = deck_pile[i - 1];
        deck_pile[i - 1] = deck_pile[j];
        deck_pile[j] = tmp;
    }
#endif
}

uint8_t hr_card_cost(uint8_t id) BANKED {
    return id < HR_CARD_TYPES ? hr_cards[id].cost : 255;
}

static uint8_t hr_deck_total(void) {
    uint8_t n = 0;
    const hr_deck_card_t *c = hr_cards;
    for (uint8_t i = 0; i < HR_CARD_TYPES; ++i, ++c) {
        if ((uint16_t)*c->copies > HR_DECK_CAPACITY - n) return 255;
        n += *c->copies;
    }
    return n;
}

uint8_t hr_gain_card(uint8_t id, int16_t amount) BANKED {
    if (id >= HR_CARD_TYPES) return hr_deck_reject(CARD_SLOT);
    int16_t *quantity = hr_cards[id].copies;
    uint8_t n = hr_deck_total();
    if (n == 255 || amount < -*quantity || amount > HR_DECK_CAPACITY - n) return hr_deck_reject(CARD_LIMIT);
    *quantity += amount;
    deck_error = 0;
    return 1;
}

static uint8_t hr_deck_draw(void) {
    if (deck_count >= HR_HAND) return hr_deck_reject(CARD_FULL);
    if (!deck_stock) {
        if (!deck_discarded) return hr_deck_reject(CARD_EMPTY);
        deck_stock = deck_discarded;
        deck_discarded = 0;
        memmove(deck_pile, deck_pile + HR_DECK_CAPACITY - deck_stock, deck_stock);
        hr_deck_shuffle();
    }
    deck_hand[deck_count++] = deck_pile[--deck_stock];
    deck_error = 0;
    return 1;
}

uint8_t hr_draw_card(void) BANKED {
    return hr_deck_draw();
}

static void hr_deck_deal(void) {
    deck_energy = HR_ENERGY;
    if (deck_turn < 255) ++deck_turn;
    while (deck_count < HR_HAND && (deck_stock || deck_discarded))
        hr_deck_draw();
    deck_error = 0;
}

uint8_t hr_deck_start(void) BANKED {
    if (hr_deck_busy) return hr_deck_reject(CARD_BUSY);
    uint8_t count = hr_deck_total();
    if (count == 255) return hr_deck_reject(CARD_LIMIT);
    deck_stock = count;
    for (uint8_t i = 0; i < HR_CARD_TYPES; ++i) {
        uint8_t copies = *hr_cards[i].copies;
        while (copies--)
            deck_pile[--count] = i;
    }
    deck_discarded = deck_exhausted = deck_count = deck_turn = 0;
    deck_last = CARD_NONE;
    memset(deck_hand, CARD_NONE, sizeof(deck_hand));
    deck_seed = HR_CARD_SEED;
    hr_deck_shuffle();
    hr_deck_deal();
    return 1;
}

static void hr_deck_remove_card(uint8_t slot, uint8_t exhaust) {
    if (exhaust)
        ++deck_exhausted;
    else
        deck_pile[HR_DECK_CAPACITY - ++deck_discarded] = deck_hand[slot];
    --deck_count;
    for (; slot < deck_count; ++slot)
        deck_hand[slot] = deck_hand[slot + 1];
    deck_hand[slot] = CARD_NONE;
}

uint8_t hr_discard_card(uint8_t slot) BANKED {
    if (hr_deck_busy) return hr_deck_reject(CARD_BUSY);
    if (slot >= deck_count) return hr_deck_reject(CARD_SLOT);
    hr_deck_remove_card(slot, 0);
    deck_error = 0;
    return 1;
}

uint8_t hr_play_card(uint8_t slot) BANKED {
    if (hr_deck_busy) return hr_deck_reject(CARD_BUSY);
    if (slot >= deck_count || deck_hand[slot] >= HR_CARD_TYPES) return hr_deck_reject(CARD_SLOT);
    uint8_t id = deck_hand[slot];
    const hr_deck_card_t *card = hr_cards + id;
    if (card->cost > deck_energy) return hr_deck_reject(CARD_ENERGY);
    if (!hr_card_allowed(id)) return hr_deck_reject(CARD_CONDITION);
    deck_energy -= card->cost;
    deck_last = id;
    hr_deck_remove_card(slot, card->exhaust);
    hr_deck_busy = 1;
    hr_card_action(id);
    hr_deck_busy = deck_error = 0;
    return 1;
}

uint8_t hr_end_turn(void) BANKED {
    if (hr_deck_busy) return hr_deck_reject(CARD_BUSY);
    while (deck_count)
        hr_deck_remove_card(deck_count - 1, 0);
    hr_deck_deal();
    return 1;
}

void HR(init)(void) BANKED {
    hr_deck_start();
}
void HR(load)(void) BANKED {
    hr_deck_start();
}
void HR(restart)(void) BANKED {
    hr_deck_start();
}
