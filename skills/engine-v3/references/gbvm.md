# GBVM events

Use a [task](tasks.md) for new scripts. Translate an existing GB Studio event body when its operations fit.

```python
from hermretro import Game
g=Game(score=0)
g.gbvm("reward", """
VM_INPUT_WAIT 16
VM_RPN
    .R_REF VAR_SCORE
    .R_INT16 BONUS
    .R_OPERATOR .ADD
    .R_REF_SET VAR_SCORE
    .R_STOP
VM_STOP
""", variables={"VAR_SCORE":"score"}, constants={"BONUS":12})
g.test("collect","-:8").expect(score=0).then("a:4 -:8",score=12,tasks={"reward":"done"})
g.build()
```

Map names or numeric slots to declared fields. A field name works directly. Labels use `name:` or `1$:`. Supply event text without assembler headers.

* Use VM_SET, VM_SET_CONST, VM_PUSH_CONST, VM_PUSH_VALUE, VM_POP, VM_RESERVE, VM_IF, VM_IF_CONST, VM_JUMP, VM_LOOP, VM_STOP, VM_IDLE, VM_INPUT_WAIT, VM_INPUT_GET (`.JOY0`–`.JOY3`, extra [SGB pads](devices.md) need `target="compatible"`), or VM_INVOKE for b_wait_frames, _wait_frames.
* VM_RPN supports .R_INT8, .R_INT16, .R_REF, .R_REF_SET, .R_OPERATOR and .R_STOP. Use signed comparisons, logic, arithmetic, bit operations, shifts, MIN, MAX, ABS, NEG, ISQRT, ATAN2 or RND. Random values use the V3 seed. A zero divisor or random limit fails the task. A branch must join at the same stack depth.
* Each task executes up to 16 instructions per update. Use up to 128 instructions, 256 including RPN, and 15 stack slots including a wait counter. Storage resets on start. Find the current instruction in `task_reward.pc` and its line in `g.inspect()["game"]["gbvm"]["reward"]["lines"]`.

Check a stopped or waiting instruction with `tasks={"reward":{"state":"running","line":2}}`. Use the opening VM_RPN line for a calculation.

Other commands, arbitrary memory, asset pointers and plugin opcodes require a native implementation or the original project. This translates a subset of operations. It does not run GBVM bytecode or preserve exact scheduler timing.
