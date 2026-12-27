"""Compact, room-local undo for grid puzzles. Store only the two bodies a push moved."""

from ..actors.movement import MOVEMENT
from ..actors.prefabs import ROLES
from ..compiler.contract import ident, number


class PushHistory:
    def __init__(self, game):
        self.game = game
        self.fields = ()

    def enable(self, steps, button, fields):
        if not isinstance(fields, (tuple, list)):
            raise ValueError("Give a list of game field names to restore with a push")
        number(len(fields), 0, 255, "push undo fields")
        self.fields = tuple(ident(name) for name in fields)
        if len(set(self.fields)) != len(self.fields):
            raise ValueError("List each push undo field once")
        self.game.use("push_history", steps=steps, button=button)

    def _validate(self):
        game = self.game
        player = game.actors.player
        if "push" not in player.abilities:
            raise ValueError('Push undo needs g.player(controller="grid").ability("push")')
        if player.abilities.keys() & {"pull", "carry", "throw"}:
            raise ValueError(
                "Push undo tracks pushes only. Use g.rewind() for pulling, carrying or throwing."
            )
        grid = player.tuning.get("grid", MOVEMENT["grid"])
        crates = 0
        for room, placements in zip(game.world.rooms, game.actors.records, strict=True):
            if (room.controller or player.values.get("controller")) != "grid":
                continue
            hero = placements[0]
            for body in placements:
                if ROLES[body.role] != "crate":
                    continue
                crates += 1
                if (hero.width, hero.height, body.width, body.height) != (grid,) * 4:
                    raise ValueError(f"{room.name}: push undo needs {grid}x{grid} player and crate hitboxes")
                if (body.x - hero.x) % grid or (body.y - hero.y) % grid or body.ai:
                    raise ValueError(f"{room.name}: align stationary crates to the player's {grid}px grid")
        if not crates:
            raise ValueError('For push undo, place a crate in a room with controller="grid"')
        for name in self.fields:
            if name not in game.fields:
                raise ValueError(f"Cannot undo missing game field {name}")

    def compile(self, out, plan):
        if "push_history" not in plan.packages:
            return
        self._validate()
        options = plan.packages["push_history"].values
        button = options["button"]
        pause, rewind = plan.packages.get("pause"), plan.packages.get("rewind")
        if (pause and button in (pause.values["button"], pause.values["step"] - 1)) or (
            rewind and button == rewind.values["button"]
        ):
            raise ValueError("Give push undo its own button, separate from pause, step and rewind")
        self.game.freeze("motion", when="hr_mode[stage]==CONTROL_GRID && ((held|pressed) & HR_UNDO_BUTTON)")
        size = (9 + 2 * len(self.fields)) * options["steps"]
        plan.charge("push_history", "wram", size)
        out.remember(size, "hr_pushes")
        out.remember(1, "hr_next_push", "push_depth", "push_started", "push_undone")
        out.header += f"""
#define HR_UNDO_BUTTON (J_A << hrp_push_history_button)
#define HR_PUSH_FIELDS {len(self.fields)}
typedef struct {{
    int16_t x,y,box_x,box_y;
    uint8_t box;
#if HR_PUSH_FIELDS
    int16_t fields[HR_PUSH_FIELDS];
#endif
}} hr_push_t;
extern hr_push_t hr_pushes[hrp_push_history_steps];
extern uint8_t hr_next_push, push_depth, push_started, push_undone;
"""
        if self.fields:
            pointers = ", ".join("&" + field for field in self.fields)
            out.files["game_push_fields.h"] = (
                '#include "game_fields.h"\n'
                + "static int16_t *const hr_push_fields[] = {"
                + pointers
                + "};\n"
            )
