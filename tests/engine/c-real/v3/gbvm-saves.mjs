import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";

test("GBVM save previews use tagged words and leave destinations alone on a miss", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(gold=-291,gems=27310,shown=81,second=83,ok=0,present=0,single=19,stack=3,count=0)
words={0:"gold",1:"gems",2:"shown",3:"second"}
inspect=g.gbvm("card","""
VM_SAVE_PEEK present, 0, 0, 0, FILE
VM_SAVE_PEEK ok, 2, 0, 2, FILE
VM_SAVE_PEEK count, single, gems, 1, FILE
VM_PUSH_CONST 3
VM_PUSH_CONST 6
VM_SAVE_PEEK ok, .ARG1, -1, 2, FILE
VM_SET stack, .ARG1
VM_POP 2
""",variables=words,constants={"FILE":1},start=False)
clear=g.gbvm("clear","VM_SAVE_CLEAR 1",start=False)
alias=g.gbvm("alias","VM_SAVE_PEEK 3, 2, 0, 2, 1",variables=words,start=False)
g.save.enable(slots=2,fields=["gems","gold"])
g.controls(a="hr_store(1); gold=7; gems=9",b=inspect,left=clear,right=alias)
g.test("card","b:4 -:20").expect(present=0,ok=0,shown=81,second=83,single=19,stack=3).then(
    "a:5 -:40 b:6 -:40",present=1,ok=1,shown=-291,second=27310,single=27310,stack=-291,gold=7,gems=9).then(
    "right:4 -:20",shown=-291,second=1).then(
    "left:4 -:32 b:6 -:30",ok=0,present=0,shown=-291,second=1,stack=3,count=0)
g.reboot("stored","a:5 -:42",after="b:5 -:45",expect=dict(ok=1,shown=-291,second=27310))
g.reboot("cleared","a:5 -:42 left:5 -:42",after="b:5 -:45",expect=dict(ok=0,present=0,shown=81,second=83))
g.build()`);
});

test("GBVM preview of an older save publishes only complete ranges", { skip }, async (t) => {
  const old = await compose(t, `from hermretro import Game
g=Game(pearls=42)
g.save.enable(slots=1)
g.controls(a="hr_store(0)")
g.check("store","a:5 -:40",save_ok=1)
g.build()`);
  const updated = await compose(t, `from hermretro import Game
g=Game(paid=3,bonus=0,first=11,second=12,single=13,ok=9,loaded=7)
g.save.enable(slots=1,version=2,fields=["bonus","paid"]).migrate(1,rename={"pearls":"paid"})
g.gbvm("legacy","""
VM_SAVE_PEEK ok, single, paid, 1, 0
VM_SAVE_PEEK ok, 2, 0, 2, 0
VM_POLL_LOADED loaded
""",variables={0:"paid",1:"bonus",2:"first",3:"second"})
g.check("empty","-:50",ok=0,loaded=0,first=11,second=12,single=13)
g.build()`);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./gbvm_preview.py", import.meta.url)), old.build.rom.path, updated.build.rom.path],
    { timeout: 30000 },
  );
});

test("GBVM poll consumes successful loads exactly once across tasks", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(gems=14,saw=5,other=7)
g.save.enable(slots=2,fields=["gems"])
one=g.gbvm("one","VM_POLL_LOADED saw",start=False)
two=g.gbvm("two","VM_POLL_LOADED other",start=False)
g.controls(a="hr_store(1); gems=9",b="hr_restore(1)",left=one,right=two)
g.test("poll","b:5 -:30 left:4 -:12").expect(saw=0).then(
    "a:5 -:40 right:4 -:12",gems=9,other=0).then("b:6 -:38 right:4 -:20 left:4 -:20",other=1,saw=0,gems=14).then(
    "b:6 -:40 left:5 -:20 right:4 -:16",other=0,saw=1)
g.build()`);
});
