import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";

test("a named task save resumes after changing task IDs and compiled steps", { skip }, async (t) => {
  function recipe(revised) {
    return `from hermretro import Game
g=Game(trail=0,done=0)
g.room("shore")
g.player(at=(24,24),restart=False)
g.save.enable(slots=1,autoload=True)
${revised ? 'g.task("lamp",("wait",3))' : ""}
start=g.task("crossing",("do","trail=7"),("save","bridge",0,[("do","trail+=10")],[("do","trail+=30")]),
    ${revised ? '("do","done=2"),("wait",4),' : ""}
    ("do","++done"),start=False)
g.controls(a=start,b="hr_restore(0)")
g.test("walk","a:4 -:55",sync=True).expect(trail=17,done=${revised ? 3 : 1},save_ok=1).then(
    "b:2 -:45",trail=37,done=${revised ? 3 : 1},tasks={"crossing":"done"},overflow=0)
g.reboot("resume","a:5 -:50",expect=dict(trail=37,done=${revised ? 3 : 1}),after="-:45",unchanged=True)
g.build()`;
  }
  const first = await compose(t, recipe(false));
  const next = await compose(t, recipe(true));
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./resume.py", import.meta.url)), first.build.rom.path, next.build.rom.path],
    { timeout: 30000 },
  );
});
