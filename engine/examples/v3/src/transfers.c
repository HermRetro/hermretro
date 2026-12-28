#include "core.h"

/* Split long uploads across frames. Referencing banked const arrays keeps
   staging buffers out of WRAM. Capture both ROM and VRAM banks at enqueue. */
typedef struct {
    const uint8_t *data;
    uint8_t bank, first, count, target;
} transfer_t;
static transfer_t queue[HR_UPLOAD_JOBS];
static uint8_t head;
uint8_t uploads, uploaded, upload_peak, upload_rejected;
uint16_t upload_wait;

uint8_t hr_reject_upload(void) {
    overflow |= 1;
    if (upload_rejected != 255) ++upload_rejected;
    return 0;
}

uint8_t hr_transfer(uint8_t first, uint8_t count, const uint8_t *tiles, uint8_t sprites) {
    if (!tiles || !count || (uint16_t)first + count > 256 || uploads >= HR_UPLOAD_JOBS)
        return hr_reject_upload();
    transfer_t *job = &queue[(head + uploads) % HR_UPLOAD_JOBS];
    job->first = first;
    job->count = count;
    job->data = tiles;
    job->bank = CURRENT_BANK;
    job->target = !!sprites;
    if (_cpu == CGB_TYPE && (VBK_REG & 1)) job->target |= 2;
    ++uploads;
    if (uploads > upload_peak) upload_peak = uploads;
    return 1;
}

void hr_upload(void) {
    uploaded = 0;
    if (!uploads) return;
    uint8_t bank = CURRENT_BANK, vram = VBK_REG;
    while (uploads && uploaded < HR_UPLOAD_TILES) {
        transfer_t *job = &queue[head];
        uint8_t n = HR_UPLOAD_TILES - uploaded;
        if (n > job->count) n = job->count;
        SWITCH_ROM(job->bank);
        if (_cpu == CGB_TYPE) VBK_REG = job->target >> 1;
        if (job->target & 1)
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
    if (_cpu == CGB_TYPE) VBK_REG = vram;
    if (uploads && upload_wait != 65535u) ++upload_wait;
}
