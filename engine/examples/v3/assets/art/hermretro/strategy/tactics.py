"""A weighted movement field over a room or a bounded section of a larger map."""

from ..actors.prefabs import ROLES
from ..compiler.contract import number
from ..world.layout import symbol


class Tactics:
    def __init__(self, game):
        self.game = game
        self.room = None

    def board(self, *, room=None, area=None, costs=None, obstacles="actor enemy npc crate player"):
        if self.room:
            raise ValueError("Use one tactical area in a game")
        self.room = self.game.world.resolve(room)
        width, height = len(self.room.rows[0]), len(self.room.rows)
        if area is not None and (not isinstance(area, (tuple, list)) or len(area) != 4):
            raise ValueError("Use area=(x,y,width,height) in tiles")
        x, y, w, h = area if area is not None else (0, 0, width, height)
        self.left = number(x, 0, width - 1, "board x")
        self.top = number(y, 0, height - 1, "board y")
        self.width = number(w, 1, min(width - x, 64), "board width")
        self.height = number(h, 1, min(height - y, 64), "board height")
        number(w * h, 1, 512, "board cells, narrow area=(x,y,width,height)")
        if costs is not None and not isinstance(costs, dict):
            raise ValueError("Give movement costs as a mapping of terrain symbols to integers")
        self.costs = {symbol(k): number(v, 0, 15, "movement cost") for k, v in (costs or {}).items()}
        roles = set(obstacles.split() if isinstance(obstacles, str) else obstacles)
        if roles - set(ROLES):
            raise ValueError(f"Choose obstacle roles from {ROLES}")
        self.mask = sum(1 << ROLES.index(r) for r in roles)
        self.game.use("tactics")
        return self

    def _point(self, point):
        if not self.room:
            raise ValueError("Call g.tactics.board first")
        x, y = self.room.point(point)
        number(x, self.left, self.left + self.width - 1, "tactical x")
        number(y, self.top, self.top + self.height - 1, "tactical y")
        return f"{x},{y}"

    def path(self, start, goal, *, budget=65535):
        number(budget, 0, 65535, "movement budget")
        return f"hr_plan_path({self._point(start)},{self._point(goal)},{budget}u)"

    def reach(self, start, budget):
        number(budget, 0, 65535, "movement budget")
        return f"hr_reach({self._point(start)},{budget}u)"

    def _prices(self):
        world = self.game.world
        prices = [0 if material & 1 else 1 for _, _, material in world.records]
        assigned = {}
        for mark, cost in self.costs.items():
            if mark not in world.indices or mark in world.markers:
                raise ValueError(f"Define tactical terrain {mark!r} first")
            ids = {world.indices[mark]}
            for (key, _), record in world.variants.items():
                if key == mark and (index := world.terrain_id(record)) is not None:
                    ids.add(index)
            for index in ids:
                if index in assigned and assigned[index] != cost:
                    raise ValueError(f"Give {mark!r} distinct terrain to distinguish movement costs")
                prices[index] = assigned[index] = cost
        return prices

    def compile(self, out, plan):
        if "tactics" not in plan.packages:
            return
        if not self.room:
            raise ValueError("Describe a tactical area with g.tactics.board")
        cells = self.width * self.height
        prices = self._prices()
        plan.charge("tactics", "wram", 5 * cells + 54)
        plan.charge("tactics", "rom", len(prices))
        out.files["game_paths.h"] = "static const uint8_t prices[]={" + ", ".join(map(str, prices)) + "};\n"
        out.header += f"""
#define HR_PATH_ROOM ROOM_{self.room.name}
#define HR_PATH_X {self.left}
#define HR_PATH_Y {self.top}
#define HR_PATH_W {self.width}
#define HR_PATH_H {self.height}
#define HR_PATH_CELLS {cells}
#define HR_OBSTACLES {self.mask}u
#define PATH_IDLE 0
#define PATH_PENDING 1
#define PATH_FOUND 2
#define PATH_BLOCKED 3
#define PATH_RANGE 4
#define PATH_STALE 5
#define PATH_OUTSIDE 6
#define PATH_NONE 65535u
extern uint8_t path_status,path_next;
extern uint16_t path_cost,path_visited;
uint8_t hr_plan_path(int16_t x,int16_t y,int16_t goal_x,int16_t goal_y,uint16_t budget) BANKED;
uint8_t hr_reach(int16_t x,int16_t y,uint16_t budget) BANKED;
uint16_t hr_distance(int16_t x,int16_t y) BANKED;
uint8_t hr_path_step(int16_t x,int16_t y) BANKED;
uint8_t hr_path_back(int16_t x,int16_t y) BANKED;
"""
