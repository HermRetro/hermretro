#ifndef HR_JOURNAL_H
#define HR_JOURNAL_H
typedef struct {
    int16_t x, y;
    uint8_t stage, health, valid;
} Resume;

#ifdef HR_USE_world
extern Resume hr_resume;
#endif
typedef struct {
    uint8_t field;
    int16_t *result;
#ifdef HR_SAVE_BATCH
    uint8_t count;
    uint8_t *fields;
#endif
} SaveQuery;
enum { HR_JOURNAL_CHECK, HR_JOURNAL_STORE, HR_JOURNAL_RESTORE, HR_JOURNAL_PEEK, HR_JOURNAL_ERASE };
uint8_t HR(journal)(uint8_t slot, uint8_t operation, SaveQuery *query) BANKED;
#endif
