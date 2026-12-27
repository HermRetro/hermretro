# Cards

```python
g = Game(seed=11, guard=0, foe=12)
g.cards.deck(hand=3,energy=2,capacity=24)
g.cards.add("parry",copies=4,play="++guard")
g.cards.add("thrust",copies=3,when="guard>0",play="--guard; foe-=3")
g.cards.add("vault",cost=2,play="foe-=6",exhaust=True)
g.on("pressed & J_A","hr_play_card(0)")
g.on("pressed & J_B","hr_end_turn()")
```

The game starts with a seeded deal. For a tutorial, set shuffle=False.
Use deck_count and deck_hand[slot] to draw the hand. IDs are CARD_parry etc.
Unused slots are CARD_NONE. Check hr_card_cost(id), deck_energy and deck_turn.
Play and discard use zero-based slots. Use hr_discard_card(slot) or hr_draw_card()
for manual moves. A turn discards the hand and refills energy. A depleted pile
recycles its discards. Exhausted cards return only on hr_deck_start().

The owned counts are game fields such as card_parry. Save them to keep the collection.
Loading starts a fresh deal. Use hr_gain_card(CARD_parry,1) or a negative amount to
change the next deck. Up to 128 copies in total and 16 in hand. A rejected play
returns zero and sets deck_error. Conditions should only read state.
