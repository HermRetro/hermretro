import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("prices track finite stock and blocked trades leave currency and items untouched", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(price=0)
g.inventory.wallet(initial=60).add("herbs",maximum=3).add("bread")
g.market.stall("farm","herbs",capacity=4,stock=4,price=8,scarcity=2,spread=1)
g.market.stall("bakery","bread",capacity=1,price=14)
g.market.producer("bake",{"bakery":1},inputs={"farm":2})
g.on("pressed&J_A","price=hr_quote(STALL_farm,2); hr_trade(STALL_farm,2)")
g.on("pressed&J_B","price=hr_quote(STALL_farm,-2); hr_trade(STALL_farm,-2)")
g.on("pressed&J_LEFT","hr_produce(PRODUCE_bake)")
g.on("pressed&J_RIGHT","hr_trade(STALL_bakery,1)")
g.on("pressed&J_UP","gold=32767; hr_trade(STALL_farm,-1)")
g.on("pressed&J_DOWN","gold=0; hr_trade(STALL_farm,1)")
g.route("arb",("a:5 -:6",{"herbs":2,"stock_farm":2,"gold":42,"price":18}),
 ("a:5 -:6",{"herbs":2,"stock_farm":2,"gold":42,"market_error":3}),
 ("b:5 -:6",{"herbs":0,"stock_farm":4,"gold":58,"price":16}),
 ("b:5 -:6",{"stock_farm":4,"gold":58,"market_error":1}),
 ("left:5 -:6 left:5 -:6",{"stock_farm":2,"stock_bakery":1,"market_error":1}),
 ("right:5 -:6",{"gold":44,"bread":1,"stock_bakery":0,"market_error":0}))
g.route("wallet",("a:5 up:6 -:6",{"gold":32767,"herbs":2,"stock_farm":2,"market_error":2}),
 ("down:5 -:6",{"gold":0,"herbs":2,"stock_farm":2,"market_error":2}))
g.build()`,
  );
});

test("production consumes exact inputs and preserves the supply chain across loads", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(running=0)
g.inventory.add("ore",price=20000).add("steel",price=99)
g.market.stall("mine","ore",stock=5,capacity=5)
g.market.stall("forge","steel",stock=0,capacity=3)
g.market.producer("smelt",{"forge":1},inputs={"mine":2},every=10)
g.freeze("market",when="!running")
g.on("pressed & J_A","running=!running")
g.on("pressed & J_B","hr_trade(STALL_mine,2)")
g.save.enable()
g.on("pressed & J_SELECT","hr_store(0)")
g.on("pressed & J_START","hr_restore(0)")
g.route("chain",("b:5",{"stock_mine":5,"stock_forge":0,"market_error":4}),
 ("a:4 -:10 a:4 -:5",{"stock_mine":3,"stock_forge":1,"market_blocked":0}),
 ("select:80",{"save_ok":1,"stock_mine":3}),
 ("a:8 -:34 a:6 -:6",{"market_blocked":3,"stock_mine":1,"stock_forge":2}),
 ("start:80",{"save_ok":1,"running":0,"stock_mine":3,"stock_forge":1,"market_blocked":0}))
g.build()`,
  );
});
