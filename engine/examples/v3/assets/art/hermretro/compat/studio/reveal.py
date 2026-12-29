"""Place the first reveal among the scene's existing startup events."""

from dataclasses import dataclass

# Studio 4.3's waitUntilAfterInitFade event definitions. Initializers such as
# SET_VALUE and OVERLAY_SHOW can finish behind the covered screen.
VISIBLE = {
    "EVENT_ACTOR_EFFECTS",
    "EVENT_ACTOR_EMOTE",
    "EVENT_ACTOR_MOVE_RELATIVE",
    "EVENT_ACTOR_MOVE_TO",
    "EVENT_ACTOR_MOVE_TO_VALUE",
    "EVENT_ACTOR_PUSH",
    "EVENT_AWAIT_INPUT",
    "EVENT_CAMERA_LOCK",
    "EVENT_CAMERA_MOVE_TO",
    "EVENT_CAMERA_SET_LOCK",
    "EVENT_CAMERA_SHAKE",
    "EVENT_CHOICE",
    "EVENT_DIALOGUE_CLOSE_NONMODAL",
    "EVENT_FADE_OUT",
    "EVENT_IDLE",
    "EVENT_LAUNCH_PROJECTILE",
    "EVENT_LAUNCH_PROJECTILE_SLOT",
    "EVENT_MENU",
    "EVENT_OVERLAY_MOVE_TO",
    "EVENT_RATE_LIMIT",
    "EVENT_TEXT",
    "EVENT_TEXT_DRAW",
    "EVENT_WAIT",
    "EVENT_WEAPON_ATTACK",
}
DEFERRED = {"EVENT_SET_INPUT_SCRIPT", "EVENT_SET_MUSIC_ROUTINE", "EVENT_SET_TIMER_SCRIPT"}


@dataclass
class Reveal:
    """One boundary shared by startup scripts, including inlined custom events."""

    speed: int | None
    visible: bool = False

    def observe(self, command):
        if self.visible:
            return
        if command == "EVENT_FADE_IN":
            self.speed = None
        elif command in VISIBLE:
            self.visible = True

    def take(self, *, end=False):
        # A nested action reveals before its *outer* event. A script with no
        # visible action reveals after its last initializer instead.
        if self.speed is None or not (self.visible or end):
            return []
        speed, self.speed = self.speed, None
        return fade_steps("HR_FADE_CLEAR", speed)


def fade_steps(color, speed):
    return [("until", f"hr_screen_fade({color},{speed})"), ("until", "!HR_FADING")]
