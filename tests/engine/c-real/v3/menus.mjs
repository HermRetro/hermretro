import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("menu actions can call private helpers with pages in other banks", { skip }, async (t) => {
  const { root, build } = await compose(
    t,
    `from hermretro import Game
g=Game(result=0,count=0,closed=0)
g.menu("marks",{"ONE":"record_choice(1)","TWO":"record_choice(2)","THREE":"record_choice(3)"},
       button="b",on_close="after_choice()")
g.helper(file="logic.c")
for i in range(112):
    g.dialogue(f"extra_{i}",["WAIT FOR THE SIGNAL","READY TO CROSS","GO DOWN THE PATH","CAREFUL","KEEP MOVING"])
for value in range(1,4):
    path="b:6 -:10 "+"down:5 -:9 "*(value-1)+"a:5 -:18"
    g.check(f"select{value}",path,result=value,count=1,closed=1,dialogue=0,hr_locks=0)
g.check("cancel","b:6 -:8 down:5 -:9 b:6 -:8",result=0,count=0,closed=1,dialogue=0)
g.build()`,
    {
      "assets/art/logic.c": `static void record_choice(uint8_t item) { result=item; ++count; }
static void after_choice(void) { ++closed; }`,
    },
  );
  const main = await readFile(root + "/src/baked/art.c", "utf8");
  assert.match(main, /game_helper_0.h"[\s\S]*game_callbacks.h"/);
  const symbols = await readFile(build.rom.path + ".debug/game.sym", "utf8");
  const banks = new Set([...symbols.matchAll(/^([\da-f]+):[\da-f]+ _hr_(?:response|page_\w+)$/gim)].map((m) => m[1]));
  assert.ok(
    banks.size > 1,
    `Fixture must exercise multiple linked code banks, saw ${[...banks]} ${symbols.match(/.*_hr_page_.+/g)?.slice(0, 3)}`,
  );
});

test("result menus publish one-based values and cancellation clears a previous choice", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(seen=0)
g.menu("shelf",["Amber","Mint","Blue"],result="picked",button="b",on_close="seen=picked")
g.test("pick","b:5 -:12 down:4 -:10 a:6 -:8").expect(picked=2,seen=2,dialogue=0).then(
    "b:5 -:10 b:5 -:12",picked=0,seen=0,hr_locks=0,overflow=0)
g.build()`,
  );
});
