typedef struct {
    uint8_t damage, heal, cost, guard, poison, stun, quick;
} hr_battle_move_t;
typedef struct {
    uint16_t hp;
    uint8_t speed;
    uint16_t first;
    uint8_t count;
} hr_battle_foe_t;

#include "game_battle.h"

uint8_t battling, battle_result, battle_reward_full, battle_denied, battle_foe;
uint16_t foe_hp, battle_round;
static uint8_t hr_battle_poisoned, hr_battle_stunned, hr_battle_turn;

void HR(leave)(void) BANKED {
    battling = 0;
}
void HR(load)(void) BANKED {
    battling = 0;
}

uint8_t hr_battle(uint8_t foe) BANKED {
    if (battling || dialogue || foe >= HR_FOES || battle_hp <= 0) return 0;
    battle_foe = foe;
    foe_hp = hr_battle_opponents[foe].hp;
    battle_result = battle_reward_full = battle_denied = 0;
    hr_battle_poisoned = hr_battle_stunned = hr_battle_turn = 0;
    battle_round = 1;
    battling = 1;
    hr_show(MSG_hrFight);
    return 1;
}

static void hr_battle_attack(const hr_battle_move_t *move, uint8_t id) {
    battle_mp -= move->cost;
    uint16_t power = move->damage;
#if HR_EQUIP
    if (power) power += hr_bonus(0);
#endif
    foe_hp = power >= foe_hp ? 0 : foe_hp - power;
    battle_hp += move->heal;
    if (battle_hp > HR_MAX_HP) battle_hp = HR_MAX_HP;
    if (move->poison) hr_battle_poisoned = move->poison;
    if (move->stun) hr_battle_stunned = move->stun;
    hr_battle_after_move(id);
}

static void hr_battle_retaliate(const hr_battle_foe_t *foe, uint8_t guard) {
    if (!foe_hp) return;
    if (hr_battle_poisoned) {
        --hr_battle_poisoned;
        if (!--foe_hp) return;
    }
    if (hr_battle_stunned) {
        --hr_battle_stunned;
        return;
    }
    uint8_t damage = hr_battle_pattern[foe->first + hr_battle_turn];
    if (++hr_battle_turn >= foe->count) hr_battle_turn = 0;
    if (guard) damage >>= 1;
#if HR_EQUIP
    uint8_t armor = hr_bonus(1);
    damage = armor < damage ? damage - armor : 0;
#endif
    battle_hp = damage >= battle_hp ? 0 : battle_hp - damage;
}

void hr_turn(uint8_t move) BANKED {
    if (!battling) return;
#if HR_ESCAPE
    if (move == 255) {
        battle_result = BATTLE_FLED;
        battling = 0;
        return;
    }
#endif
    if (move >= HR_MOVES || !hr_battle_permitted(move) || hr_battle_moves[move].cost > battle_mp) {
        battle_denied = 1;
        hr_show(MSG_hrFight);
        return;
    }
    battle_denied = 0;
    const hr_battle_move_t *action = hr_battle_moves + move;
    const hr_battle_foe_t *foe = hr_battle_opponents + battle_foe;
    uint8_t fast = action->quick || HR_SPEED >= foe->speed;
    if (fast) hr_battle_attack(action, move);
    hr_battle_retaliate(foe, action->guard);
    if (!fast && battle_hp && foe_hp) hr_battle_attack(action, move);
    if (battle_hp > 0 && foe_hp) {
        if (battle_round != 65535) ++battle_round;
        hr_show(MSG_hrFight);
        return;
    }
    battle_result = battle_hp > 0 ? BATTLE_WIN : BATTLE_LOSS;
    battling = 0;
    hr_battle_finish();
}
