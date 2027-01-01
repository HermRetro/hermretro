extern uint8_t transition_phase, transition_light;
void HR(palette)(uint8_t first, uint8_t count, const uint16_t *values) NONBANKED;
#if hrp_transition_automatic
void HR(begin)(void) BANKED;
void hr_change_room(void) BANKED;
#else
#define HR_FADE_CLEAR 0
#define HR_FADE_WHITE 1
#define HR_FADE_BLACK 2
typedef struct {
    uint8_t level, target, color, interval, wait;
} hr_fade_t;
extern hr_fade_t hr_fade;
#define HR_FADING (hr_fade.level != hr_fade.target)
uint8_t hr_screen_fade(uint8_t color, uint8_t speed) BANKED;
#endif
