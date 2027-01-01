"""Record selected fields at action boundaries, independent of the frame clock."""

from ..compiler.contract import BUTTONS, ident, number


class Moves:
    def __init__(self, game):
        self.game = game
        self.fields = ()
        self.button = None

    def enable(self, fields, steps, button):
        if self.fields:
            raise ValueError("Use one g.undo call for all fields in a move")
        if button is not None and (not isinstance(button, str) or button not in BUTTONS):
            raise ValueError("Choose one undo button or None for manual hr_undo()")
        number(len(fields), 1, 255, "undo field count")
        fields = tuple(ident(name) for name in fields)
        if len(set(fields)) != len(fields):
            raise ValueError("List each undo field once")
        self.game.use("undo", steps=steps)
        self.fields, self.button = fields, button
        return "hr_remember()"

    def compile(self, out, plan):
        if "undo" not in plan.packages:
            return
        if not self.fields:
            raise ValueError('Record fields with g.undo("score", "turn")')
        for name in self.fields:
            if name not in self.game.fields:
                raise ValueError(f"Cannot undo missing game field {name}")
        count = len(self.fields)
        size = 2 * count * plan.packages["undo"].values["steps"]
        plan.charge("undo", "wram", size)
        out.remember(size, "hr_moves")
        out.remember(1, "hr_move_next", "undo_depth", "undone")
        button = "J_" + self.button.upper() if self.button else "0"
        out.header += f"""
#define HR_MOVE_FIELDS {count}
#define HR_MOVE_BUTTON {button}
extern int16_t hr_moves[hrp_undo_steps][HR_MOVE_FIELDS];
extern uint8_t hr_move_next, undo_depth, undone;
void hr_remember(void) BANKED;
uint8_t hr_undo(void) BANKED;
void hr_clear_undo(void) BANKED;
"""
        pointers = ", ".join("&" + field for field in self.fields)
        out.files["game_move_fields.h"] = (
            '#include "game_fields.h"\n'
            + "static int16_t *const hr_move_fields[] = {"
            + pointers
            + "};\n"
        )
