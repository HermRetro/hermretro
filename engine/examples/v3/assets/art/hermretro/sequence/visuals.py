"""Transient actor effects run on task time. Only drawing changes, never world coordinates."""

from ..actors.slots import actor_slot
from ..compiler.contract import ident, number


class Visuals:
    def __init__(self, game):
        self.game = game
        self.shift = self.emote = self.mask = False

    def slot(self, program, target):
        room = self.game.tasks.items[program.name].room
        return actor_slot(self.game, target, room)

    def step(self, program, step, after):
        clock = program.clock
        match step:
            case ("sprites", visible):
                if type(visible) is not bool:
                    raise ValueError("Use True to show sprites or False to hide them")
                self.mask = True
                return program.case(f"hr_sprites_hidden={int(not visible)}; return {after};")
            case ("flicker", target, duration):
                slot = self.slot(program, target)
                number(duration, 1, 65535, "flicker duration")
                self.shift = True
                draw = f"if (!(({clock}-1u)&2u)) hr_actor_shift[{slot}]=HR_SKIP_ACTOR;"
            case ("split", target, way, distance, speed):
                slot = self.slot(program, target)
                if way not in ("in", "out"):
                    raise ValueError("Use in or out for a split")
                number(distance, 1, 2048, "split distance in pixels")
                number(speed, 1, distance, "split step in pixels")
                count = distance // speed
                # Both endpoints are visible for a right/left pair.
                duration = 2 * (count + 1)
                self.shift = True
                n = f"(({clock}-1u)>>1)"
                index = f"({count}u-{n})" if way == "in" else n
                # Keep the store outside the sign choice. SDCC 4.6 can otherwise
                # write the result back to a temporary instead of the sprite offset.
                draw = (
                    f"int16_t gap=(int16_t)({index}*{speed}u); "
                    f"if (!({clock}&1u)) gap=-gap; hr_actor_shift[{slot}]=gap;"
                )
            case ("emote", target, pose, duration, *options):
                slot = self.slot(program, target)
                number(duration, 1, 65535, "emote duration")
                if ident(pose) not in self.game.art.pose_info:
                    raise ValueError(f"Unknown emote sprite {pose}")
                self.emote = True
                if options:
                    if len(options) != 1 or not isinstance(options[0], (list, tuple)) or len(options[0]) != 2:
                        raise ValueError("An emote takes an optional (x,y) pixel offset")
                    x, y = [number(value, -512, 512, "emote offset") for value in options[0]]
                else:
                    w, h, *_ = self.game.art.pose_info[pose]
                    x, y = f"((int16_t)actors[{slot}].w-{w})/2", -h
                # Serialize concurrent bubbles instead of silently replacing a cue.
                draw = (
                    f"if (hr_bubble_slot) return HR_TASK_BUSY; "
                    f"hr_bubble_slot={slot + 1}; hr_bubble_pose=POSE_{pose}; "
                    f"hr_bubble_x={x}; hr_bubble_y=({y})+hr_bubble_offset({clock});"
                )
            case _:
                return None
        return program.case(f"{draw} return {clock}>={duration}u ? {after} : step;")

    def compile(self, out, plan):
        if self.mask:
            plan.charge("tasks", "wram", 1)
            out.remember(1, "hr_sprites_hidden")
            out.header += "\n#define HR_SPRITE_MASK 1\nextern uint8_t hr_sprites_hidden;\n"
            out.after["render"] = out.after.get("render", "") + "\nif (hr_sprites_hidden) hr_blank_sprites();"
        if self.emote:
            plan.charge("actors", "wram", 6)
            out.remember(1, "hr_bubble_slot", "hr_bubble_pose")
            out.remember(2, "hr_bubble_x", "hr_bubble_y")
            out.header += """
#define HR_EMOTES 1
extern uint8_t hr_bubble_slot, hr_bubble_pose;
extern int16_t hr_bubble_x, hr_bubble_y;
int8_t hr_bubble_offset(uint16_t frame) BANKED;
"""
        if self.shift:
            size = 2 * self.game.actors.capacity
            plan.charge("actors", "wram", size)
            out.remember(size, "hr_actor_shift")
            out.header += """
#define HR_SKIP_ACTOR (-32767-1)
extern int16_t hr_actor_shift[HR_CAPACITY];
"""
