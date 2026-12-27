#ifndef HR_COMBAT_H
#define HR_COMBAT_H
void HR(clear_shots)(void) BANKED;
void HR(shoot)(hr_actor_t *a, uint8_t power) BANKED;
void HR(fly)(void) BANKED;
void HR(draw_shots)(void) BANKED;
void HR(melee)(hr_actor_t *a, uint8_t power) BANKED;
void HR(connect)(hr_actor_t *target, uint8_t weapon, uint8_t power) BANKED;
#endif
