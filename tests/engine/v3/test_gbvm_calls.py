"""Checked near calls keep one physical stack layout per GBVM source line."""

from .fixture import PortableGame


class NearCalls(PortableGame):
    def test_shared_return_paths_keep_the_instruction_map_and_reuse_task_storage(self):
        script = """VM_PUSH_CONST 9
VM_CALL award
VM_PUSH_CONST 0
VM_CALL award
VM_STOP
award:
VM_IF_CONST .EQ, .ARG1, 0, skip, 0
VM_SET bonus, .ARG1
VM_RET_N ONE
skip: VM_RET_N 1"""
        game = self.convert(f"""g=Game(bonus=0)
g.gbvm("score",{script!r},constants={{"ONE":1}})
g.build()""")
        self.assertEqual(game["game"]["gbvm"]["score"], dict(lines=[1, 2, 3, 4, 5, 7, 8, 9, 10], fields=["bonus"]))
        header = (self.game / "src/baked/game_runtime.h").read_text()
        self.assertIn("int16_t pc,s0,s1;", header)

    def test_invalid_call_graphs_leave_the_last_build_intact(self):
        self.convert("g=Game()\ng.build()")
        before = self.index.read_bytes()
        for script, detail in (
            ("VM_CALL 42", "unknown label"),
            ("VM_CALL end\nend:", "empty subroutine"),
            ("VM_CALL_FAR 1, 2", "unsupported instruction"),
            ("VM_CALL_NATIVE 1, 2", "unsupported instruction"),
            ("VM_RET", "outside a subroutine"),
            ("VM_RET_N 0", "outside a subroutine"),
            ("VM_CALL f\nVM_STOP\nf: VM_CALL f\nVM_RET", "recursive"),
            ("VM_CALL f\nVM_STOP\nf: VM_IDLE", "falls off"),
            ("VM_CALL f\nVM_STOP\nf: VM_JUMP f", "no reachable return"),
            ("VM_CALL f\nVM_STOP\nf: VM_PUSH_CONST 8\nVM_RET", "temporary"),
            ("VM_CALL f\nVM_STOP\nf: VM_RET_N 1", "cannot pop 1"),
            ("VM_CALL f\nVM_STOP\nf: VM_RET_N 256", "from 0 to 255"),
            ("VM_CALL f\nVM_PUSH_CONST 5\nVM_CALL f\nVM_STOP\nf: VM_RET", "stack layout"),
            ("VM_CALL f\nVM_JUMP f\nf: VM_RET", "crosses a subroutine"),
            ("VM_RESERVE 15\nVM_CALL f\nVM_STOP\nf: VM_RET", "stack exceeds"),
            (
                "VM_PUSH_CONST 2\nVM_CALL f\nVM_STOP\nf: VM_IF_CONST .EQ, v, 0, done, 0\nVM_RET_N 1\ndone: VM_RET",
                "argument count",
            ),
        ):
            with self.subTest(script=script):
                self.convert(f"g=Game(v=0)\ng.gbvm('run',{script!r})\ng.build()", fails=detail)
                self.assertEqual(self.index.read_bytes(), before)

    def test_return_words_are_opaque_even_in_outer_frames(self):
        for body in (
            "VM_SET_CONST .ARG0, 77",
            "VM_SET v, .ARG1",
            "VM_GET_TLOCAL v, 0",
            "VM_PUSH_VALUE .ARG0",
            "VM_MEMSET .ARG1, 4, 2",
            "VM_RPN\n.R_REF .ARG1\n.R_STOP",
            "VM_RPN\n.R_INT8 2\n.R_REF_SET .ARG0\n.R_STOP",
            "VM_RPN\n.R_OPERATOR .NEG\n.R_STOP",
            "VM_RPN\n.R_REF_SET v\n.R_STOP",
            "VM_POP 1",
            "VM_RESERVE -2",
            "VM_INVOKE b_wait_frames, _wait_frames, 1, v",
            "VM_IF_CONST .EQ, v, 1, done, 1",
            "VM_RET_N 1",
        ):
            with self.subTest(body=body):
                script = f"VM_CALL outer\nVM_STOP\nouter: VM_CALL inner\nVM_RET\ninner: {body}\ndone: VM_RET"
                self.convert(f"g=Game(v=0)\ng.gbvm('run',{script!r})\ng.build()", fails="return word")
