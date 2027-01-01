"""Regression cases from V3 authoring sessions, independent of model accounts."""

from .fixture import PortableGame


class RuntimeShortcuts(PortableGame):
    def test_invalid_grid_and_charge_declarations_are_atomic(self):
        self.convert("""g=Game()
for opts,reason in [
    (dict(walls=[0]), "wall"), (dict(walls=[4]), "wall"),
    (dict(gates={1:" "}), "gates"), (dict(enter={4:"++lit"}), "enter"),
    (dict(walls=[1],gates={1:"lit"}), "wall"),
    (dict(enter={1:"lit=0"},walls=[1]), "wall"),
    (dict(start=True), "start"),
]:
    try: g.grid("cell",2,2,**opts)
    except ValueError as exc: assert reason in str(exc),exc
    else: raise AssertionError(opts)
for button,action in [("r","++lit"),("a"," ")]:
    try: g.once("flare",button,action)
    except ValueError: pass
    else: raise AssertionError(button)
assert not g.bindings and not g.fields
g.retry()
try: g.retry("select")
except ValueError as exc: assert "already" in str(exc)
else: raise AssertionError("duplicate reset")
g.state(lit=0).build()""")

    def test_variable_bars_text_ink_and_ragged_sprites(self):
        self.convert("""g=Game()
c=g.canvas()
c.rect(0,0,3,0,2).rect(0,0,0,4,1,outline=True)
assert not any(b"".join(c.rows))
c.text(0,0,"HI",ink=1)
assert max(b"".join(c.rows))==1
for error in [lambda:c.text(0,0,"HI",color=1,ink=2),lambda:c.rect(0,0,-1,1,1),
              lambda:c.rect(0,0,0,1,5),lambda:c.stamp(0,0,".1 .X")]:
    try: error()
    except ValueError: pass
    else: raise AssertionError("invalid drawing")
g.sprite("star",[".1","131",".1"])
g.draw("star",8,8)
g.build()""")

    def test_extended_route_limit_and_screen_zero(self):
        info = self.convert("""g=Game(tokens=1)
g.route("long", *[("-:4",dict(tokens=1))]*16,screen=0)
g.build()""")
        self.assertEqual(info["checks"]["long"]["screen"], [0])
        self.convert('g=Game(tokens=1)\ng.route("long", *[("-:4",dict(tokens=1))]*17)', fails="16")

    def test_preflight_lists_conflicts_before_committing_any_fields(self):
        self.convert("""g=Game(my_mode=0)
try: g.state(safe=1,mode=0,reset=0)
except ValueError as error:
    assert "my_mode1" in str(error) and "my_reset" in str(error), error
else: raise AssertionError("reserved function names")
assert g.fields=={"my_mode":0}
g.state(safe=1,game_mode=0,game_reset=0)
g.build()""")
