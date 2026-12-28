#define HR_TASK_IDLE 0
#define HR_TASK_RUNNING 1
#define HR_TASK_PAUSED 2
#define HR_TASK_DONE 3
#define HR_TASK_STOPPED 4
#define HR_TASK_FAILED 5
#define HR_TASK_BUSY 255

typedef struct {
    uint16_t frame;
    uint8_t step, state;
#if HR_TASK_WALKS || HR_TASK_PANS
    int16_t x, y;
    uint8_t target;
#endif
} hr_task_t;
extern hr_task_t hr_tasks[HR_TASK_COUNT];
extern uint8_t camera_task, dialogue_task, input_task;
uint8_t hr_task_active(uint8_t id) BANKED;
uint8_t hr_task_start(uint8_t id) BANKED;
uint8_t hr_task_stop(uint8_t id) BANKED;
uint8_t hr_task_pause(uint8_t id) BANKED;
uint8_t hr_task_resume(uint8_t id) BANKED;
#if HR_TASK_WALKS
void hrp_tasks_fail(uint8_t id) BANKED;
extern uint8_t hr_actor_task[HR_CAPACITY];
#define HR_TASK_MOVED 8u
#define HR_TASK_DRIVES(i) (hr_actor_task[i] || (actors[i].ignore & HR_TASK_MOVED))
uint8_t hr_task_walk(uint8_t id, uint8_t kind, int16_t x, int16_t y, uint16_t duration, uint8_t next) BANKED;
#endif
#if HR_TASK_PANS
uint8_t hr_task_pan(uint8_t id, int16_t x, int16_t y, uint16_t duration, uint8_t next) BANKED;
void hr_task_track(uint8_t id) BANKED;
#endif
