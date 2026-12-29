import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "one banked event mutates different field references from buttons, menu actions and a delayed task",
  { skip },
  async (t) => {
    const { root, build } = await compose(
      t,
      `from hermretro import Game
g=Game(red=0,blue=2,price=3,badge=0)
g.event("award",("add","$dest","$n"),("if",("$dest",">=",6),[("toggle","badge")]),params={"dest":"field","n":"i16"})
g.event("tip",("call","award",{"dest":"$jar","n":"price"}),params={"jar":"field"})
g.task("extra",("wait",3),("do",g.call("award",dest="blue",n=-1)),start=False)
g.event("bonus",("call","tip",{"jar":"blue"}),("start","extra"))
g.menu("shop", {"Red":g.call("tip",jar="red"),"Blue":g.call("bonus")})
g.controls(a=g.call("tip",jar="red"),b=g.call("bonus"),start="hr_show(MSG_shop)")
g.test("shared","a:3 -:3").expect(red=3,blue=2,badge=0).then("a:4 -:5",red=6,badge=1).then("b:4 -:14",red=6,blue=4,tasks={"extra":"done"})
g.test("choose","start:5 -:14").expect(dialogue="shop").then("down:3 -:4 a:4 -:20",dialogue=0,red=0,blue=4,badge=0)
g.build()`,
    );
    assert.deepEqual(build.diagnostics ?? [], []);
    const {
      resources: { items },
    } = JSON.parse(await readFile(root + "/src/baked/index.json", "utf8"));
    assert.ok(items["dialogue:shop"].uses.includes("event:bonus"));
    assert.deepEqual(items["task:extra"].uses, ["event:award", "field:blue"]);
  },
);

test(
  "a typed plugin action accepts forward resource references, retains game and plugin fields after reboot",
  { skip },
  async (t) => {
    const meta = {
      id: "local.toll",
      version: "1.2.0",
      api: 1,
      state: { visits: "u8" },
      settings: { rate: { type: "integer", default: 1 } },
      events: { charge: ["balance:field", "price:u8", "guest:actor", "gate:room", "notice:dialogue", "confirm:bool"] },
    };
    const source = `void HR(charge)(int16_t *balance, uint8_t price, uint8_t guest,
                  uint8_t gate, uint8_t notice, uint8_t confirm) BANKED {
    if (!confirm || stage != gate || actors[0].kind != guest) return;
    if (*balance < price) {
        hr_show(notice);
        return;
    }
    *balance -= price;
    HR(visits) += HR(rate);
}
`;
    const { build } = await compose(
      t,
      `from hermretro import Game
g=Game(coins=10)
g.use("local.toll@^1.0.0",rate=3)
g.event("passGate",("call","local.toll:charge",dict(confirm="$take",notice="low",guest="player",gate="quay",price=6,balance="coins")),params={"take":"bool"})
g.controls(a=g.call("passGate",take=True),b=g.call("passGate",take=False),select="hr_store(0)")
g.room("quay")
g.player(at=(32,40))
g.dialogue("low","NOT ENOUGH")
g.save.enable(autoload=True)
g.test("toll","b:4 -:3").expect(coins=10,hrp_local__toll_visits=0).then("a:4 -:3",coins=4,hrp_local__toll_visits=3).then("a:5 -:12",coins=4,dialogue="low")
g.reboot("paid","a:5 -:4 select:20 -:12",expect={"coins":4,"hrp_local__toll_visits":3})
g.build()`,
      {
        "assets/plugins/local.toll/plugin.json": JSON.stringify(meta),
        "assets/plugins/local.toll/src/plugin.c": source,
      },
    );
    assert.deepEqual(build.diagnostics ?? [], []);
  },
);

test("signed event arithmetic wraps at the cartridge's limits and selects a branch once", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(limit=32767,other=0)
g.event("shift",("add","limit",1),("if",("limit","<",0),[("set","other","limit")],[("set","other",2)]),("sub","limit",1))
g.controls(a=g.call("shift"))
g.check("overflow","a:3",limit=32767,other=-32768)
g.build()`,
  );
});
