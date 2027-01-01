#define HR_TASK_IDLE 0
#define HR_TASK_RUNNING 1
#define HR_TASK_PAUSED 2
#define HR_TASK_DONE 3
#define HR_TASK_STOPPED 4
#define HR_TASK_FAILED 5
#define HR_TASK_BUSY 255
#ifdef HR_TASK_WAITS
#define HR_CONTROLLER_BLOCKED (hr_script_owner || hr_waiting || hr_scene_paused)
#define HR_TASK_WAITING(id) hr_wait_depth[(id)-1u]
#define HR_TASK_WAIT(id,other) hr_task_wait(id,other)
#else
#define HR_CONTROLLER_BLOCKED (hr_script_owner || hr_scene_paused)
#define HR_TASK_WAITING(id) 0
#define HR_TASK_WAIT(id,other) hr_task_active(other)
#endif
#ifdef HR_TASK_GATES
#define HR_TASK_OWNS(id) (hr_script_owner == (id))
#else
#define HR_TASK_OWNS(id) 0
#endif

typedef struct {
    uint16_t frame;
    uint8_t step, state;
#if HR_TASK_WALKS || HR_TASK_PANS
    int16_t x, y;
    uint8_t target;
#endif
#if HR_TASK_FOCUS || HR_TASK_MOVES
    uint8_t fraction;
#endif
} hr_task_t;
extern hr_task_t hr_tasks[HR_TASK_COUNT];
extern uint8_t hr_runnable[HR_TASK_GROUPS];
extern uint8_t camera_task, dialogue_task, input_task;
uint8_t hr_task_active(uint8_t id) BANKED;
uint8_t hr_task_start(uint8_t id) BANKED;
uint8_t hr_task_stop(uint8_t id) BANKED;
uint8_t hr_task_pause(uint8_t id) BANKED;
uint8_t hr_task_resume(uint8_t id) BANKED;
void hrp_tasks_fail(uint8_t id) BANKED;
#ifdef HR_TASK_BUTTONS
extern uint8_t hr_button_tasks[8], hr_overrides;
void hr_listen(uint8_t keys, uint8_t id, uint8_t consume) BANKED;
void hr_unlisten(uint8_t keys) BANKED;
#endif
#ifdef HR_TASK_TIMERS
typedef struct {
    uint16_t period, remaining;
    uint8_t task;
} hr_alarm_t;
extern hr_alarm_t hr_alarms[4];
void hr_arm_timer(uint8_t slot, uint16_t period, uint8_t id) BANKED;
void hr_reset_timer(uint8_t slot) BANKED;
void hr_cancel_timer(uint8_t slot) BANKED;
#endif
#if HR_TASK_WALKS
extern uint8_t hr_actor_task[HR_CAPACITY];
#define HR_TASK_MOVED 8u
#define HR_TASK_DRIVES(i) (hr_actor_task[i] || (actors[i].ignore & HR_TASK_MOVED))
uint8_t hr_task_walk(uint8_t id, uint8_t kind, int16_t x, int16_t y, uint16_t duration, uint8_t next) BANKED;
uint8_t hr_cancel_move(uint8_t kind) BANKED;
#endif
#if HR_TASK_MOVES
#ifdef HR_ORIGIN_GOALS
int16_t hr_path_goal(int16_t start, int16_t amount, uint8_t tiles, int16_t offset) BANKED;
#endif
uint8_t hr_task_move(uint8_t id, uint8_t kind, int16_t x, int16_t y, uint8_t rate, uint16_t flags, uint8_t next) BANKED;
#endif
#if HR_TASK_PANS
uint8_t hr_task_pan(uint8_t id, int16_t x, int16_t y, uint16_t duration, uint8_t next) BANKED;
void hr_task_track(uint8_t id) BANKED;
#endif
#if HR_TASK_FOCUS
uint8_t hr_camera_towards(int16_t x, int16_t y, uint8_t pixels) BANKED;
uint8_t hr_task_focus(uint8_t id, int16_t x, int16_t y, uint8_t rate, uint8_t next) BANKED;
#endif
