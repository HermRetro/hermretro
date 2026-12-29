"""Room-local limits for the upper left of the camera, in world pixels."""

from ..compiler.contract import ident, number
from .handling import button


def axis(value, extent, label):
    last = max(0, extent)
    if value is None:
        return 0, last
    if type(value) is int:
        value = value, value
    if not isinstance(value, (list, tuple)) or len(value) != 2:
        raise ValueError(f"{label} needs a fixed pixel or (minimum, maximum)")
    low = number(value[0], 0, last, label)
    return low, number(value[1], low, last, label)


class Camera:
    def __init__(self, game):
        self.game = game
        self.limits = {}
        self.dynamic = False

    def follow(self, actor=None, *, lookahead=0, smooth=1, dead_x=0, dead_y=0, runtime=False):
        if actor is not None and actor is not self.game.actors.player:
            raise ValueError("Pass the player to follow or call hr_follow(x,y) to frame another point.")
        if type(runtime) is not bool:
            raise ValueError("Use runtime=True to change camera tracking during play")
        self.dynamic |= runtime
        self.game.use("camera", lead=lookahead, smooth=smooth, dead_x=dead_x, dead_y=dead_y)
        return self

    def bounds(self, room, *, x=None, y=None, advance=None):
        name = ident(getattr(room, "name", room))
        if advance not in (None, "right", "left", "up", "down"):
            raise ValueError("Camera advance needs right, left, up or down")
        self.game.use("camera")
        self.limits[name] = (x, y, advance)
        return self

    def compile(self, out, plan):
        if self.dynamic:
            plan.charge("camera", "wram", 8)
            out.remember(8, "hr_tracking")
            out.header += """
#define HR_DYNAMIC_VIEW 1
typedef struct {
    int16_t offset_x, offset_y;
    uint8_t dead_x, dead_y, axes, prevent;
} hr_tracking_t;
extern hr_tracking_t hr_tracking;
void hr_track_axes(uint8_t axes, uint8_t prevent) BANKED;
"""
        if not self.limits:
            return
        rooms = self.game.world.rooms
        if missing := self.limits.keys() - {room.name for room in rooms}:
            raise ValueError(f"Camera bounds name unknown rooms {sorted(missing)}")
        records = []
        for room, actors in zip(rooms, self.game.actors.records, strict=True):
            x, y, advance = self.limits.get(room.name, (None, None, None))
            left, right = axis(x, len(room.rows[0]) * 8 - 160, f"{room.name} camera x")
            top, bottom = axis(y, len(room.rows) * 8 - 144, f"{room.name} camera y")
            player = self.game.actors.player
            if player and (room.controller or player.values.get("controller")) == "shooter":
                for actor in actors:
                    if actor.player and (
                        actor.x < left
                        or actor.y < top
                        or actor.x + actor.width > right + 160
                        or actor.y + actor.height > bottom + 144
                    ):
                        raise ValueError(f"{room.name}: spawn the ship within the camera bounds")
            key = button(advance, "camera advance", optional=True)
            records.append(f"{{{left},{top},{right},{bottom},{key}}}")
        plan.charge("camera", "rom", len(records) * 9)
        plan.charge("camera", "wram", 9)
        out.remember(9, "hr_view")
        out.header += """
#define HR_VIEW_LIMITS 1
typedef struct { int16_t left, top, right, bottom; uint8_t advance; } hr_limits_t;
extern hr_limits_t hr_view;
uint8_t hr_limit_camera(int16_t left, int16_t top, int16_t right, int16_t bottom) BANKED;
uint8_t hr_bound_view(int16_t x, int16_t y, int16_t width, int16_t height) BANKED;
void hr_reset_camera_bounds(void) BANKED;
"""
        out.files["game_camera_limits.h"] = (
            "static const hr_limits_t hr_limits[] = {\n    " + ",\n    ".join(records) + "\n};\n"
        )
