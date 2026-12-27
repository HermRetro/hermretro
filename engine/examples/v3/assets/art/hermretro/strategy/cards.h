#define CARD_SLOT 1
#define CARD_EMPTY 2
#define CARD_FULL 3
#define CARD_ENERGY 4
#define CARD_CONDITION 5
#define CARD_LIMIT 6
#define CARD_BUSY 7
#define CARD_NONE 255

extern uint8_t deck_pile[HR_DECK_CAPACITY], deck_hand[HR_HAND];
extern uint16_t deck_seed;
extern uint8_t deck_count, deck_stock, deck_discarded, deck_exhausted;
extern uint8_t deck_energy, deck_turn, deck_error, deck_last;
uint8_t hr_card_allowed(uint8_t id) BANKED;
void hr_card_action(uint8_t id) BANKED;
uint8_t hr_gain_card(uint8_t id, int16_t amount) BANKED;
uint8_t hr_deck_start(void) BANKED;
uint8_t hr_card_cost(uint8_t id) BANKED;
uint8_t hr_draw_card(void) BANKED;
uint8_t hr_play_card(uint8_t slot) BANKED;
uint8_t hr_discard_card(uint8_t slot) BANKED;
uint8_t hr_end_turn(void) BANKED;
