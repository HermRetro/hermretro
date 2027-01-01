/* The configured delay survives room changes. 255 leaves a page's own
   speed untouched. A slide rate of zero is instant, 1 moves two pixels
   per tick, higher rates move one pixel every 1, 2, 4, ... 64 ticks. */
uint8_t hr_text_interval = 255, hr_text_fast = 1, hr_default_in, hr_default_out;

void hr_text_pace(uint8_t interval, uint8_t opening, uint8_t closing, uint8_t fast) BANKED {
    hr_text_interval = interval;
    hr_text_fast = fast;
    hr_default_in = opening;
    hr_default_out = closing;
}

#ifdef HR_SLIDES
uint8_t hr_slide_in, hr_slide_out, hr_slide_wait, hr_slide_result, hr_slide_offset, hr_slide_phase;
#include "game_slides.h"

enum { PAGE_READY, PAGE_OPENING, PAGE_CLOSING, PAGE_DONE };

#ifdef HR_STUDIO_RATE
/* Studio clears on confirmation. At the usual rate the first two letters
   share a video frame. Slower pages start blank for one update, then use
   the configured period. A native box keeps its usual first letter. */
static void turn_studio_page(void) {
    uint8_t rate = HR_STUDIO_RATE(dialogue);
    if (rate == 255) return;
    if (hr_text_interval != 255) rate = hr_text_interval;
    if (rate == 1) hr_ui_shown = 2;
    else if (rate > 1) {
        hr_ui_shown = 0;
        hr_ui_timer = rate - 1;
    }
}
#endif

static void open_slide(uint8_t message) {
    select_slide(message);
    hr_slide_phase = hr_slide_in ? PAGE_OPENING : PAGE_READY;
    hr_slide_offset = hr_slide_in ? 255 : 0;
    hr_slide_wait = 0;
}

static uint8_t close_slide(uint8_t selection) {
    if (hr_slide_phase >= PAGE_CLOSING) return 1;
    if (!hr_slide_out) return 0;
    hr_slide_result = selection;
    hr_slide_phase = PAGE_CLOSING;
    hr_slide_wait = 0;
    return 1;
}

/* Layout knows the actual height after wrapping. Never slide a notice
   during pause or advance a restored snapshot on its display tick. */
static void move_slide(void) {
    if (!hr_slide_phase || hr_slide_phase == PAGE_DONE) return;
    uint8_t height = hr_layout_rows * 8;
    if (hr_slide_offset > height) hr_slide_offset = height;
    if ((hr_locks & HR_LOCK_REWIND) || (paused && !(hr_locks & HR_LOCK_UI))) return;
    if (hr_slide_wait) {
        --hr_slide_wait;
        return;
    }
    uint8_t opening = hr_slide_phase == PAGE_OPENING;
    uint8_t rate = opening ? hr_slide_in : hr_slide_out;
    uint8_t step = rate == 1 ? 2 : 1;
    if (rate > 2) hr_slide_wait = (1u << (rate - 2)) - 1;
    if (opening) {
        if (hr_slide_offset > step) hr_slide_offset -= step;
        else hr_slide_offset = hr_slide_phase = 0;
    } else if (hr_slide_offset + step < height) {
        hr_slide_offset += step;
    } else {
        hr_slide_offset = height;
        hr_slide_phase = PAGE_DONE;
    }
}
#endif
