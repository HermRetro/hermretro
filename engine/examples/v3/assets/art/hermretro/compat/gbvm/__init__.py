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
    code: str
    lines: list[int]
    fields: list[str]
    gates: bool
    saves: SaveAccess

    def compile(self, out):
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


def register(game, name, source, variables, constants, **options):
    ident(name)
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
    local = {"pc": 0, **{f"s{i}": 0 for i in range(frame.maximum)}}
    if frame.wait:
        local["delay"] = 0
    code = program(name, instructions, blocks, frame)
    if frame.players > 1:
        game.sgb.pad(frame.players)
    if frame.numbers:
        game.use("numbers")
    action = game.task(name, ("until", f"hr_gbvm_{name}()"), local=local, **options)
    if frame.saves.requests:
        game.use("save")
    game.vm_scripts[name] = Script(
        name, code, [cmd.line for cmd in instructions], sorted(frame.used), frame.gates, frame.saves
    )
    return action
