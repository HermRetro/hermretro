import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("a generated maze blocks the only route until the player operates its switch", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(seed=42)
r=g.world.maze("vault",via="sXk")
g.player(at="@",controller="grid")
g.pickup("key",at="k")
g.door("exit",at="D",requires={"key":1})
g.puzzle.switch("lever",at="s",reach=0)
walk=r.inputs("@","s")
cross=r.inputs("s","k")
finish=r.inputs("k","D")
g.puzzle.gate("shutter","lever",at="X")
g.world.strict=True
g.test("sealed",walk+" "+cross+" -:4",sync=True).expect(lever=0,shutter=0,key=0,won=0)
g.test("escape",walk+" a:2 -:4",sync=True).expect(lever=1,shutter=1,key=0).then(
    cross+" -:4",key=1,won=0).then(finish+" -:8",key=1,won=1,overflow=0,lost=0)
g.build()`,
  );
});
