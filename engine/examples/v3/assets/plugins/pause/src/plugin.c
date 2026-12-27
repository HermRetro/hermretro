/* J_A, J_B, J_SELECT, J_START occupy consecutive high bits. A modal
   owner always receives the unconsumed buttons first. */
#define TOGGLE_BUTTON (J_A << HR(button))
#if HR(step)
#define ADVANCE_BUTTON (J_A << (HR(step) - 1))
#endif

void HR(input)(void) BANKED {
    if (hr_locks) return;
    if (pressed & TOGGLE_BUTTON) {
        pressed &= ~TOGGLE_BUTTON;
        paused = !paused;
#if HR(music) && defined(HR_USE_audio)
        music_pause(paused);
#endif
    }
#if HR(step)
    else if (paused && (pressed & ADVANCE_BUTTON)) {
        pressed &= ~ADVANCE_BUTTON;
        hr_stepping = 1;
    }
#endif
}
