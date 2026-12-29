"""GBVM source acceptance at conversion time and per-task storage bounds."""

from .fixture import PortableGame


class GBVM(PortableGame):
    def test_save_operands_resolve_against_the_final_layout(self):
        self.convert("g=Game()\ng.build()")
        before = self.index.read_bytes()
        for code, detail in (
            ("VM_SAVE_CLEAR 2", "slot 2 is outside"),
            ("VM_SAVE_PEEK ok, 3, 0, 2, 1", "include gems in g.save.enable"),
            ("VM_SAVE_PEEK ok, 3, 0, 33, 0", "from 0 to 32"),
            ("VM_SAVE_PEEK ok, 3, 0, 2, 8", "from 0 to 7"),
            ("VM_SAVE_PEEK ok, 3, 1, 2, 1", "map 2 to a declared game field"),
            ("VM_SAVE_PEEK ok, -1, 0, 2, 0", "range extends beyond the live stack"),
            ("VM_POLL_LOADED .ARG0", "exceeds depth"),
        ):
            with self.subTest(code=code):
                self.convert(
                    f"""g=Game(ok=0,gold=0,gems=0,xp=0,other=0)
g.gbvm("query",{code!r},variables={{0:"gold",1:"gems",3:"xp",4:"other"}})
g.save.enable(slots=2,fields=["gold"])
g.build()""",
                    fails=detail,
                )
                self.assertEqual(self.index.read_bytes(), before)

    def test_only_multi_field_previews_need_batch_code_and_only_poll_needs_a_latch(self):
        self.convert("""g=Game(ok=0,gold=0,preview=0)
g.gbvm("card","VM_SAVE_PEEK ok, preview, gold, 1, 0")
g.build()""")
        header = (self.game / "src/baked/game_runtime.h").read_text()
        self.assertIn("#define HR_SAVE_SLOTS 3", header)
        self.assertNotIn("HR_SAVE_BATCH", header)
        self.assertNotIn("hr_vm_loaded", header)
        self.convert("""g=Game(flag=0)
g.gbvm("checkload","VM_POLL_LOADED flag")
g.build()""")
        header = (self.game / "src/baked/game_runtime.h").read_text()
        self.assertIn("hr_vm_loaded", header)
        self.assertNotIn("#define HR_SAVE_SLOTS", header)

    def test_invalid_events_leave_the_previous_compilation_intact(self):
        self.convert("g=Game()\ng.build()")
        before = self.index.read_bytes()
        for code, detail in (
            (".include \"macros.i\"", "unsupported instruction"),
            ("VM_FLY 3", "GBVM line 1 (VM_FLY)"),
            ("VM_LOCK 0", "expected 0"),
            ("VM_UNLOCK .ARG0", "expected 0"),
            ("VM_TEST_TERMINATE 256", "from 0 to 255"),
            ("VM_TEST_TERMINATE .UNAVAILABLE", "expected an integer"),
            ("VM_GET_TLOCAL v, 0", "thread local 0 exceeds depth 0"),
            ("VM_RESERVE 1\nVM_GET_TLOCAL v, -2", "thread local -2 exceeds depth 1"),
            ("VM_RATE_LIMIT_CONST 65536, v, 1$\n1$:", "from 0 to 65535"),
            ("VM_SWITCH v, 1, 0", "missing 1 .dw"),
            ("VM_SWITCH v, 1, 0\nVM_STOP", "expected a .dw"),
            ("VM_SWITCH v, 1, 0\nhere: .dw 5, here", "misplaced label here"),
            ("VM_SWITCH v, 1, 0\n.dw 5, gone", "line 2 (.dw): unknown label gone"),
            ("VM_SWITCH v, 1, 0\n.dw 5, end\nVM_RESERVE 1\nend: VM_STOP", "stack depth"),
            ("VM_SWITCH v, 1, 1\n.dw 5, end\nend: VM_STOP", "cannot pop 1"),
            ("VM_SWITCH v, 0, 0\n.dw 1, end", "unsupported instruction"),
            ("VM_SET_CONST xx, 1", "map xx"),
            ("VM_SET_CONST v, value();", "expected an integer"),
            ("VM_SET v, .ARG0", "stack reference"),
            ("VM_SET_CONST v, 1, 2", "expected 2"),
            ("VM_PUSH_CONST 99999", "from -32768"),
            ("VM_INPUT_GET v, .JOY1", "compatible"),
            ("VM_INPUT_GET v, .JOY4", "from 0 to 3"),
            ("VM_INPUT_WAIT 0", "from 1 to 255"),
            ("VM_RAND v, -10, 0", "from 1 to 65535"),
            ("VM_MEMSET v, 0, 33", "from 0 to 32"),
            ("VM_RESERVE 1\nVM_MEMSET .ARG0, 3, 2", "live stack"),
            ("VM_PUSH_REFERENCE v", "one numeric slot"),
            ("VM_RESERVE 2\nVM_PUSH_REFERENCE .ARG1", "numbered global"),
            ("VM_GET_INDIRECT v, v", "indirect access needs"),
            ("VM_PUSH_VALUE_IND .ARG0", "stack reference"),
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
        self.assertNotIn("emu_debug", source)
        self.assertNotIn("HR_TASK_GATES", (self.game / "src/baked/art.h").read_text())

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

    def test_ranges_require_unambiguous_declared_words(self):
        mapping = {0: "a", 1: "b", 2: "c", 3: "c", 5: "d"}
        for code, hint in (
            ("VM_MEMCPY 0, 1, 2", "nonoverlapping"),
            ("VM_MEMSET 2, 1, 2", "aliases"),
            ("VM_MEMCPY 0, 4, 1", "map 4"),
            ("VM_MEMSET 5, -1, 2", "map 6"),
            ("VM_PUSH_REFERENCE c", "one numeric slot"),
        ):
            with self.subTest(code=code):
                self.convert(
                    f"g=Game(a=0,b=0,c=0,d=0)\ng.gbvm('copy',{code!r},variables={mapping})\ng.build()", fails=hint
                )

    def test_indirect_access_tracks_only_the_declared_address_space(self):
        game = self.convert("""g=Game(life=3,index=0,other=12)
g.gbvm("change",\"\"\"
VM_PUSH_REFERENCE LIVES
VM_RPN
    .R_REF_IND .ARG0
    .R_REF_SET index
    .R_STOP
VM_POP 1
\"\"\",variables={12:"life", "LIVES":"life", "012":"other"})
g.build()""")
        self.assertEqual(game["game"]["gbvm"]["change"]["fields"], ["index", "life"])
        self.assertNotIn("&other", (self.game / "src/baked/game_gbvm_change.c").read_text())
