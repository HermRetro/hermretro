import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("weighted paths react to changed tiles and actors and honor movement budgets", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(top=0,deep=0,back=0)
g.room("yard",[".....",".~~~.","#####"])
g.actor("rock",at=(16,0))
g.native("actors[0].hidden=1;",phase="enter")
g.tactics.board(costs={"~":4})
g.on("pressed&J_A",g.tactics.path((0,1),(4,1)))
g.on("pressed&J_B",g.tactics.reach((0,1),4))
g.on("pressed&J_LEFT","actors[0].hidden=0")
g.on("pressed&J_RIGHT","hr_put(8,0,TERRAIN_u35)")
g.on("pressed&J_SELECT","hr_plan_path(0,1,5,1,8)")
g.native("top=hr_distance(3,0); deep=hr_distance(2,1); back=hr_path_back(4,1);",phase="events")
g.route("weighted",
 ("a:8 -:8",{"path_status":2,"path_cost":6,"path_next":4,"back":4,"top":4}),
 ("b:8 -:8",{"path_status":4,"top":4,"deep":-1}),
 ("left:6 a:8 -:8",{"path_status":2,"path_cost":13,"path_next":1,"deep":8}),
 ("select:6",{"path_status":6,"path_next":0,"deep":-1}))
g.route("changes",
 ("a:4 -:8",{"path_status":2,"path_cost":6}),
 ("right:5 -:5",{"path_status":5,"path_next":0}),
 ("a:6 -:6",{"path_status":2,"path_cost":12,"path_next":1,"overflow":0,"late":0}))
g.build()`,
  );
});

test("a full 512-cell movement range fits within the frame budget", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(last=0,steps=0)
g.room("wide",["."*32]*16)
g.tactics.board()
g.on("pressed&J_A",g.tactics.reach((0,0),80))
g.on("path_status==PATH_PENDING","++steps",phase="events")
g.on("path_status==PATH_RANGE","last=hr_distance(31,15)",phase="events")
g.check("range","a:5 -:250",last=46,path_visited=512,path_status=4,late=0,overflow=0)
g.build()`,
  );
});

test("the cartridge agrees with a heap search on all 360 costs and retires stale work", { skip }, async (t) => {
  await compose(
    t,
    `from heapq import heappop, heappush
from random import Random
from hermretro import Game

g=Game(tested=0,wrong=0)
rng=Random(512)
w,h=20,18
costs={".":1,"#":0,"~":6,"^":15}
rows=["."+"".join(rng.choices(".#~^",weights=[6,2,3,2],k=w-1)) for _ in range(h)]
g.room("moors",rows)
g.tactics.board(costs=costs)
g.on("pressed & J_A",g.tactics.reach((0,0),65535))
g.on("pressed & J_B","hr_put(32,32,TERRAIN_u35)")

# Independent heap search in the converter. Compare every answer on the cartridge.
distance=[65535]*(w*h)
distance[0]=0
queue=[(0,0,0)]
while queue:
    cost,x,y=heappop(queue)
    if cost!=distance[y*w+x]: continue
    for dx,dy in ((-1,0),(0,1),(1,0),(0,-1)):
        nx,ny=x+dx,y+dy
        if not (0<=nx<w and 0<=ny<h): continue
        step=costs[rows[ny][nx]]
        i=ny*w+nx
        if step and cost+step<distance[i]:
            distance[i]=cost+step
            heappush(queue,(cost+step,nx,ny))

g.functions.append("static const uint16_t expected_costs[]={"+",".join(map(str,distance))+"};")
g.native("""
if(path_status==PATH_RANGE && tested<360) {
    uint16_t x=tested%20,y=tested/20;
    if(hr_distance(x,y)!=expected_costs[tested]) ++wrong;
    ++tested;
}""",phase="events")
g.check("oracle","a:8 -:550",tested=360,wrong=0,late=0,overflow=0)
g.check("edited","a:4 -:4 b:5 -:130",path_status=5,tested=0)
g.build()`,
  );
});
