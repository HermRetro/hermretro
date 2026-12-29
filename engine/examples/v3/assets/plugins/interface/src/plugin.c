/* Window control. Dialogue owns one pause bit and never overwrites a game's
   own pause, a cutscene lock or the input state used by other modal screens. */
uint8_t dialogue, dialogue_page, choice, hr_pages, hr_options, hr_speed, hr_columns, hr_cancel;
uint8_t hr_panel[20 * HR_UI_ROWS], hr_layout_rows;
/* Publish the row count after layout. An observer must not see a
   transient empty window while a panel is being assembled. */
uint8_t hr_rows;
static uint8_t prepared[20 * HR_UI_ROWS];
uint8_t hr_ui_timer, hr_ui_complete;
uint16_t hr_ui_shown;
#ifdef HR_PANEL_BLANK
#include "retention.h"
#endif
#ifdef HR_PACING
#include "pacing.h"
#endif
#ifdef HR_TEXT_CUES
#include "cues.h"
#endif
#ifdef HR_NOTICES
#include "game_notices.h"
uint16_t message_left;
uint8_t hr_notice_fresh;
#endif

void HR(init)(void) BANKED {
    LCDC_REG |= LCDCF_WIN9C00;
    if (HR_CGB) {
        VBK_REG = VBK_ATTRIBUTES;
        fill_win_rect(0, 0, 20, HR_UI_ROWS, HR_UI_PALETTE | 0x80);
        VBK_REG = VBK_TILES;
    }
}

static void rewind_text(void) {
    hr_ui_shown = 1;
#ifdef HR_TEXT_CUES
    clear_cues();
#endif
#ifdef HR_VOICES
    hr_heard = 0;
#endif
    hr_ui_timer = hr_ui_complete = choice = 0;
}

void hr_show(uint8_t message) BANKED {
    if (!message || message > HR_MESSAGES) return;
#ifdef HR_NOTICES
    uint16_t lifetime = duration(message);
    if (lifetime && (hr_locks & HR_LOCK_UI)) return;
    message_left = lifetime;
    hr_notice_fresh = 1;
#endif
#ifdef HR_USE_tasks
    dialogue_task = 0;
#endif
#ifdef HR_NOTICES
    if (!lifetime)
#endif
    {
        hr_consume(0xff);
        hr_locks |= HR_LOCK_UI;
    }
#ifdef HR_PANEL_BLANK
    remember_panel();
#endif
    rewind_text();
    dialogue_page = 0;
    dialogue = message;
#ifdef HR_SLIDES
    open_slide(message);
#endif
#ifdef HR_BOXES
    hr_open_box(message);
#endif
}

static void reset_dialogue(void) {
#ifdef HR_TEXT_CUES
    clear_cues();
#endif
#ifdef HR_SLIDES
    hr_slide_phase = hr_slide_offset = 0;
#endif
#ifdef HR_NOTICES
    message_left = 0;
#endif
#ifdef HR_USE_tasks
    dialogue_task = 0;
#endif
    hr_ui_complete = 0;
    hr_locks &= ~HR_LOCK_UI;
    dialogue = 0;
}

void HR(leave)(void) BANKED {
    reset_dialogue();
#ifdef HR_PANEL_BLANK
    forget_panel();
#endif
}

static void dismiss_page(uint8_t selected) {
    uint8_t message = dialogue;
#ifdef HR_PANEL_BLANK
    remember_panel();
#endif
    reset_dialogue();
    hr_response(message, selected);
}

static void close_page(uint8_t selected) {
#ifdef HR_SLIDES
    if (close_slide(selected)) return;
#endif
    dismiss_page(selected);
}

#ifdef HR_NOTICES
uint8_t hr_close_dialogue(void) BANKED {
    if (!message_left) return 0;
    close_page(255);
    return 1;
}

/* Tick after the rewind snapshot and exactly once per displayed update,
   including notices opened by a cutscene while gameplay is suspended. */
static void tick_notice(void) {
    if (!message_left || paused || (hr_locks & HR_LOCK_REWIND)) return;
#ifdef HR_SLIDES
    if (hr_slide_phase) return;
#endif
    if (hr_notice_fresh) {
        hr_notice_fresh = 0;
        return;
    }
    if (message_left == 1) {
        close_page(255);
        return;
    }
    if (message_left != 65535u) --message_left;
#ifdef HR_TEXT_CUES
    if (tick_cue(0)) return;
#endif
    if (!hr_ui_complete && ++hr_ui_timer >= hr_speed) {
        hr_ui_timer = 0;
        ++hr_ui_shown;
    }
}
#endif

static void navigate(uint8_t buttons) {
#ifdef HR_BOXES
    if (hr_box.stride) {
        if ((buttons & J_UP) && choice) --choice;
        if ((buttons & J_DOWN) && choice + 1 < hr_options) ++choice;
        if (hr_box.stride == 255) return;
        if (buttons & J_LEFT) choice = choice >= hr_box.stride ? choice - hr_box.stride : 0;
        if (buttons & J_RIGHT) {
            uint8_t next = choice + hr_box.stride;
            choice = next < hr_options ? next : hr_options - 1;
        }
        return;
    }
#endif
    if ((buttons & J_LEFT) && choice) --choice;
    if ((buttons & J_RIGHT) && choice + 1 < hr_options) ++choice;
    if ((buttons & J_UP) && choice >= hr_columns) choice -= hr_columns;
    if ((buttons & J_DOWN) && choice + hr_columns < hr_options) choice += hr_columns;
}

static uint8_t advance_page(uint8_t buttons) {
#ifdef HR_BOXES
    if (hr_box.delay != 65535u) {
        if (!hr_box.delay) return 1;
        return !--hr_box.delay;
    }
    return buttons & hr_box.confirm;
#else
    return buttons & J_A;
#endif
}

void HR(input)(void) BANKED {
    if (!dialogue) {
        if (!paused && !hr_locks) hr_shortcuts();
        return;
    }
#ifdef HR_SLIDES
    if (hr_slide_phase) {
        if (hr_locks & HR_LOCK_UI) hr_consume(0xff);
        if (hr_slide_phase == PAGE_DONE) dismiss_page(hr_slide_result);
        return;
    }
#endif
#ifdef HR_NOTICES
    if (message_left) {
        if (!paused && !hr_locks) hr_shortcuts();
        return;
    }
#endif
    uint8_t buttons = pressed;
    hr_consume(0xff);
#ifdef HR_TEXT_CUES
    if (tick_cue(buttons)) return;
#endif
    if ((buttons & J_B) && hr_cancel) {
        close_page(255);
        return;
    }
    if (!hr_ui_complete) {
#ifdef HR_PACING
        if (!hr_text_fast) buttons = 0;
#endif
#ifdef HR_BOXES
        if (!hr_box.fast) buttons = 0;
#endif
        if (buttons & (J_A | J_B))
            hr_ui_shown = 360;
        else if (++hr_ui_timer >= hr_speed) {
            hr_ui_timer = 0;
            ++hr_ui_shown;
        }
        return;
    }
    if (hr_options) navigate(buttons);
    if (advance_page(buttons)) {
        if (dialogue_page + 1 < hr_pages) {
#ifdef HR_PANEL_BLANK
            remember_panel();
#endif
            rewind_text();
            ++dialogue_page;
#ifdef HR_STUDIO_RATE
            turn_studio_page();
#endif
#ifdef HR_BOXES
            hr_open_box(dialogue);
#endif
        } else
            close_page(choice);
    }
}

void hr_reveal(void) BANKED {
#ifdef HR_SLIDES
    if (hr_slide_phase) {
        move_slide();
        if (hr_slide_phase == PAGE_OPENING) {
            memset(hr_panel, 0, 20u * hr_layout_rows);
            hr_ui_complete = 0;
            return;
        }
    }
#endif
    /* A frame watch may sample during layout. Publish completion only
       after checking the last glyph, never while counting the first. */
    uint8_t complete = 1;
#ifdef HR_TEXT_CUES
    if (hr_text_wait || hr_text_button) complete = 0;
#endif
    if (!hr_speed || hr_ui_shown >= 360) {
        hr_ui_complete = complete;
        return;
    }
    uint16_t left = hr_ui_shown;
    for (uint16_t i = 0; i < 20u * hr_layout_rows; ++i) {
        if (!hr_panel[i]) continue;
        if (left)
            --left;
        else {
            hr_panel[i] = 0;
            complete = 0;
        }
    }
    hr_ui_complete = complete;
#ifdef HR_VOICES
    if (!left && hr_heard != hr_ui_shown && !(hr_locks & HR_LOCK_REWIND)) {
        hr_heard = hr_ui_shown;
        if (hr_voice) hr_voice_tick();
    }
#endif
}

/* Layout and comparisons belong to the simulation. Publish one contiguous
   span at the start of the next frame, ahead of the window scanlines. */
static uint8_t painted, first, height;

static void prepare_panel(void) {
    height = 0;
    for (uint8_t row = 0; row < hr_rows; ++row) {
        uint16_t start = row * 20u;
        uint8_t *next = &hr_panel[start], *old = &prepared[start];
        if (row < painted && !memcmp(old, next, 20)) continue;
        if (!height) first = row;
        height = row + 1 - first;
        memcpy(old, next, 20);
    }
}

void hr_present_panel(void) BANKED {
    if (painted != hr_rows) {
        painted = hr_rows;
#ifndef HR_USE_overlay
        if (!painted) {
            HIDE_WIN;
            return;
        }
        move_win(7, hr_window_top);
        SHOW_WIN;
#endif
    }
    if (height) {
        uint8_t *source = &prepared[first * 20u];
        /* With no horizontal wrap, a direct 20-byte row copy also keeps
           up with a full-height window on a single-speed Game Boy. */
        uint8_t *dest = (uint8_t *)0x9c00 + first * 32u;
        do {
            set_data(dest, source, 20);
            dest += 32;
            source += 20;
        } while (--height);
    }
}

void HR(render)(void) BANKED {
#ifdef HR_NOTICES
    tick_notice();
#endif
    memset(hr_panel, 0, sizeof(hr_panel));
    hr_layout_rows = 0;
    hr_layout();
#if HR_DRAW_CELLS > HR_DRAW_WORLD
    if (!dialogue) hr_draw_window();
#endif
#if HR_FRAMES
    if (!dialogue) dialogue_frame = 0;
#endif
    if (hr_layout_rows > HR_UI_ROWS) {
        overflow |= 64;
        hr_layout_rows = HR_UI_ROWS;
    }
#ifdef HR_USE_overlay
    hr_overlay_layout();
#else
    hr_window_top = 144 - hr_layout_rows * 8;
#endif
    hr_rows = hr_layout_rows;
    prepare_panel();
#ifdef HR_PANEL_BLANK
    panel_ready = dialogue;
#endif
    if (!(LCDC_REG & LCDCF_ON)) hr_present_panel();
}
