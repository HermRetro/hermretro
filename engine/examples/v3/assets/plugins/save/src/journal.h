#ifndef HR_JOURNAL_H
#define HR_JOURNAL_H
typedef struct {
    int16_t x, y;
    uint8_t stage, health, valid;
} Resume;

#ifdef HR_USE_world
extern Resume hr_resume;
#endif
uint8_t HR(journal)(uint8_t slot, uint8_t operation) BANKED;
#define CHECK 0
#define STORE 1
#define RESTORE 2
#endif
