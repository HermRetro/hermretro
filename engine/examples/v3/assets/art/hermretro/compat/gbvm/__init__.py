"""Translate checked GBVM events into room tasks using only the selected V3 runtime."""

from dataclasses import dataclass
from textwrap import indent

from ...compiler.contract import ident
from ...compiler.emit import module
from .assembly import NAME
from .lower import translate
from .saves import SaveAccess, compile_saves


def bindings(values, fields):
    if values is None:
        return {}
    if not isinstance(values, dict):
        raise ValueError("GBVM variables map symbols or numeric slots to game fields")
    result = {}
    for source, field in values.items():
        if type(source) not in (str, int) or str(source) in result:
            raise ValueError("Give distinct GBVM variable names or slot numbers")
        key = str(source)
        if not (NAME.fullmatch(key) or (key.isdecimal() and len(key) <= 5)):
            raise ValueError(f"Invalid GBVM variable {key!r}")
        if ident(field) not in fields:
            raise ValueError(f"GBVM {key}: declare the game field {field} first")
        result[key] = field
    return result


@dataclass
class Script:
    name: str
    code: str | None
    lines: list[int]
    fields: list[str]
    gates: bool
    saves: SaveAccess
    breakpoint: bool = False

    def compile(self, out):
        if self.code is None:
            if self.breakpoint:
                out.header += "\n#include <gbdk/emu_debug.h>\n"
            return
        out.header += f"\nuint8_t hr_gbvm_{self.name}(void) BANKED;\n"
        out.files[f"game_gbvm_{self.name}.c"] = module(self.code)


def compile_scripts(game, out, plan):
    compile_saves(game, out, plan)
    for script in game.vm_scripts.values():
        script.compile(out)


def cases(instructions, blocks):
    for index in sorted(blocks):
        block = blocks[index]
        yield f"case {index}: /* GBVM line {instructions[index].line} */"
        if block.code:
            yield indent(block.code, "    ")
        if block.successors:
            yield f"    hr_regs->pc = {block.successors[0][0]};"
            yield "    return 0;" if block.command == "VM_IDLE" else "    break;"


def program(name, instructions, blocks, frame):
    body = "\n".join(cases(instructions, blocks))
    validate = ""
    if "hr_vm_divisor(" in body:
        validate = f"""static uint8_t hr_vm_divisor(int16_t value) {{
    if (value) return 1;
    hrp_tasks_fail(TASK_{name});
    return 0;
}}
"""
    slot = fail = ""
    if frame.slots.indirect:
        validate += frame.slots.resolver(name, frame.maximum)
        slot = "\n    int16_t *hr_slot;"
        fail = "\n            hr_bad_slot:"
    if frame.breakpoint:
        validate = "#include <gbdk/emu_debug.h>\n" + validate
    return f"""{validate}
uint8_t hr_gbvm_{name}(void) BANKED {{
    hr_local_{name}_t *hr_regs = &task_{name};{slot}
    uint8_t hr_work = 16;
    while (hr_work--) {{
        switch (hr_regs->pc) {{
{indent(body, "            ")}
            case {len(instructions)}: return 1;
            default:{fail}
                hrp_tasks_fail(TASK_{name});
                return 0;
        }}
    }}
    return 0;
}}
"""


def prepare(game, name, source, variables, constants):
    if ident(name) in game.vm_scripts or name in game.tasks.items:
        raise ValueError(f"Duplicate task {name}")
    values = {} if constants is None else constants
    if not isinstance(values, dict) or any(
        not isinstance(key, str) or not NAME.fullmatch(key) or type(value) is not int for key, value in values.items()
    ):
        raise ValueError("GBVM constants map symbol names to integers")
    refs = bindings(variables, game.fields)
    try:
        frame, instructions, blocks = translate(name, source, game.fields, refs, values)
    except ValueError as exc:
        raise ValueError(f"{name}: {exc}") from None
    if frame.players > 1:
        game.sgb.pad(frame.players)
    if frame.numbers:
        game.use("numbers")
    return frame, instructions, blocks


def schedule(game, name, frame, instructions, blocks, **options):
    local = {"pc": 0, **{f"s{i}": 0 for i in range(frame.maximum)}}
    if frame.wait:
        local["delay"] = 0
    code = program(name, instructions, blocks, frame)
    action = game.task(name, ("until", f"hr_gbvm_{name}()"), local=local, **options)
    if frame.saves.requests:
        game.use("save")
    game.vm_scripts[name] = Script(
        name, code, [cmd.line for cmd in instructions], sorted(frame.used), frame.gates, frame.saves
    )
    return action


def register(game, name, source, variables, constants, **options):
    compiled = prepare(game, name, source, variables, constants)
    return schedule(game, name, *compiled, **options)


# Only unconditional, stack-free operations can share the surrounding
# event's task. New instructions keep their own scheduler by default.
IMMEDIATE = {"VM_SET", "VM_SET_CONST", "VM_INPUT_GET", "VM_RAND", "VM_TEST_TERMINATE"}


def event(game, name, source, variables, room):
    frame, instructions, blocks = prepare(game, name, source, variables, None)
    if len(instructions) <= 16 and all(cmd.op in IMMEDIATE for cmd in instructions):
        game.vm_scripts[name] = Script(
            name, None, [cmd.line for cmd in instructions], sorted(frame.used), False, frame.saves, frame.breakpoint
        )
        return [("write", blocks[i].code) for i in range(len(instructions))]
    action = schedule(game, name, frame, instructions, blocks, room=room, start=False)
    return [("do", action), ("join", name)]
