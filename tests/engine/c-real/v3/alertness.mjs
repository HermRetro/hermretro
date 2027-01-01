import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("guards require sustained sight, remember the last sighting and sound one alarm", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(alarms=0,quiet=0,spot=0)
g.room("hall",["....#..............."]*18)
g.player(at=(16,32))
g.helper("static void warn(hr_actor_t *watch) { ++alarms; spot=watch->x; }")
g.rewind(steps=8,every=1)
watch=g.enemy("watch",at=(80,32),behavior="still",distance=96)
watch.react("guard",seen=True,after=3,linger=4,enter="warn(other)",leave="++quiet")
g.controls(a="hero.x=48",b="hero.x=16",phase="input")
g.test("glimpse","-:6 a:2 b:1 a:2",sync=True).expect(alarms=0,actors={"watch":{"x":80,"behavior":"still"}}).then(
    "-:1",alarms=1,spot=80,actors={"watch":{"x":79,"behavior":"guard"}}
).then("b:4",alarms=1,quiet=0,actors={"watch":{"x":75,"behavior":"guard"}}).then(
    "-:1",alarms=1,quiet=1,actors={"watch":{"x":75,"behavior":"still"}},late=0,overflow=0)
g.test("refresh","a:4 b:3 a:1 b:4",sync=True).expect(alarms=1,quiet=0,actors={"watch":{"behavior":"guard"}}).then(
    "-:4",quiet=1).then("a:3",alarms=2,quiet=1)
g.test("restore","a:4 select:2",sync=True).expect(alarms=0,actors={"watch":{"behavior":"still"}}).then(
    "-:1",alarms=1).then("b:6",quiet=1).then("select:3",quiet=0,actors={"watch":{"behavior":"guard"}}).then(
    "-:1",quiet=0).then("-:1",quiet=1,alarms=1)
g.build()`,
  );
});

test("a higher priority rule interrupts one prefab instance and restarts its detection", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(spots=0,clears=0,calls=0,order=0)
watch=g.prefab("watch",role="enemy",behavior="patrol")
watch.react("still",when="(held & J_B) && a->start_x==32",after=2,enter="++calls; order=clears")
watch.react("still",when="held & J_A",after=3,linger=5,enter="++spots",leave="++clears")
g.spawn(watch,at=(32,48))
g.spawn(watch,at=(96,48),behavior="vertical")
g.test("priority","a:3",sync=True).expect(spots=2,clears=0).then(
    "b:1",calls=0,clears=0).then("b:1",calls=1,order=1,clears=1).then(
    "a:2",spots=2,clears=1,**{"actors[0].ai":1,"actors[1].ai":0}
).then("a:1",spots=3,clears=1).then("-:6",clears=3,**{"actors[0].ai":1,"actors[1].ai":2},overflow=0)
g.build()`,
  );
});

test("an immediate reaction starts a script once per entry even when movement stays the same", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(bells=0,releases=0)
ring=g.task("ring",("do","++bells"),start=False)
g.enemy("sentry",at=(32,40),behavior="still").react("still",when="held & J_A",enter=ring,leave="++releases")
g.test("bell","a:8",sync=True).expect(bells=1,releases=0,tasks={"ring":"done"}).then(
    "-:4 a:6 -:4",bells=2,releases=2,overflow=0)
g.build()`,
  );
});
