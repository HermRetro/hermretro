import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test(
  "a 117-cell machine and a moving arm use three sprites and change only the destroyed lock",
  { skip },
  async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
g=Game(opened=0,passage=0)
g.use('world',changes=3)
g.player(at=(36,56)).attack("melee",reach=18)
m=g.machine("mill",["#"*13]*9,at=(7,4))
m.weakpoint("core",offset=(-4,24),health=1).drop("broken")
m.part("arm",offset=(-8,40),behavior="vertical",distance=12,speed=1)
m.variant("open",[" "*13]*3+["..."+" "*10]+[" "*13]*5)
g.on("broken && !opened","opened="+m.show("open"))
g.on("pressed & J_B",m.show())
g.on("pressed & J_SELECT",m.show("open"))
g.native("passage=!(hr_at(56,56)&MAT_SOLID)+!(hr_at(64,56)&MAT_SOLID)+!(hr_at(72,56)&MAT_SOLID);",phase="events")
g.route("weak",("-:12",{"peak":3,"passage":0}),("a:4 -:24",{"broken":1,"passage":3,"machine_writes":3,"opened":1,"overflow":0}),("b:4 -:12",{"passage":0,"machine_writes":3}),("select:4 -:12",{"passage":3,"machine_writes":3,"overflow":0}))
g.check("step","a:5 -:6 right:30",screen=True,passage=3,lost=0)
g.build()
`,
    );
    const data = PNG.sync.read(images[0]).data;
    const pixel = (x, y) => data.readUInt32BE((x + y * 160) * 4);
    const empty = pixel(2, 2);
    for (let row = 0; row < 9; row++) {
      for (let x = 0; x < 13; x++) {
        if (row === 3 && x === 2) continue; // hero in the opening
        assert.equal(pixel(56 + 8 * x, 32 + row * 8) === empty, row === 3 && x < 3);
      }
    }
  },
);

test("a change journal without enough free cells refuses the whole gate", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(success=0,a0=0,a1=0,a2=0)
g.use("world",changes=3)
m=g.machine("lift",["###"],at=(7,4))
m.variant("open",["..."])
g.on("pressed & J_A","hr_put(8,8,TERRAIN_u35); success="+m.show("open"))
g.native("a0=hr_get(56,32)!=0; a1=hr_get(64,32)!=0; a2=hr_get(72,32)!=0;",phase="events")
g.check("full","a:6 -:18",a0=1,a1=1,a2=1,overflow=4,machine_refused=1,machine_writes=0,success=0)
g.build()
`,
  );
});
