import assert from "node:assert/strict";
import test from "node:test";
import { directCalls, unsafeCalls } from "../../../engine/src/build/c-banks.js";

test("direct calls use final linked banks, including tail jumps and static callers", () => {
  const calls = directCalls(
    ` .area _CODE_255
_local:
;src/menu.c:11: guess();
 call _guess
 jp nz, _guess
_open::
 ld e, #b_answer
 ld hl, #_answer
 call ___sdcc_bcall_ehl
 call _fixed
 call _local
;ic:3: call _comment
 .area _HOME
_fixed::
 call _guess
`,
    "src/menu.c",
  );
  const symbols = new Map([
    ["_open", 0x24010],
    ["_guess", 0x34002],
    ["_answer", 0x44010],
    ["_local", 0x54041],
    ["_fixed", 0x7f1],
    ["_comment", 0x34003],
  ]);
  const diagnose = () => unsafeCalls(["src/menu.c"], [{ calls }], symbols);
  const [issue, ...others] = diagnose();
  assert.equal(others.length, 0);
  assert.equal(issue.line, 11);
  assert.match(issue.message, /local.*bank 2.*guess.*bank 3/);
  symbols.set("_guess", 0x24012);
  assert.deepEqual(diagnose(), []);
  symbols.delete("_open");
  assert.deepEqual(diagnose(), []);
});
