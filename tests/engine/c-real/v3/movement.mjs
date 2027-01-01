import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "the streamed world reloads evicted tiles, remembers changes and restores the parent scene",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g = Game(first=0, far=0, back=0, returned=0)
g.room("coast", ["#"+ "."*254+"#"]*48)
g.room("cave", ["="*20]*18)
g.on("pressed & J_A", "first = hr_at(0,0); hr_put(0,0,0); camera_x = 1888; far = hr_at(2040,0)")
g.on("pressed & J_B", "camera_x = 0; back = hr_at(0,0) + 5")
g.on("pressed & J_UP", "hr_push(ROOM_cave,0,0)")
g.on("pressed & J_DOWN", "hr_pop(); returned = hr_at(0,0)")
g.route("travel", ("a:30", {"first":1,"far":1}), ("b:30", {"back":5}), ("up:30", {"stage":1}),
        ("down:30", {"stage":0, "returned":2,"overflow":0}))
g.build()`,
    );
  },
);

test("a grid of markers builds an observable pickup, locked exit, retry and collision game", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g = Game(px=0)
g.room("hill", ["#@..D...*.#"])
g.player(at="@")
g.pickup("gem", at="*")
g.door("exit", at="D", requires={"gem":1})
g.native("px=hero.x;",phase="events")
g.route("there_and_back", ("right:13", {"won":0,"refused":1,"gem":0}),
    ("right:40", {"gem":1,"px":72}), ("left:24",{"won":1}), ("start:8",{"gem":0,"won":0,"px":8}))
g.check("wall","left:40",px=8,overflow=0)
g.build()`,
  );
});

test("a platformer runs, jumps, lands, dashes and replays without manual physics", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g = Game(px=0,py=0,apex=120)
g.room("roof", ["."*20]*14 + ["..@................."] + ["#"*20])
p=g.player(at="@", controller="platformer",jump_height=28,time_to_apex=14)
p.ability("dash", frames=4, distance=24)
g.native("px=hero.x; py=hero.y; if(py<apex) apex=py;", phase="events")
g.route("jump", ("-:15",{"grounded":1,"py":112}), ("a:34 -:10", {"grounded":1,"py":112,"apex":84}),
    ("b:9 -:10",{"px":40,"overflow":0}))
g.build()`,
  );
});

test("prefabs, moving patrols and contact retry run in a real ROM", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g = Game(px=0,saw_motion=0, animation_ticks=0)
g.room("cliff", ["#@......E.......#"])
p=g.player(at="@")
p.animation("idle","default_player default_player",speed=[3,4],events={0:"++animation_ticks"})
g.enemy("bee", at="E", distance=12)
g.native("px=hero.x; if(actors[1].x>66 && animation_ticks>1) saw_motion=1;", phase="events")
g.route("retry", ("-:20", {"saw_motion":1}), ("right:65", {"lost":1}),
        ("a:20", {"lost":0,"retries":1,"px":8,"overflow":0}))
g.build()`,
  );
});

test("sight and a bounded local search navigate around walls without crossing them", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g = Game(blocked=0,crossed=0,noticed=0)
g.room("rooms", ["############","#..........#","#..#.......#","#@.#.E.....#","#..#.......#","#..........#","############"])
g.player(at="@")
g.enemy("warden",at="E",behavior="seek",distance=96,speed=2)
g.native("blocked = !hr_sees(&actors[1], hero.x, hero.y); hr_noise(hero.x, hero.y, 50); noticed = actors[1].alert;",phase="enter")
g.native("if (hr_at(actors[1].x, actors[1].y)&MAT_SOLID) crossed=1;",phase="events")
g.check("pursuit","-:320",blocked=1,crossed=0,noticed=90,lost=1,overflow=0)
g.build()`,
  );
});

test("an empty room clamps long moves, leaves the pit open and preserves scripted positions", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(edges=0, outside=0, crossed=0, fell=0)
g.player(at=(32,24))
g.native("""
    uint8_t hit = hr_slide(&hero, -63, -45);
    edges = (hit == (HR_LEFT | HR_CEILING) && !hero.x && !hero.y);
    hit = hr_slide(&hero, 215, 152);
    fell = (hit == HR_RIGHT && hero.x == world_width - hero.w && hero.y == 152);
    hero.x = -4; hero.y = -1;
    hit = hr_slide(&hero, 0, 0);
    outside = (!hit && hero.x == -4 && hero.y == -1);
    hr_slide(&hero, 12, 9);
    crossed = (hero.x == 8 && hero.y == 8);
""",phase="enter")
g.check("bounds","-:6",edges=1,fell=1,outside=1,crossed=1)
g.build()`);
});

test("a script can install a new surface after another room used the same cache slot", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g = Game()
g.terrain("w", ["21112111"]*8, "water", name="pool")
g.room("dry",["."*64]*18)
pier = g.room("pier",["."*64]*18)
player = g.player(at=(16,24),speed=4)
pier.spawn(player,at=(16,24))
g.on("pressed & J_B","hr_go(ROOM_pier,16,24)")
g.on("pressed & J_A","hr_put(16,24,TERRAIN_pool)")
g.on("pressed & J_SELECT","hr_go(ROOM_dry,16,24)")
g.test("wet","b:6").expect(room="pier",in_water=0).then("a:6",in_water=1).then(
    "select:6",room="dry",in_water=0).then("b:6",room="pier",in_water=1,overflow=0)
g.build()`);
});

test("retry and restart commit after the old room's last event, consuming the reset button", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(ended=0,awards=0,shots=0)
g.player(at=(40,40))
g.native("ended=0;",phase="enter")
g.on("pressed & J_B","ended=1")
g.on("ended","lost=1; awards=9")
g.on("held & J_A","++shots")
g.test("reset","b:3 -:3").expect(lost=1,awards=9).then(
    "a:8 -:8",lost=0,retries=1,shots=0,awards=9).then(
    "a:3 -:4 b:4 -:4",lost=1,awards=9).then(
    "start:4 -:4",lost=0,awards=0,shots=0,retries=0,overflow=0)
g.build()`);
});
