"""Resolve GBVM save operands against the final tagged field layout."""

from dataclasses import dataclass, field

from .assembly import STACK, Instruction, number


@dataclass
class SaveAccess:
    requests: list[tuple[Instruction, int, list[str]]] = field(default_factory=list)
    poll: bool = False

    def statement(self, cmd, frame):
        if cmd.op == "VM_POLL_LOADED":
            self.poll = True
            return f"{frame.ref(cmd, cmd.args[0])} = hr_vm_loaded;\nhr_vm_loaded = 0;"

        slot = number(cmd, cmd.args[-1], frame.constants, 0, 7)
        if cmd.op == "VM_SAVE_CLEAR":
            self.requests.append((cmd, slot, []))
            return f"hr_erase({slot});"

        status, target, source, count, _ = cmd.args
        result = frame.ref(cmd, status)
        length = number(cmd, count, frame.constants, 0, 32)
        if not length:
            # Presence checks may use dummy indices for both ignored operands.
            frame.slots.index(cmd, source, frame)
            frame.slots.index(cmd, target, frame)
            self.requests.append((cmd, slot, []))
            return f"{result} = hr_exists({slot});"

        # Studio clamps a negative source to global zero, never to a stack slot.
        if STACK.fullmatch(source) or (source.startswith("-") and frame.slots.index(cmd, source, frame) < 0):
            source = "0"
        if length == 1:
            sources = [frame.ref(cmd, source)]
            targets = [frame.ref(cmd, target)]
        else:
            sources = frame.slots.span(cmd, source, length, frame)
            targets = frame.slots.span(cmd, target, length, frame)
        self.requests.append((cmd, slot, sources))
        if length == 1:
            return f"{result} = hr_peek({slot}, SAVED_{sources[0]}, &{targets[0]});"
        return batch(slot, sources, targets, result)

    def validate(self, game, plan):
        # Authors can select fields or change the slot count after declaring scripts.
        for cmd, slot, sources in self.requests:
            slots = plan.packages["save"].values["slots"]
            if slot >= slots:
                raise cmd.error(f"slot {slot} is outside the configured range 0..{slots - 1}")
            if game.save.names is not None:
                for name in sources:
                    if name not in game.save.names:
                        raise cmd.error(f"include {name} in g.save.enable(fields=...) to preview it")


def batch(slot, sources, targets, result):
    # Keep the journal scan and all scratch values in one call. Publish only a
    # complete result, with the status last even when it aliases a destination.
    keys = ", ".join(f"SAVED_{name}" for name in sources)
    writes = "\n".join(f"        {target} = hr_values[{i}];" for i, target in enumerate(targets))
    return f"""{{
    uint8_t hr_keys[] = {{{keys}}};
    int16_t hr_values[{len(sources)}];
    if (hr_preview_batch({slot}, {len(sources)}, hr_keys, hr_values)) {{
{writes}
        {result} = 1;
    }} else {result} = 0;
}}"""


def compile_saves(game, out, plan):
    poll = batch_read = False
    for name, script in game.vm_scripts.items():
        try:
            script.saves.validate(game, plan)
        except ValueError as exc:
            raise ValueError(f"{name}: {exc}") from None
        poll |= script.saves.poll
        batch_read |= any(len(sources) > 1 for _, _, sources in script.saves.requests)
    if batch_read:
        out.header += """
#define HR_SAVE_BATCH 1
uint8_t hr_preview_batch(uint8_t slot, uint8_t count, uint8_t *fields, int16_t *results) BANKED;
"""
    if poll:
        plan.charge("GBVM load flag", "wram", 1)
        out.header += "\nextern uint8_t hr_vm_loaded;\n"
        out.files["game_vm_loaded.c"] = '#include "art.h"\nuint8_t hr_vm_loaded;\n'
        out.before["load"] = out.before.get("load", "") + "\nhr_vm_loaded = 1;"
        out.before["restart"] = out.before.get("restart", "") + "\nhr_vm_loaded = 0;"
        out.remember(1, "hr_vm_loaded")
