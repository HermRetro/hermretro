import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test("Modal buttons stay consumed until release while a fresh press reaches gameplay", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(shots=0,casts=0,ends=0)
g.ui.pause({"OK":"++ends"})
g.on("held & J_A","++shots")
g.on("released & J_A","++casts")
g.route("resume",
 ("start:3 -:3 a:16 -:8",{"ends":1,"shots":0,"casts":0}),
 ("a:8 -:8",{"shots":8,"casts":1,"ends":1}))
g.build()`,
  );
});

test("Pause screens switch settings, equip gear, track discovery and confirm save slots", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game(light=1,confirms=0,gear=0)
g.room("port")
g.room("cape")
g.player(at=(32,88),room="port")
g.spawn("player",room="cape",at=(48,76))
g.inventory.add("shell",initial=1,maximum=1,slot="hand",attack=2)
g.inventory.add("oar",initial=1,maximum=1,slot="hand",attack=5)
g.inventory.add("apple",initial=1)
g.native("gear=hr_bonus(0);",phase="render")
g.save.enable(slots=2)
options=g.ui.settings("switches",{"Light":"light","Hints":"hints"},on_change="++confirms")
items=g.inventory.menu("clothes",action="equip",button=None,stay=True)
save=g.save.menu("write",action="store")
load=g.save.menu("read")
atlas=g.travel.map("chart",["P---C","  |  ","  +  "],{"P":"port","C":"cape"},title="Map",button="select")
g.ui.pause({"Settings":options,"Gear":items,"Save":save,"Load":load})
g.on("pressed & J_RIGHT","hr_go(ROOM_cape,-1,-1)")
g.on("pressed & J_LEFT","hr_go(ROOM_port,-1,-1)")
g.check("atlasA","select:14",stage=0,screen=True)
g.check("atlasB","right:4 -:30 select:14",stage=1,screen=True)
g.route("switch",
 ("start:3 -:3 a:4 -:4",dict(hr_rows=2,hr_locks=1,dialogue=1,confirms=0)),
 ("down:4 -:4 a:4 -:5",dict(dialogue=1,choice=1,hints=1,confirms=1,light=1)),
 ("b:4 start:4 down:4 a:4 -:4",dict(dialogue=2,hr_options=2)),
 ("a:4 -:4",dict(gear=2,choice=0,dialogue=2)),
 ("down:4 a:4 -:4",dict(gear=5,choice=1)),
 ("a:4 b:4",dict(gear=0,dialogue=0,hr_locks=0,overflow=0)))
g.route("chart",
 ("select:6 -:4",dict(hr_rows=4,visited_port=1,visited_cape=0)),
 ("b:4 right:3 -:30 select:4 -:4",dict(stage=1,hr_rows=4,visited_port=1,visited_cape=1,overflow=0)))
files="start:4 down:4 -:4 down:4 -:4 "
g.route("slots",
 (files+"a:4 down:4 a:4 -:4",dict(requested_slot=2,save_ok=0,hr_rows=3)),
 ("down:4 a:4 -:4",dict(choice=1,save_ok=0,dialogue=4)),
 ("a:4 -:4 a:4 -:20",dict(save_slot=1,save_ok=1,save_error=0,dialogue=0)),
 ("right:4 -:30",dict(stage=1)),
 (files+"down:4 a:4 down:4 a:4 -:48",dict(stage=0,save_slot=1,save_error=0,overflow=0)))
g.build()`,
  );
  assert.equal(images.length, 2);
  const [port, cape] = images.map((bytes) => PNG.sync.read(bytes));
  function cell(frame, x) {
    const scale = frame.width / 160;
    const result = [];
    for (let y = 120; y < 128; ++y) {
      for (let i = x; i < x + 8; ++i) result.push(frame.data.readUInt32BE((frame.width * y + i) * scale * 4));
    }
    return result;
  }
  // The current-location glyph moves from the first room to the second.
  assert.deepEqual(cell(port, 56), cell(cape, 88));
  assert.notDeepEqual(cell(port, 56), cell(cape, 56));
  assert.notDeepEqual(cell(port, 88), cell(cape, 88));
});
