"""GBVM source acceptance at conversion time and per-task storage bounds."""

from .fixture import PortableGame


class GBVM(PortableGame):
    def test_invalid_events_leave_the_previous_compilation_intact(self):
        self.convert("g=Game()\ng.build()")
        before = self.index.read_bytes()
        for code, detail in (
            (".include \"macros.i\"", "unsupported instruction"),
            ("VM_FLY 3", "GBVM line 1 (VM_FLY)"),
            ("VM_SET_CONST xx, 1", "map xx"),
            ("VM_SET_CONST v, value();", "expected an integer"),
            ("VM_SET v, .ARG0", "stack reference"),
            ("VM_SET_CONST v, 1, 2", "expected 2"),
            ("VM_PUSH_CONST 99999", "from -32768"),
            ("VM_INPUT_GET v, .JOY1", "compatible"),
            ("VM_INPUT_GET v, .JOY4", "from 0 to 3"),
            ("VM_INPUT_WAIT 0", "from 1 to 255"),
            ("VM_INVOKE b_get, _get, 0, v", "only b_wait_frames"),
            ("VM_IF_CONST .MISSING, v, 0, label, 0", "unknown comparison"),
            ("VM_JUMP nowhere", "unknown label"),
            ("a: VM_IDLE\na: VM_STOP", "duplicated"),
            ("VM_RPN\n.R_REF v", "missing .R_STOP"),
            ("VM_RPN\n.R_INT8 10\n.R_OPERATOR .ADD\n.R_STOP", "stack underflow"),
            ("VM_RPN\n.R_INT8 1\n.R_INT8 2\n.R_OPERATOR .UNKNOWN\n.R_STOP", "unsupported RPN"),
            ("VM_STOP\nVM_SET_CONST v, 2", "unreachable"),
            ("VM_LOOP v, finish, 1\nfinish:", "cannot pop"),
            ("VM_RESERVE 16", "stack exceeds"),
            ("1$: VM_PUSH_CONST 1\nVM_JUMP 1$", "stack depth at line 1"),
            ("VM_IF_CONST .EQ, v, 0, done, 0\nVM_PUSH_CONST 5\ndone: VM_STOP", "stack depth"),
            ("VM_IDLE\n" * 129, "split the event"),
        ):
            with self.subTest(code=code):
                self.convert(f"g=Game(v=0)\ng.gbvm('foo',{code!r})\ng.build()", fails=detail)
                self.assertEqual(self.index.read_bytes(), before)

    def test_numeric_indices_aliases_and_private_registers(self):
        game = self.convert("""g=Game(result=0)
go=g.gbvm("power",\"\"\"
; Copy a numeric slot and wait
VM_PUSH_VALUE 0
VM_INVOKE b_wait_frames, _wait_frames, 1, .ARG0
VM_SET_CONST ANSWER, PRICE
\"\"\", variables={0:"result","ANSWER":"result"},constants={"PRICE":11},start=False)
g.controls(a=go)
g.build()""")
        self.assertEqual(game["game"]["gbvm"]["power"], dict(lines=[3, 4, 5], fields=["result"]))
        source = (self.game / "src/baked/game_gbvm_power.c").read_text()
        self.assertIn("GBVM line 4", source)
        self.assertNotIn("PRICE", source)

    def test_bindings_are_values_and_never_unchecked_source(self):
        for expr, hint in (
            ('variables={0:"x", "0":"x"}', "distinct"),
            ('variables={"VAR_X":"x()"}', "C name"),
            ('variables={"VAR_X":"y"}', "declare the game field"),
            ('variables=[]', "symbols"),
            ('constants={"VAL":"x()"}', "integers"),
            ('constants={"bad!":1}', "integers"),
        ):
            with self.subTest(expr=expr):
                self.convert(f"g=Game(x=0)\ng.gbvm('a','VM_STOP',{expr})\ng.build()", fails=hint)
