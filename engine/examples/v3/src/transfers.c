#include "core.h"

/* Split long uploads across frames. Referencing banked const arrays keeps
   staging buffers out of WRAM. Each transfer remembers its own ROM bank. */
typedef struct {
    const uint8_t *data;
    uint8_t bank, first, count, sprites;
} transfer_t;
static transfer_t queue[HR_UPLOAD_JOBS];
static uint8_t head;
uint8_t uploads, uploaded, upload_peak, upload_rejected;
uint16_t upload_wait;

uint8_t hr_transfer(uint8_t first, uint8_t count, const uint8_t *tiles, uint8_t sprites) {
    if (!tiles || !count || (uint16_t)first + count > 256 || uploads >= HR_UPLOAD_JOBS) {
        overflow |= 1;
        if (upload_rejected != 255) ++upload_rejected;
        return 0;
    }
    transfer_t *job = &queue[(head + uploads) % HR_UPLOAD_JOBS];
    job->first = first;
    job->count = count;
    job->data = tiles;
    job->bank = CURRENT_BANK;
    job->sprites = sprites;
    ++uploads;
    if (uploads > upload_peak) upload_peak = uploads;
    return 1;
}

void hr_upload(void) {
    uint8_t bank = CURRENT_BANK;
    uploaded = 0;
    while (uploads && uploaded < HR_UPLOAD_TILES) {
        transfer_t *job = &queue[head];
        uint8_t n = HR_UPLOAD_TILES - uploaded;
        if (n > job->count) n = job->count;
        SWITCH_ROM(job->bank);
        if (job->sprites)
            set_sprite_data(job->first, n, job->data);
        else
            set_bkg_data(job->first, n, job->data);
        SWITCH_ROM(bank);
        uploaded += n;
        job->count -= n;
        if (job->count) {
            job->first += n;
            job->data += n * 16;
        } else {
            head = (head + 1) % HR_UPLOAD_JOBS;
            --uploads;
        }
    }
    if (uploads && upload_wait != 65535u) ++upload_wait;
}
