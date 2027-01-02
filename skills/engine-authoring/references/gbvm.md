# GBVM events

Use a [task](tasks.md) for new scripts. Translate an existing GB Studio event body when its operations fit.

```python
from hermretro import Game
g=Game(score=0)
g.gbvm("reward", """
VM_INPUT_WAIT 16
VM_PUSH_CONST BONUS
VM_CALL award
VM_STOP
award:
VM_RPN
    .R_REF VAR_SCORE
    .R_REF .ARG1
    .R_OPERATOR .ADD
    .R_REF_SET VAR_SCORE
    .R_STOP
VM_RET_N 1
""", variables={"VAR_SCORE":"score"}, constants={"BONUS":12})
g.test("collect","-:8").expect(score=0).then("a:4 -:8",score=12,tasks={"reward":"done"})
g.build()
```

`g.gbvm` always creates a task. On import, up to 16 consecutive VM_SET, VM_SET_CONST, VM_INPUT_GET, VM_RAND or VM_TEST_TERMINATE instructions can run inside the calling event. These keep a source line map without adding a task.

Map names or numeric slots to declared fields. A field name works directly. Labels use `name:` or `1$:`. Supply event text without assembler headers.

* Use VM_SET, VM_SET_CONST, VM_PUSH_CONST, VM_PUSH_VALUE, VM_POP, VM_RESERVE, VM_IF, VM_IF_CONST, VM_JUMP, VM_LOOP, VM_STOP, VM_IDLE, VM_INPUT_WAIT, VM_INPUT_GET (`.JOY0`–`.JOY3`, extra [SGB pads](devices.md) need `target="compatible"`), or VM_INVOKE for b_wait_frames, _wait_frames.
* `VM_CALL award` jumps to a label in the same script. At entry, `.ARG0` is a protected return word and `.ARG1` is the last argument pushed. Pop any temporary values before `VM_RET`. Use `VM_RET_N 1` to also drop one argument. Both resume after the call.
* Calls can nest and wait. Each uses one of the 15 stack slots. Keep the same stack layout at every call to a given routine and drop the same number of arguments on all its returns. Each routine needs a reachable return. Keep branches inside the routine. Recursion, far calls and native calls are unsupported.
* VM_LOCK holds other tasks and player movement through waits. VM_UNLOCK releases one level. Exit, failure and cancellation release all levels. Keep a way out of any locked loop.
* `VM_SWITCH v, 2, 0` reads two `.dw value, label` rows and pops zero slots. First match jumps, otherwise execution continues after the rows. `VM_GET_TLOCAL v, 0` reads the bottom live slot, `-1` reads the top.
* `VM_RATE_LIMIT_CONST 20, due, skip` jumps to `skip` while the 16-bit deadline is ahead of `ticks`, otherwise sets it 20 ticks ahead. Keep intervals under 32768.
* With `variables={4:"life",5:"mana"}`, `VM_MEMSET 4, 10, 2` refills both. VM_MEMCPY needs disjoint ranges. Use up to 32 consecutive declared words or live stack slots. `VM_RAND life, 1, 6` rolls 1–6 using the HermRetro Engine seed.
* `VM_SAVE_PEEK ok, 8, 4, 2, 0` copies slot 0’s saved words 4–5 to 8–9. Map all four indices. A miss leaves both unchanged. Status is written last. Count 0 checks existence. Read up to 32 fields. `VM_SAVE_CLEAR 0` erases slot 0. `VM_POLL_LOADED flag` consumes the last successful HermRetro Engine restore once across scripts. These use [HermRetro Engine saves](saves.md).
* VM_PUSH_REFERENCE takes a numbered global. VM_GET_INDIRECT, VM_SET_INDIRECT, VM_PUSH_VALUE_IND, .R_REF_IND and .R_REF_SET_IND follow a slot number. An unmapped number or a negative index past the live stack fails the task.
* VM_RPN supports .R_INT8, .R_INT16, .R_REF, .R_REF_SET, .R_OPERATOR and .R_STOP. Use signed comparisons, logic, arithmetic, bit operations, shifts, MIN, MAX, ABS, NEG, ISQRT, ATAN2 or RND. A zero divisor or RND limit fails the task. A branch must join at the same stack depth.
* Each task executes up to 16 instructions per update. Use up to 128 instructions, 256 including RPN and tables, and 15 stack slots including a wait counter. Storage resets on start. Find the current instruction in `task_reward.pc` and its line in `g.inspect()["game"]["gbvm"]["reward"]["lines"]`.

Check a stopped or waiting instruction with `tasks={"reward":{"state":"running","line":2}}`. Use the opening VM_RPN line for a calculation.

Other commands, arbitrary memory, asset pointers and plugin opcodes require a native implementation or the original project. This translates a subset of operations. It does not run GBVM bytecode or preserve exact scheduler timing.

GB Studio test projects can use `VM_TEST_TERMINATE 0` for an emulator breakpoint or `.TEST_WAIT_VBL` to wait one refresh first. On hardware execution continues.
