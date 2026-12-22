#ifndef INPUT_H
#define INPUT_H

#include <stdint.h>

/* The buttons, as joypad() gives them: J_A, J_B, J_START, J_SELECT and the D-pad's J_UP, J_DOWN, J_LEFT, J_RIGHT. */
extern uint8_t input_held;     /* down this frame: movement, holding a brake */
extern uint8_t input_pressed;  /* down this frame and up the last: jump, confirm, pause, any one-shot action */
extern uint8_t input_released; /* up this frame and down the last */

/* Once a frame, right after vsync(). */
void input_update(void);

/* On changing screens: a button still down from the last screen is not a new press on this one. */
void input_clear(void);

/* Optional: input_buffer(1) samples every VBlank. Call before play, then input_update as usual.
   A short tap may set both edges in one update. Repeated taps coalesce. Pass 0 to stop and clear. */
void input_buffer(uint8_t enabled);

#endif
