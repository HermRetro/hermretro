"""Player state edges, optional callback bindings and script-directed motion."""

from ..compiler.contract import ident, number
from ..timeline.controls import code
from .clips import selection
from .slots import room_id
from .tuning import Tuning

# Platform indices match Studio. Adventure reuses the same state names.
PLATFORM = ("fall", "ground", "jump", "dash", "ladder", "wall", "knockback", "blank", "run", "float")
ADVENTURE = ("ground", "dash", "knockback", "blank", "run", "push")
STATES = (*PLATFORM, "push")
EVENTS = tuple(state + suffix for state in STATES for suffix in ("Start", "End")) + ("dashReady",)


class Motion:
    def __init__(self, game):
        self.game = game
        self.enabled = False
        self.tuning = Tuning()
        self.events = {}
        self.actions = []
        self.initial = {}

    def tune(self, **settings):
        """Return a C action. None restores the original setting."""
        self.game.use("motion")
        return self.tuning.action(settings)

    def read(self, name):
        """Read a tuning value in authoring units."""
        self.game.use("motion")
        return self.tuning.read(name)

    def slot(self, event):
        if event not in EVENTS:
            raise ValueError(f"Unknown movement event {event!r}. Choose from {', '.join(EVENTS)}")
        self.game.use("motion")
        return self.events.setdefault(event, len(self.events))

    def on(self, event, action, *, room=None, start=True):
        """Attach at room entry or use the returned action to bind at run time."""
        if type(start) is not bool:
            raise ValueError("Use start=True or False for movement callbacks")
        slot = self.slot(event)
        action = code(action, "movement callback")
        stage = None if room is None else ident(getattr(room, "name", room))
        number(len(self.actions), 0, 253, "previous movement callbacks")
        self.actions.append((stage, action))
        handler = len(self.actions)
        if start:
            if (stage, slot) in self.initial:
                raise ValueError(f"Already listening to {event} in {stage or 'all rooms'}")
            self.initial[stage, slot] = handler
        return f"hr_motion_hooks[{slot}]={handler}"

    def off(self, event):
        return f"hr_motion_hooks[{self.slot(event)}]=0"

    def set(self, state):
        """Request a controller state for the next available movement update."""
        if state not in STATES:
            raise ValueError(f"Unknown movement state {state!r}. Choose from {', '.join(STATES)}")
        self.game.use("motion")
        self.enabled = True
        return f"hr_motion_next=HR_MOTION_{state.upper()}"

    def bounce(self, speed=4):
        """Launch away from the floor at a whole number of pixels per update."""
        self.game.use("motion")
        self.enabled = True
        return f"hr_bounce({number(speed, 1, 24, 'bounce speed') * 16})"

    def compile(self, out, plan):
        player = self.game.actors.player
        action_pose = player and any(selection(player, pose) for pose in ("blank", "knockback", "push"))
        if not self.events and not self.enabled and not action_pose:
            return
        if not player:
            raise ValueError("Movement events need a player")
        out.header += "\n#define HR_MOTION_EVENTS 1\n"
        out.header += "".join(f"#define HR_MOTION_{s.upper()} {i}\n" for i, s in enumerate(STATES))
        out.header += f"""
#define HR_MOTION_READY {EVENTS.index("dashReady")}
extern uint8_t motion_state, hr_motion_next, hr_motion_stun, hr_motion_push;
extern int16_t hr_motion_impulse;
void hr_bounce(int16_t power) BANKED;
"""
        plan.charge("motion", "wram", 6 + len(self.events))
        out.remember(2, "hr_motion_impulse")
        out.remember(1, "motion_state", "hr_motion_next", "hr_motion_stun")
        if not self.events:
            out.header += "#define hr_motion_event(id) ((void)0)\n"
            return
        n = len(self.events)
        out.remember(n, "hr_motion_hooks")
        out.header += f"""
#define HR_MOTION_HOOKS {n}
extern uint8_t hr_motion_hooks[{n}];
void hr_motion_event(uint8_t id) BANKED;
void hr_motion_bind(void) BANKED;
"""
        table = [self.events.get(k, 255) for k in EVENTS]
        setup = []
        for (room, slot), handler in sorted(self.initial.items(), key=lambda item: item[0][0] is not None):
            guard = f"if (stage==ROOM_{room}) " if room else ""
            setup.append(f"{guard}hr_motion_hooks[{slot}]={handler};")
        cases = []
        for i, (room, action) in enumerate(self.actions, 1):
            if room:
                room_id(self.game, room)
            guard = f"if (stage==ROOM_{room}) " if room else ""
            cases.append(f"case {i}: {guard}{{ {action}; }} break;")
        dispatch = (
            f"""switch (hr_motion_hooks[slot]) {{
        {chr(10).join(cases)}
    }}"""
            if cases
            else "(void)slot;"
        )
        out.actions(
            self.game,
            "game_motion_events.c",
            f"""
uint8_t hr_motion_hooks[HR_MOTION_HOOKS];
void hr_motion_bind(void) BANKED {{
    memset(hr_motion_hooks,0,sizeof(hr_motion_hooks));
    {chr(10).join(setup)}
}}
void hr_motion_event(uint8_t id) BANKED {{
    static const uint8_t slots[] = {{ {", ".join(map(str, table))} }};
    uint8_t slot = slots[id];
    if (slot == 255) return;
    {dispatch}
}}
""",
        )
