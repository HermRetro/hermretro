typedef struct {
    uint16_t region;
    uint8_t offset, tile;
} hr_change_t;
typedef struct {
    int16_t x, y;
    uint8_t stage;
} hr_return_t;

typedef struct {
    uint8_t depth, changed;
    hr_return_t stack[hrp_world_stack];
#if hrp_world_changes
    hr_change_t changes[hrp_world_changes];
#endif
} hr_progress_t;

extern hr_progress_t hr_progress;
#if defined(HR_USE_materials) || defined(HR_USE_tactics)
extern uint16_t hr_terrain_revision;
#endif
void hr_restore_world(void) BANKED;
