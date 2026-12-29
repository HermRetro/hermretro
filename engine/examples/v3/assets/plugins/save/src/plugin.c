#include "journal.h"

uint8_t save_ok, save_error, save_slot;
static uint8_t busy;
#ifdef HR_USE_world
Resume hr_resume;
#endif
#ifdef HR_SAVE_POINT
static uint8_t last_checkpoint = 255;
static int16_t last_x, last_y;
#endif

uint8_t hr_exists(uint8_t slot) BANKED {
    return !busy && !HR(journal)(slot, HR_JOURNAL_CHECK, NULL);
}

/* Both operations leave the active slot and all live game fields alone. */
uint8_t hr_peek(uint8_t slot, uint8_t field, int16_t *result) BANKED {
    SaveQuery query = {field, result};
    if (busy) return 0;
    save_error = HR(journal)(slot, HR_JOURNAL_PEEK, &query);
    return save_ok = !save_error;
}

#ifdef HR_SAVE_BATCH
/* The VM passes scratch space. Only it publishes values after complete success. */
uint8_t hr_preview_batch(uint8_t slot, uint8_t count, uint8_t *fields, int16_t *results) BANKED {
    SaveQuery query = {0, results, count, fields};
    if (busy || !count || !fields || !results) return 0;
    save_error = HR(journal)(slot, HR_JOURNAL_PEEK, &query);
    return save_ok = !save_error;
}
#endif

uint8_t hr_erase(uint8_t slot) BANKED {
    if (busy) return 0;
    save_error = HR(journal)(slot, HR_JOURNAL_ERASE, NULL);
    return save_ok = !save_error;
}

uint8_t hr_store(uint8_t slot) BANKED {
    if (busy) return 0;
    busy = 1;
    hr_save();
#ifdef HR_USE_world
    hr_resume.valid = 1;
    hr_resume.stage = stage;
#ifdef HR_PLAYER
    hr_resume.x = HR_ANCHOR_X(&hero);
    hr_resume.y = HR_ANCHOR_Y(&hero);
    hr_resume.health = hero.health;
#else
    hr_resume.x = camera_x;
    hr_resume.y = camera_y;
#endif
#endif
    save_error = HR(journal)(slot, HR_JOURNAL_STORE, NULL);
    if (!save_error) save_slot = slot;
    busy = 0;
    return save_ok = !save_error;
}

#ifdef HR_USE_world
static void resume(void) {
    if (!hr_resume.valid || hr_resume.stage >= HR_ROOMS) {
        hr_resume.stage = 0;
        hr_resume.x = hr_resume.y = -1;
    }
    const hr_area_t *room = &hr_rooms[hr_resume.stage];
    if ((uint16_t)hr_resume.x >= room->width) hr_resume.x = -1;
    if ((uint16_t)hr_resume.y >= room->height) hr_resume.y = -1;
    hr_restore_world();
#ifdef HR_USE_actors
    if (checkpoint >= HR_ROOMS) checkpoint = 255;
    won = lost = 0;
#endif
    hr_go(hr_resume.stage, hr_resume.x, hr_resume.y);
    hr_transition();
#ifdef HR_PLAYER
    if (hr_resume.health && hr_resume.health <= hero.max_health) hero.health = hr_resume.health;
#endif
#ifdef HR_SAVE_POINT
    last_checkpoint = checkpoint;
    last_x = checkpoint_x;
    last_y = checkpoint_y;
#endif
}
#endif

uint8_t hr_restore(uint8_t slot) BANKED {
    if (busy) return 0;
    busy = 1;
    save_error = HR(journal)(slot, HR_JOURNAL_RESTORE, NULL);
    if (!save_error) {
        save_slot = slot;
#ifdef HR_USE_world
        resume();
#endif
        hr_load();
    }
    busy = 0;
    return save_ok = !save_error;
}

void HR(events)(void) BANKED {
#ifdef HR_SAVE_PERIOD
    static uint16_t elapsed;
    if (++elapsed >= HR_SAVE_PERIOD) {
        elapsed = 0;
        hr_store(save_slot);
    }
#endif
#ifdef HR_SAVE_ROOM
    if (room_changed && ticks) hr_store(save_slot);
#endif
#ifdef HR_SAVE_POINT
    if (checkpoint != 255 &&
        (last_checkpoint != checkpoint || last_x != checkpoint_x || last_y != checkpoint_y)) {
        if (hr_store(save_slot)) {
            last_checkpoint = checkpoint;
            last_x = checkpoint_x;
            last_y = checkpoint_y;
        }
    }
    if (checkpoint == 255) last_checkpoint = 255;
#endif
}
