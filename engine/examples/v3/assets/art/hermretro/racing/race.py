"""Optional timer and AI lanes. The player uses the game's normal controller."""

from dataclasses import dataclass
from math import hypot

from ..compiler.contract import number
from .cars import Cars
from .track import angle, checkpoints, draw, finish_gate, lane_path, segments, validate_line

SURFACE = "132637 39515f a6b482 f8ebbb"
DEFAULTS = (
    ("........ ........ ...1.... ........ ........ ........ .1...... ........", ""),
    ("22222222 22223222 21222222 22222222 22212222 22222232 22322222 22222222", "solid"),
    ("33330000 33330000 33330000 33330000 00003333 00003333 00003333 00003333", "trigger"),
)


@dataclass
class Rival:
    name: str
    path: list
    speed: float

    def table(self, actors, r, room):
        kind = list(actors.types).index(self.name)
        found = [(i, a) for i, a in enumerate(actors.records[r]) if a.kind == kind]
        if len(found) != 1:
            raise ValueError(f"Place rival {self.name} exactly once on the course")
        i, actor = found[0]
        entries = []
        for a, b in segments(self.path):
            dx, dy = b[0] - a[0], b[1] - a[1]
            duration = number(max(1, round(hypot(dx, dy) / self.speed)), 1, 32767, "rival segment duration")
            validate_line(room, a, b, actor.width, actor.height, self.name, duration)
            entries.append(f"{{{dx},{dy},{duration},{angle(a, b)}}}")
        return f"{{{i},KIND_{self.name},{{" + ", ".join(entries) + "}}"


class Race:
    def __init__(self, game):
        self.game = game
        self.room = None
        self.rivals = []
        self.cars = Cars(game)

    def track(
        self,
        name,
        width=38,
        height=28,
        *,
        points=None,
        radius=2,
        laps=3,
        road=":",
        edge="#",
        finish="|",
        finish_direction="forward",
        clock="updates",
    ):
        rows, points = draw(width, height, points, radius, road, edge, finish)
        for mark, (image, material) in zip((road, edge, finish), DEFAULTS, strict=True):
            if mark not in self.game.world.terrain:
                self.game.terrain(mark, image, material, SURFACE)
        room = self.game.room(name, rows)
        self.course(
            points, room=room, laps=laps, reach=radius * 8 + 3, finish_direction=finish_direction, clock=clock
        )
        return room

    def course(self, points, *, room=None, laps=3, reach=14, finish_direction="forward", clock="updates"):
        if self.room:
            raise ValueError("Use one race course per game")
        if clock not in ("updates", "frames"):
            raise ValueError("Choose clock='updates' or clock='frames' for the race timer")
        self.clock = clock
        self.room = self.game.world.resolve(room)
        self.points = checkpoints(points, len(self.room.rows[0]), len(self.room.rows))
        self.finish = finish_gate(self.points, finish_direction)
        self.laps = number(laps, 1, 99, "laps")
        self.reach = number(reach, 6, 64, "checkpoint reach in pixels")
        for a, b in segments(self.points):
            if 8 * max(abs(a[0] - b[0]), abs(a[1] - b[1])) <= 2 * reach:
                raise ValueError(f"Space adjacent checkpoints {a} and {b} farther apart or reduce reach")
        self.game.use("race")
        return self

    def _ready(self):
        if self.room is None:
            raise ValueError("Call g.race.track or g.race.course first")

    def driver(self, name="driver", *, sprite=None, **options):
        self._ready()
        sprite = self.cars.add(name, sprite, "121628 102338 f08a31 fff49d")
        x, y = self.points[0]
        options = {"speed": 3, "acceleration_frames": 6, "steering": 2, "grip": 24, **options}
        return self.game.player(
            name, controller="vehicle", at=(x * 8, y * 8), sprite=sprite, room=self.room, **options
        )

    def rival(self, name, *, sprite=None, speed=1.5, lane=1):
        self._ready()
        number(len(self.rivals), 0, 6, "rivals before adding")
        if type(speed) not in (float, int) or not 0.25 <= speed <= 8:
            raise ValueError("Use a rival speed of 0.25 to 8 pixels per update")
        route = lane_path(self.points, number(lane, -6, 6, "lane offset in tiles"))
        if any(route[0] == r.path[0] for r in self.rivals):
            raise ValueError(f"Choose a free starting lane for {name}")
        sprite = self.cars.add(name, sprite, "121628 15293a 4eafd5 e1f8ed")
        rival = self.game.actor(name, room=self.room, at=route[0], sprite=sprite)
        self.rivals.append(Rival(name, route, speed))
        return rival

    def compile(self, out, plan):
        if "race" not in plan.packages:
            return
        self._ready()
        actors = self.game.actors
        r = self.game.world.rooms.index(self.room)
        lanes = [rival.table(actors, r, self.room) for rival in self.rivals]
        n = len(lanes)
        points = ", ".join(f"{{{8 * x + 4},{8 * y + 4}}}" for x, y in self.points)
        for x, y in self.points:
            mark = self.room.rows[y][x]
            if mark not in self.game.world.markers and self.game.world.terrain[mark][2] & 1:
                raise ValueError(f"Checkpoint ({x},{y}) is inside a wall")
        out.header += "\n" + self.finish
        out.header += f"""
#define HR_RACE_ROOM ROOM_{self.room.name}
#define HR_CHECKPOINTS {len(self.points)}
#define HR_LAPS {self.laps}
#define HR_RACE_FRAMES {int(self.clock == "frames")}
#define HR_REACH {self.reach}
#define HR_START_HEADING {angle(*self.points[:2])}
#define HR_RIVALS {n}
extern uint8_t race_started, race_lap, race_next, race_place, race_done, race_finishers;
extern uint8_t race_current, race_best_lap;
extern uint16_t race_time, race_split, race_last, race_best;
#if HR_RIVALS
typedef struct {{ uint16_t elapsed, rx, ry; uint8_t lap, next; }} hr_rival_t;
extern hr_rival_t race_rivals[HR_RIVALS];
#endif
"""
        data = f"static const Point gates[HR_CHECKPOINTS] = {{{points}}};\n"
        if lanes:
            data += "static const Lane lanes[HR_RIVALS]={\n    " + ",\n    ".join(lanes) + "\n};\n"
            out.remember(8 * n, "race_rivals")
        data += self.cars.table([actors.player.name, *[rival.name for rival in self.rivals]])
        out.files["game_track.h"] = data
        out.remember(1, "race_started", "race_lap", "race_next", "race_place", "race_done", "race_finishers")
        out.remember(1, "race_current", "race_best_lap")
        out.remember(2, "race_time", "race_split", "race_last", "race_best")
        plan.charge("race", "rom", (4 + 7 * n) * len(self.points) + 2 * n + 16 * (n + 1))
        plan.charge("race", "wram", 16 + 8 * n)
