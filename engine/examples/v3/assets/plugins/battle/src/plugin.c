typedef struct {
    uint8_t damage, heal, cost, guard, poison, stun, quick;
} Move;
typedef struct {
    uint16_t hp;
    uint8_t speed;
    uint16_t first;
    uint8_t count;
} Foe;

#include "game_battle.h"

uint8_t battling, battle_result, battle_reward_full, battle_denied, battle_foe;
uint16_t foe_hp, battle_round;
static uint8_t poisoned, stunned, turn;

void HR(leave)(void) BANKED {
    battling = 0;
}
void HR(load)(void) BANKED {
    battling = 0;
}

uint8_t hr_battle(uint8_t foe) BANKED {
    if (battling || dialogue || foe >= HR_FOES || battle_hp <= 0) return 0;
    battle_foe = foe;
    foe_hp = opponents[foe].hp;
    battle_result = battle_reward_full = battle_denied = 0;
    poisoned = stunned = turn = 0;
    battle_round = 1;
    battling = 1;
    hr_show(MSG_hrFight);
    return 1;
}

static void attack(const Move *move, uint8_t id) {
    battle_mp -= move->cost;
    uint16_t power = move->damage;
#if HR_EQUIP
    if (power) power += hr_bonus(0);
#endif
    foe_hp = power >= foe_hp ? 0 : foe_hp - power;
    battle_hp += move->heal;
    if (battle_hp > HR_MAX_HP) battle_hp = HR_MAX_HP;
    if (move->poison) poisoned = move->poison;
    if (move->stun) stunned = move->stun;
    after_move(id);
}

static void retaliate(const Foe *foe, uint8_t guard) {
    if (!foe_hp) return;
    if (poisoned) {
        --poisoned;
        if (!--foe_hp) return;
    }
    if (stunned) {
        --stunned;
        return;
    }
    uint8_t damage = pattern[foe->first + turn];
    if (++turn >= foe->count) turn = 0;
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
    if (move >= HR_MOVES || !permitted(move) || moves[move].cost > battle_mp) {
        battle_denied = 1;
        hr_show(MSG_hrFight);
        return;
    }
    battle_denied = 0;
    const Move *action = moves + move;
    const Foe *foe = opponents + battle_foe;
    uint8_t fast = action->quick || HR_SPEED >= foe->speed;
    if (fast) attack(action, move);
    retaliate(foe, action->guard);
    if (!fast && battle_hp && foe_hp) attack(action, move);
    if (battle_hp > 0 && foe_hp) {
        if (battle_round != 65535) ++battle_round;
        hr_show(MSG_hrFight);
        return;
    }
    battle_result = battle_hp > 0 ? BATTLE_WIN : BATTLE_LOSS;
    battling = 0;
    finish();
}
