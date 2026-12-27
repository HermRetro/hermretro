import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "the shop protects the wallet, equipped item and every ingredient on failure",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(power=0,first_item=0)
bag=g.inventory.wallet(initial=9)
bag.add("flint",price=4,initial=1,maximum=2).add("wood",initial=2)
bag.add("axe",slot="hand",attack=3,price=18)
bag.recipe("axe",{"wood":2,"flint":2})
bag.menu("shop",action="buy",items=["flint","axe"],button="select")
g.on("pressed & J_A","hr_craft(ITEM_axe)")
g.on("pressed & J_B","hr_equip(ITEM_axe)")
g.on("pressed & J_START","hr_sell(ITEM_axe)")
g.native("power = hr_bonus(0); hr_sort(SORT_QUANTITY); first_item = item_order[0];")
g.route("make",("a:4 -:4",{"axe":0,"wood":2,"flint":1,"item_error":2,"first_item":1}),
 ("select:8 -:8 a:8 -:8",{"gold":5,"flint":2,"dialogue":0}),
 ("select:8 -:8 a:8 -:8",{"gold":5,"flint":2,"item_error":1}),
 ("a:4 -:6 b:4 -:6",{"axe":1,"wood":0,"flint":0,"power":3,"first_item":2}),
 ("start:6 -:6",{"axe":1,"gold":5,"item_error":4}),
 ("b:4 -:6 start:4 -:6",{"axe":0,"gold":14,"power":0,"item_error":0}))
g.check("noCredit","select:8 -:8 down:6 -:6 a:8",axe=0,gold=9,item_error=3)
g.build()`,
    );
  },
);

test(
  "a full backpack leaves a pickup in the world and a tonic cannot overheal",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(hp=0,visible=0,used=0)
g.inventory.add("tonic",maximum=1,heal=3,initial=1,use="++used")
g.player(at=(20,40),health=4)
g.pickup("dew",field="tonic",at=(20,40))
g.on("pressed & J_A","hero.health=2; hr_use(ITEM_tonic)")
g.native("hp=hero.health; visible=actors[1].enabled;",phase="events")
g.route("refill",("-:10",{"visible":1,"tonic":1,"item_error":1}),("a:4 -:8",{"hp":4,"tonic":1,"visible":0,"used":1}))
g.build()`,
    );
  },
);

test(
  "quests wait for reward capacity, award once, and unlock a skill tree",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(stones=0,crest=0)
g.inventory.add("ore",maximum=2,initial=2)
g.progress.levels([10,20,100],on_level="++crest")
g.quest("forage",[{"stones":1},{"stones":2}],reward={"xp":25,"ore":1})
g.achievement("badge",{"forage":2},reward={"gold":4})
first=g.progress.skill("path")
second=g.progress.skill("forge",requires={"path":1})
g.on("pressed & J_A","++stones")
g.on("pressed & J_B","hr_give(ITEM_ore,-1)")
g.on("pressed & J_START",first)
g.on("pressed & J_SELECT",second)
g.route("quest",("a:3 -:4 a:3 -:4",{"forage":1,"ore":2,"xp":0,"gold":0}),
 ("b:3 -:4",{"forage":2,"badge":1,"ore":2,"xp":25,"level":3,"points":2,"gold":4,"crest":2}),
 ("select:4 -:4",{"forge":0,"points":2}),
 ("start:4 -:4 start:4 -:4",{"path":1,"points":1}),
 ("select:4 -:20",{"forge":1,"points":0,"xp":25,"gold":4,"crest":2}))
g.build()`,
    );
  },
);

test(
  "NPC schedules cross midnight and select a response by bounded affinity",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(away=0)
g.player(at=(24,32))
g.town.clock(hour=22,ticks=1000).relationship("trust",maximum=5)
g.npc("iva","Rest up.",at=(24,32),schedule={0:None,6:(24,32)},reactions={"trust >= 5":"A friend!"})
g.on("pressed & J_B","hr_advance(2); hr_adjust_trust(20)")
g.on("pressed & J_SELECT","hr_advance(6)")
g.native("away=actors[1].hidden;",phase="events")
g.route("sleep",("b:4 -:4 a:4 -:8",{"away":1,"day":2,"hour":0,"trust":5,"dialogue":0}),
 ("select:5 -:4 a:4 -:26",{"away":0,"hour":6,"dialogue":2}))
g.build()`,
    );
  },
);

test(
  "travel checks discovery before changing rooms and supports a menu return",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
g.room("ford"); g.room("hill")
g.travel.add("ford").add("hill").menu()
g.on("pressed & J_A","hr_travel(ROOM_hill)")
g.on("pressed & J_B","hr_go(ROOM_hill,-1,-1)")
g.route("visit",("a:4 -:8",{"travel_locked":1,"stage":0,"visited_ford":1,"visited_hill":0}),
 ("b:4 -:24",{"travel_locked":0,"stage":1,"visited_hill":1}),
 ("select:8 -:8 a:8 -:26",{"stage":0,"dialogue":0}),("a:4 -:26",{"stage":1,"overflow":0}))
g.build()`,
    );
  },
);

test(
  "turn battles honor speed, status, action costs, rewards and escape",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(coins=0,victories=0,turn=0,attack=0,pattern=0,moves=0)
b=g.battle.hero(health=5,mana=2,speed=1)
b.ability("Spark",damage=3,cost=2,quick=True,stun=1,poison=2)
b.ability("Bash",damage=2)
start=b.foe("mole",health=7,speed=2,pattern=[2,3],reward={"coins":5},win="++victories")
g.on("pressed & J_B",start)
g.route("duel",("b:4 -:8 a:5 -:8",{"battle_hp":5,"foe_hp":3,"battle_mp":0,"battle_round":2}),
 ("a:5 -:8",{"battle_round":2,"battle_denied":1,"battle_hp":5}),
 ("down:5 -:6 a:5 -:8",{"battle_hp":3,"foe_hp":0,"coins":5,"battling":0,"battle_result":1,"victories":1,"hr_locks":0}))
g.check("loss","b:4 -:8 down:5 a:5 -:8 down:5 a:6",battle_hp=0,battle_result=2,coins=0)
g.check("flee","b:4 -:8 down:5 -:5 down:5 a:6",battle_result=3,battle_hp=5,coins=0)
g.build()`,
    );
  },
);

test("private plugin helpers leave ordinary game field names available", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(worn=0,available=1,current=3,store=9,fields=7,place=2,spawns=4,layout=8,turn=0)
g.player()
g.inventory.add("charm",initial=1,slot="coat")
g.on("pressed & J_B","hr_equip(ITEM_charm)")
g.on("1","worn=hr_equipped(ITEM_charm)")
g.save.enable(slots=1,autoload=True)
g.on("pressed & J_SELECT","turn=current+store+fields+place+spawns+layout+available; hr_store(0)")
g.reboot("kept","b:8 -:8 select:20 -:48",expect={"worn":1,"turn":34})
g.build()`,
  );
});
