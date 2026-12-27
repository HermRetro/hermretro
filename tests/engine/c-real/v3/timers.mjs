import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "Timed waves retry at capacity, tweens reach signed endpoints and capped combos survive pause",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(waves=0, high=0, low=0, runs=0)
g.scoring(window=24,maximum=3,limit=28000)
g.timer("bell",4,"++waves",repeat=True,ready="waves==0 || (pressed & J_A)")
arm=g.timer("stage_end",10,"++runs",start=False)
g.tween("bob",-120,120,10,repeat="yoyo",curve="smooth")
g.tween("pan",31767,-31767,30,curve="in")
g.on("bob==120","high=1")
g.on("bob==-120","low=1")
g.on("pressed & J_A","hr_award(100)")
g.on("pressed & J_B",arm)
g.on("pressed & J_UP","hr_award(65535u)")
g.on("pressed & J_DOWN","hr_break_combo()")
g.pause()
g.route("round",
 ("-:60",dict(high=1,low=1,pan=-31767,waves=1,bell=1,score=0)),
 ("a:5 -:5 a:5 -:4 a:4 -:4 a:4 -:5",dict(waves=5,score=900,combo=3)),
 ("b:2 start:2 -:40",dict(combo=3,paused=1,runs=0)),
 ("start:3 -:12",dict(runs=1,paused=0)),
 ("-:40",dict(combo=0)),
 ("a:3 -:4",dict(combo=1,score=1000)),
 ("up:3 -:4",dict(combo=2,score=28000)),
 ("down:3 -:4",dict(combo=0,combo_left=0,score=28000,late=0,overflow=0)))
g.build()`,
    );
  },
);
