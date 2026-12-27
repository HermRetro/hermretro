"""Explain common authoring mistakes without imposing goals on an open-ended game."""

from ..actors.prefabs import ALIASES, ROLES
from .paths import flood
from .platforms import jumps


class Review:
    def __init__(self, world, *, solid, hurt, ledge):
        self.solid, self.hurt, self.ledge = solid, hurt, ledge
        self.world = world
        self.actors = world.game.actors
        self.names = list(self.actors.types)
        self.rooms = {room.name for room in world.rooms}
        self.items = {}
        self.gates = []
        self.arrivals = {}
        self.issues = []
        self.advice = []

    def hint(self, room, kind, message):
        if len(self.advice) < 16:
            self.advice.append(dict(room=room.name, code=kind, message=message, advisory=True))

    def report(self, room, kind, message):
        if len(self.issues) < 64:
            self.issues.append(dict(room=room.name, code=kind, message=message))

    def room(self, index, room, cells):
        actors = self.actors.records[index]
        if not actors:
            return
        names = [self.names[a.kind] for a in actors]
        kinds = [ROLES[a.role] for a in actors]
        terrain = [r[2] for r in self.world.records]
        blocked = {id for id, value in enumerate(terrain) if value & self.solid}
        if self.actors.player:
            self.arrivals[room.name] = (room, actors[0], cells, blocked)
            self._player(room, actors, names, kinds, cells, blocked, terrain)
        self._warnings(room, actors, kinds, cells, terrain)
        for name, other, destination, required in self.actors.doors:
            if name not in names:
                continue
            self.gates.append((room, name, other, required, destination))
        for name, (field, amount, _) in self.actors.pickups.items():
            if name in names and amount > 0:
                self.items[room.name, field] = (
                    self.items.get((room.name, field), 0) + names.count(name) * amount
                )

    def _passages(self, room, cells):
        """Allow traversable open gates in the path search only. The ROM still starts closed."""
        paths = cells.copy()
        for gate in self.world.game.puzzle.gates:
            body = gate.body
            if body.room is not room:
                continue
            opened = body.frames["open"][0][0]
            terrain = self.world.terrain.get(opened)
            if terrain is None or terrain[2] & self.solid:
                continue
            for y in range(body.y, body.y + body.height):
                row = paths[y]
                paths[y] = row[: body.x] + bytes(body.width) + row[body.x + body.width :]
        return paths

    def _player(self, room, actors, names, kinds, cells, blocked, terrain):
        hero = actors[0]
        start = hero.x // 8, hero.y // 8
        under = {
            cells[y][x]
            for y in range(hero.y // 8, (hero.y + hero.height - 1) // 8 + 1)
            for x in range(hero.x // 8, (hero.x + hero.width - 1) // 8 + 1)
        }
        if under & blocked:
            self.report(room, "solid_start", f"Player overlaps a wall at {start}. Move or resize the start.")
        if any(terrain[n] & self.hurt for n in under):
            self.report(room, "hurt_start", f"Player touches hazardous terrain at {start}.")
        mode = room.controller or self.actors.player.values.get("controller")
        mode = ALIASES.get(mode, mode)
        if mode in ("platformer", "climb"):
            jumps(
                self,
                room,
                actors,
                kinds,
                cells,
                blocked,
                {i for i, m in enumerate(terrain) if m & self.ledge},
            )
            return
        if mode not in ("topdown", "grid", "fly", "swim") or under & blocked:
            return
        targets = [i for i, k in enumerate(kinds) if k in ("pickup", "door", "npc", "checkpoint")]
        if not targets:
            return
        paths = self._passages(room, cells)
        seen, complete = flood(paths, start, blocked, body=(hero.width, hero.height))
        if not complete:
            self.report(
                room, "path_limit", "Static search reached 65,536 cells. Verify distant goals on the ROM."
            )
            return
        for i in targets:
            a = actors[i]
            if not any(
                (x, y) in seen
                for x in range((a.x - hero.width) // 8 + 1, (a.x + a.width - 1) // 8 + 1)
                for y in range((a.y - hero.height) // 8 + 1, (a.y + a.height - 1) // 8 + 1)
            ):
                self.report(
                    room,
                    "blocked_goal",
                    f"No open tile path from {start} to {names[i]} at {(a.x // 8, a.y // 8)} for a "
                    f"{hero.width}x{hero.height}px body. Check passage width or unlocks.",
                )

    def _warnings(self, room, actors, kinds, cells, terrain):
        foes = [a for i, a in enumerate(actors) if kinds[i] == "enemy"]
        if any(sum(abs(b.x - a.x) < 40 and abs(b.y - a.y) < 32 for b in foes) > 8 for a in foes):
            self.report(
                room,
                "crowding",
                "At least nine enemies cluster within one small area. Check timing and sprite loss.",
            )
        hidden = {i for i, m in enumerate(terrain) if m & self.hurt and self.world.records[i][:2] == (0, 0)}
        if hidden and any(hidden.intersection(row) for row in cells):
            self.report(
                room, "hidden_hurt", "A hazard matches the empty tile. Give it distinct art or a warning cue."
            )

    def finish(self):
        if not self.rooms:
            return []
        reachable = {self.world.rooms[0].name}
        reachable.update(k for k in self.rooms if self.world.game.fields.get("visited_" + k))
        for _ in self.rooms:
            before = len(reachable)
            for room, _name, target, required, _destination in self.gates:
                if room.name in reachable and target in self.rooms and self._satisfied(required, reachable):
                    reachable.add(target)
            if len(reachable) == before:
                break
        for room, name, target, required, destination in self.gates:
            if not self._satisfied(required, reachable):
                self.report(
                    room,
                    "missing_key",
                    f"No sufficient placed source for {name} requirements {required}. Check scripted rewards or locks.",
                )
            if target in self.arrivals:
                other, player, cells, blocked = self.arrivals[target]
                x, y = destination
                x = player.x if x < 0 else x
                y = player.y if y < 0 else y
                if x + player.width > len(cells[0]) * 8 or y + player.height > len(cells) * 8:
                    raise ValueError(f"Door {name} puts part of the player outside {target}")
                if any(
                    cells[j][i] in blocked
                    for j in range(y // 8, (y + player.height - 1) // 8 + 1)
                    for i in range(x // 8, (x + player.width - 1) // 8 + 1)
                ):
                    self.report(other, "solid_door", f"Door {name} lands inside a wall at {(x, y)} pixels.")
                if (
                    room.name != target
                    and not other.ending
                    and not any(gate[0] == other for gate in self.gates)
                ):
                    self.report(
                        other,
                        "no_exit",
                        f"Door {name} enters a room with no declared exit. Check its ending or return rule.",
                    )
        if self.gates:
            for room in self.world.rooms:
                if room.name not in reachable:
                    self.report(
                        room,
                        "no_entry",
                        "No path from the first room through declared gates. Check scripted travel.",
                    )
        if self.issues and self.world.strict:
            first = self.issues[0]
            raise ValueError(f"{first['room']} {first['code']}: {first['message']}")
        return self.issues + self.advice[: 64 - len(self.issues)]

    def _satisfied(self, required, rooms):
        for key, needed in required.items():
            if self.world.game.fields[key] + sum(self.items.get((room, key), 0) for room in rooms) < needed:
                return False
        return True
