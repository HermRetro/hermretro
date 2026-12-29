/* Included only by the task dispatcher. Bindings are room-local. Changing
   a binding never cancels a callback which is already running. */
#include "game_listeners.h"

#ifdef HR_TASK_BUTTONS
uint8_t hr_button_tasks[8], hr_overrides;

static void assign_buttons(uint8_t keys, uint8_t id, uint8_t consume) {
    for (uint8_t i = 0, bit = 1; bit; bit <<= 1, ++i) {
        if (keys & bit) hr_button_tasks[i] = id;
    }
    if (consume) hr_overrides |= keys;
    else hr_overrides &= ~keys;
}

void hr_listen(uint8_t keys, uint8_t id, uint8_t consume) BANKED {
    if (in_room(id)) assign_buttons(keys, id, consume);
}

void hr_unlisten(uint8_t keys) BANKED {
    assign_buttons(keys, 0, 0);
}

static void dispatch_buttons(void) {
    uint8_t keys = pressed;
    for (uint8_t i = 0; keys; keys >>= 1, ++i) {
        if ((keys & 1) && hr_button_tasks[i]) hr_task_start(hr_button_tasks[i]);
    }
    uint8_t taken = (pressed | held) & hr_overrides;
    if (taken) hr_consume(taken);
}
#endif

#ifdef HR_TASK_TIMERS
hr_alarm_t hr_alarms[4];

void hr_arm_timer(uint8_t slot, uint16_t period, uint8_t id) BANKED {
    if (!slot || slot > 4 || !period || !in_room(id)) return;
    hr_alarm_t *alarm = &hr_alarms[slot - 1];
    alarm->task = id;
    alarm->period = alarm->remaining = period;
}

void hr_reset_timer(uint8_t slot) BANKED {
    if (!slot || slot > 4) return;
    hr_alarm_t *alarm = &hr_alarms[slot - 1];
    alarm->remaining = alarm->period;
}

void hr_cancel_timer(uint8_t slot) BANKED {
    if (slot && slot <= 4) memset(&hr_alarms[slot - 1], 0, sizeof(hr_alarm_t));
}

static void dispatch_timers(void) {
    for (uint8_t i = 0; i < 4; ++i) {
        hr_alarm_t *alarm = &hr_alarms[i];
        if (alarm->remaining && !--alarm->remaining) {
            alarm->remaining = alarm->period;
            hr_task_start(alarm->task);
        }
    }
}
#endif

static void reset_listeners(void) {
#ifdef HR_TASK_BUTTONS
    memset(hr_button_tasks, 0, sizeof(hr_button_tasks));
    hr_overrides = 0;
#endif
#ifdef HR_TASK_TIMERS
    memset(hr_alarms, 0, sizeof(hr_alarms));
#endif
    hr_bind_initial();
}
