import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("card conditions reject unaffordable and recursive plays without changing piles", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(seed=39,score=0,blocked=0,permit=0)
g.cards.deck(hand=3,energy=2,capacity=4,shuffle=False)
g.cards.add("spark",copies=2,cost=1,play="score+=3")
g.cards.add("wave",cost=2,when="permit",exhaust=True,play="score+=7;blocked=!hr_play_card(0)")
g.on("pressed & J_A","hr_play_card(0)")
g.on("pressed & J_B","hr_play_card(deck_count-1)")
g.on("pressed & J_DOWN","hr_end_turn()")
g.on("pressed & J_UP","permit=1")
g.on("pressed & J_LEFT","hr_gain_card(CARD_wave,1)")
g.on("pressed & J_SELECT","hr_deck_start()")
g.on("pressed & J_START","hr_restart_fields()")
g.route("play",
 ("b:3 -:4",{"deck_energy":2,"deck_error":5,"deck_count":3,"score":0}),
 ("a:4 -:4 b:4 -:4",{"deck_discarded":1,"deck_count":2,"deck_energy":1,"deck_error":4,"score":3}),
 ("a:4 -:4 down:8 -:8",{"deck_turn":2,"deck_count":3,"deck_discarded":0,"deck_energy":2,"score":6,"deck_hand[2]":1}),
 ("up:4 b:4 -:4",{"deck_exhausted":1,"deck_count":2,"deck_energy":0,"score":13,"blocked":1}),
 ("down:8 -:4",{"deck_turn":3,"deck_count":2,"deck_energy":2,"deck_hand[2]":255}),
 ("left:6 -:6 left:6",{"card_wave":2,"deck_error":6}),
 ("select:8 -:5",{"deck_count":3,"deck_stock":1,"deck_exhausted":0,"deck_turn":1}),
 ("start:8 -:5",{"card_wave":1,"deck_turn":1,"deck_count":3,"deck_stock":0,"score":0}))
g.build()`,
  );
});

test("two full 128-card deals conserve the collection and replay the opening hand", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(seed=81,red=0,green=0,bad=0,cards=0)
g.cards.deck(hand=8,capacity=128)
g.cards.add("red",copies=96,cost=0,play="++red")
g.cards.add("green",copies=32,cost=0,play="++green")
g.on("held & J_A && cards<256","if(!deck_count) hr_end_turn(); if(!hr_play_card(0)) ++bad; ++cards")
g.on("pressed & J_START","hr_restart_fields()")
g.native("hr_random(255);hr_random(11);")
g.route("replay",
 ("a:8 -:4",{"red":5,"green":3,"deck_count":0}),
 ("start:20 -:7 a:8 -:4",{"red":5,"green":3,"deck_count":0}))
g.check("twice","a:510",red=192,green=64,bad=0,cards=256,deck_count=0,deck_discarded=128,deck_turn=32,overflow=0)
g.build()`,
  );
});
