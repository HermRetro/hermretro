from .fixture import PortableGame


class Cursor(PortableGame):
    def test_bindings_and_fields_stay_visible_to_the_author(self):
        info = self.convert("""g=Game()
g.cursor("row",4,1,wrap=True).cursor("col",1,2,when="!row")
g.build()""")
        row, col = info["game"]["controls"]
        self.assertEqual(row["priority"], ["left", "right"])
        self.assertNotIn("guarded", row)
        self.assertEqual(col["priority"], ["up", "down"])
        self.assertEqual(col["guarded"], col["priority"])
        self.assertIn("g.cursor(", str(info["manual"]["api:game"]["calls"]))

    def test_invalid_geometry_and_unreachable_cells(self):
        self.convert("""g=Game(taken=1)
for args,opts,message in [
    (("pick",1,1),{},"cells"),
    (("pick",0,3),{},"columns"),
    (("pick",2,True),{},"rows"),
    (("pick",2,3),dict(start=6),"start"),
    (("pick",2,3),dict(wrap=1),"wrap"),
    (("pick",2,3),dict(after=" "),"after"),
    (("pick",2,3),dict(at=(-1,12)),"at"),
    (("pick",2,3),dict(step=0),"step"),
    (("pick",2,3),dict(step=(4,)),"pixel pair"),
    (("pick",2,3),dict(sprite="tag",at=(0,128)),"anchors"),
    (("taken",2,3),{},"already declared"),
]:
    try: g.cursor(*args,**opts)
    except ValueError as err: assert message in str(err),err
    else: raise AssertionError((args,opts))
assert not g.bindings and "pick" not in g.fields
g.build()""")
