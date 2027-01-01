# Reusable events

Define a synchronous rule once. Pass its action to controls, triggers, dialogue choices,
`on_defeat` or a task. Names resolve at conversion. Each event has one banked function.

```python
from hermretro import Game
g=Game(gold=0, keys=0)
g.event("award", ("add","$target","$n"),
        ("if",("$target",">=",5),[("say","full")]),
        params={"target":"field","n":"i16"})
g.dialogue("full","ENOUGH!")
g.controls(a=g.call("award",target="gold",n=3), b=g.call("award",target="keys",n=1))
g.check("reward","a:4 -:3 a:4",gold=6,keys=0,dialogue="full")
g.build()
```

Use `$name` inside the definition. A field passes a writable reference. For an i16
argument, an existing field name reads its current value. Other types are bool, u8, i8,
u16, actor (kind), room, dialogue and task. Calls match named arguments exactly.

* Write values with `("set","gold",0)`, add, sub or `("toggle","open")`. Arithmetic wraps at 16 bits.
* Branch with `("if",("gold",">=",3),[...],[...])`. The last list is optional. Use ==, !=, <, <=, > or >=.
* Use `("call","award",{"target":"keys","n":2})`, `("sound","chime")`, `("say","hello")` or `("go","pier",16,32)`.
* Say opens a message and continues. To wait, use a [task](tasks.md) with `("say","hello")` then
  `("do",g.call("award",target="keys",n=1))`. Start or stop it with `("start","patrol")` or `("stop","patrol")`.

Use up to 8 parameters, 128 actions and 8 calls deep. Cycles fail before writing.
Find callers with `g.review("event:award")`. To share a native action between games
use a [plugin event](plugin-api.md#typed-events).
