#include "health.h"

void health_tick(health_t *life) {
    if (life->immune) life->immune--;
}

uint8_t health_hit(health_t *life, uint8_t damage, uint8_t protection) {
    if (life->immune || !life->hp || !damage) return 0;
    if (damage > life->hp) damage = life->hp;
    life->hp -= damage;
    life->immune = protection;
    return damage;
}

void health_heal(health_t *life, uint8_t amount, uint8_t maximum) {
    if (life->hp >= maximum) return;
    if (amount > maximum - life->hp) life->hp = maximum;
    else life->hp += amount;
}
