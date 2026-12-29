import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { compareScript } from "./studio-script.mjs";

test("a directional wall blocks a grid step only on entry, even across a map region", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.terrain("X",["1......."]*8,"wall_left")
# A 16px player touches the barrier only with the lower half of the body.
g.room("pier",["."*40]*15+["."*16+"X"+"."*23]+["."*40]*4)
g.player(at=(112,112),width=16,height=16,controller="grid",grid=16,speed=4)
g.controls(a="hero.x = 144")
g.test("oneway","right:14 -:10").expect(hero={"x":112}).then("a:4 -:4",hero={"x":144}).then("left:8 -:10",hero={"x":112}).then("right:9 -:4",hero={"x":112})
g.build()`,
  );
});

test("both halves of each shallow ramp use the foot midpoint and survive terrain edits", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(samples=0,wrong=0,changed=0,marked=0)
for mark,kind in zip("abcd", ("rise half_low tagged","rise half_high","fall half_high","fall half_low tagged")):
    g.terrain(mark,["22222222"]*8,kind,name="grade_"+mark)
g.room("ridge",["."*20]*8+["....abcd............"]+["."*20]*9)
g.player(at=(16,16),width=8,height=8)
g.native("""
    for (uint8_t i = 0; i < 32; ++i) {
        hero.x = 28 + i;
        hero.y = 44;
        uint8_t hit = hr_slide(&hero, 0, 36);
        int16_t height = i < 16 ? 7 - (i >> 1) : (i - 16) >> 1;
        if (hero.y != 56 + height || !(hit & HR_FLOOR)) ++wrong;
        if (hr_tagged(i+32,64)) ++marked;
        ++samples;
    }
    hr_put(32,64,TERRAIN_grade_c);
    if (hr_tagged(32,64) || hr_tagged(-1,64) || hr_tagged(160,64) || hr_tagged(56,-1)) ++wrong;
    hero.x = 28;
    hero.y = 44;
    hr_slide(&hero, 0, 36);
    changed = hero.y;
""",phase="enter")
g.check("grades","-:40",samples=32,wrong=0,changed=56,marked=16)
g.build()`,
  );
});

test("Studio script moves stop on each tagged face and cross it freely in reverse", { skip, timeout: 120000 }, async (t) => {
  const positions = [
    [80, 72],
    [64, 72],
    [72, 64],
    [72, 80],
    [72, 72],
    [72, 72],
    [72, 72],
    [72, 72],
  ];
  const fields = Object.fromEntries(positions.flat().map((value, i) => ["pos" + i, value]));
  await compareScript(
    t,
    fields,
    (e, scene) => {
      const plane = Array(360).fill(0);
      for (const [x, y, value] of [
        [11, 9, 4],
        [7, 9, 8],
        [9, 7, 2],
        [9, 11, 1],
      ])
        plane[20 * y + x] = value | 0x80;
      scene.collisions = plane.map((value) => value.toString(16).padStart(2, "0") + "!").join("");
      const act = (name, args) => e("ACTOR_" + name, { actorId: "player", ...args });
      const n = (value) => ({ type: "number", value });
      const point = (x, y) => ({ x: n(x), y: n(y), units: "tiles" });
      const place = (x, y) => act("SET_POSITION", point(x, y));
      const move = (x, y) =>
        act("MOVE_TO", { ...point(x, y), collideWith: ["walls"], moveType: "horizontal", lockDirection: [] });
      const get = (i) => act("GET_POSITION", { vectorX: String(2 * i), vectorY: String(2 * i + 1), units: "pixels" });
      const script = [act("SET_COLLISION_BOX", { x: n(0), y: n(0), width: n(8), height: n(8) })];
      for (const [i, [x, y]] of [
        [12, 9],
        [6, 9],
        [9, 6],
        [9, 12],
      ].entries()) {
        script.push(place(9, 9), move(x, y), get(i), place(x, y), move(9, 9), get(i + 4));
      }
      return script;
    },
    { startMoveSpeed: 4 },
  );
});
