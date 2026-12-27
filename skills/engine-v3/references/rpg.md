# Items, objectives and turn battles

```python
from hermretro import Game
g = Game()
g.player(at=(16, 56), health=4)
bag = g.inventory.wallet(initial=10)
bag.add("herb", price=4).add("tea", heal=2, maximum=5)
bag.add("mail", slot="armor", defense=1, price=18)
bag.recipe("tea", {"herb": 2})
bag.menu("bag", items=["tea", "mail"])
shop = bag.menu("shop", action="buy", items=["herb", "mail"], button=None)
g.trigger("stall", shop, at=(32,56), button="a")
g.on("pressed & J_B", "hr_craft(ITEM_tea)")
g.progress.levels([10, 30, 75])
g.quest("brew", {"tea": 1}, reward={"xp": 10, "gold": 2})
g.hud("G{gold:3} H{herb:2} L{level:2}")
g.save.enable(slots=2)
g.build()
```

Each stack is a signed 16-bit game field. `g.pickup("leaf",field="herb",at="*")` respects its limit.
In a native action use `hr_give(ITEM_herb,2)`, `hr_buy`, `hr_sell`, `hr_craft`, `hr_use` or `hr_equip`.
They return 1 on success. On failure inspect `item_error` for ITEM_FULL, ITEM_MISSING, ITEM_MONEY,
ITEM_EQUIPPED or ITEM_UNAVAILABLE. Sales return half the price rounded down. A worn item is protected.
`hr_sort(SORT_NAME)`, SORT_PRICE or SORT_QUANTITY sorts `item_order` for custom displays.
Static menus keep the author's order. Use `action="sell"`, "use", "equip" or "craft" for other menus.

Pass a list of conditions for sequential objectives. Each accepts a C condition or a mapping of minimums.
Use `start=` to lock the first stage. The quest field holds -1 when locked, then the number of finished stages.
A full stack delays a bundled reward. `g.achievement("rich",{"gold":50})` sets a permanent flag.
`learn = g.progress.skill("guard",requires={"level":2},cost=1)` returns a C action. Bind it to a menu.
Levels grant one point each by default. The save system includes game fields unless filtered.

```python
g.town.clock(hour=7,ticks=1800).relationship("trust",maximum=5)
g.npc("ivy", "Good morning.", at=(40,56), schedule={6:(40,56),18:None},
      choices={"Wave":"hr_adjust_trust(1)"}, reactions={"trust >= 3":"Welcome back!"})
g.travel.add("ford").add("hill",at=(24,24)).menu(button="start")
```

Define the named rooms and give the player a start in each. Visited destinations unlock automatically.
Advance time with `hr_advance(6)`. A hidden NPC cannot be contacted.

```python
b = g.battle.hero(health=12, mana=4, speed=3)
b.ability("Hit",damage=2).ability("Flash",damage=4,cost=2,quick=True,stun=1)
fight = b.foe("crab",health=8,speed=4,pattern=[1,3],reward={"gold":5})
g.on("pressed & J_B",fight)
```

Battle HP and MP are separate fields. Attacks can use `heal`, `guard`, `poison`, `when` and `effect`.
A denied move consumes no turn. Watch `battle_result` for BATTLE_WIN, BATTLE_LOSS or BATTLE_FLED.
Set `win` and `lose` actions on the foe. `battle_reward_full` flags a bundle that would overflow.
