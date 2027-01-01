from .fixture import PortableGame


class TaskCompilation(PortableGame):
    def test_jumps_resolve_once_per_script_and_never_emit_label_text(self):
        self.convert("""from pathlib import Path
g=Game()
for key in ("one","two"):
    g.task(key,("jump","end of loop"),("do","hero.x=0"),("label","end of loop"))
g.build()
assert all("end of loop" not in p.read_text() for p in Path("src/baked").rglob("*.c"))""")
        for steps, message in [
            ([("jump", "missing")], "unknown label missing"),
            ([("label", "a"), ("if", "1", [("label", "a")], [])], "duplicate label a"),
        ]:
            self.convert(f'g=Game();g.task("cue",*{steps!r});g.build()', fails=message)

    def test_visual_steps_charge_only_selected_state_and_reject_invalid_targets(self):
        setup = 'g=Game(); g.sprite("mark","1"); g.actor("owl",sprite="mark",at=(32,24)); '

        def build(steps):
            result = self.convert(setup + f'g.task("cue",{steps});g.build()')
            return result["profile"]["estimates"]["wram"]

        base = build('("wait",20)')
        self.assertEqual(build('("emote","owl","mark",20)'), base + 6)
        self.assertEqual(build('("flicker","owl",7),("split","owl","in",8,1)'), base + 2)
        self.assertEqual(build('("sprites",False)'), base + 1)
        for step, problem in [
            (("split", "owl", "side", 16, 2), "in or out"),
            (("split", "owl", "out", 16, 0), "split step"),
            (("flicker", "fox", 12), "Unknown actor"),
            (("emote", "owl", "lost", 21), "Unknown emote sprite"),
            (("emote", "owl", "mark", 1, (4,)), "offset"),
            (("sprites", 1), "show sprites"),
        ]:
            self.convert(setup + f'g.task("cue",{step!r});g.build()', fails=problem)

    def test_script_ownership_and_joins_charge_only_participating_builds(self):
        code = 'g=Game(); g.task("one",("wait",3)); '
        unused = self.convert(code + 'g.task("two",("wait",4)); g.build()')
        gates = self.convert(code + 'g.task("two",("lock",),("wait",4)); g.build()')
        joins = self.convert(code + 'g.task("two",("lock",),("join","one"),handle="title"); g.build()')

        def size(result):
            return result["profile"]["estimates"]["wram"]

        self.assertEqual(size(gates), size(unused) + 3)
        self.assertEqual(size(joins), size(gates) + 3 + 2)

    def test_listeners_reserve_only_selected_state_and_conflicting_bindings_fail_early(self):
        self.convert("g=Game()\ng.build()")
        before = self.index.read_bytes()
        for options, reason in [
            ("button='x'", "button names"),
            ("button='a',timer=(2,80)", "choose one"),
            ("timer=(0,5)", "timer slot"),
            ("timer=(4,65536)", "timer interval"),
            ("timer='two'", "timer=("),
            ("button='a',consume=0", "booleans"),
            ("button='a'", "both bind a"),
        ]:
            code = (
                f"g=Game()\ng.listen('first',('wait',1),button='a b')\ng.listen('next',('wait',1),{options})\ng.build()"
            )
            self.convert(code, fails=reason)
            self.assertEqual(self.index.read_bytes(), before)
        for arg, sizes in [
            ("button='a b'", {"hr_button_tasks": 8, "hr_overrides": 1}),
            ("timer=(4,60)", {"hr_alarms": 20}),
        ]:
            game = self.convert(f"g=Game()\ng.listen('cue',('wait',1),{arg})\ng.rewind(steps=2)\ng.build()")
            blocks = game["profile"]["rewind"]["blocks"]
            self.assertEqual(
                {k: v for k, v in blocks.items() if k in {"hr_button_tasks", "hr_overrides", "hr_alarms"}}, sizes
            )

    def test_invalid_task_programs_never_publish(self):
        self.convert("g=Game()\ng.build()")
        before = self.index.read_bytes()
        for declaration, reason in [
            ("g.task('door')", "at least one step"),
            ("g.task('bell',('wait',0))", "duration"),
            ("g.actor('pilot');g.task('go',('move','pilot',4,5,{'order':'wavy'}))", "or diagonal"),
            ("g.actor('pilot');g.task('go',('move','pilot',4,5,{'bounds':'any'}))", "or 'visible'"),
            ("g.actor('pilot');g.task('go',('move','pilot',4,5,{'stop_on_actor':1}))", "stop_on_actor=True"),
            ("g.actor('pilot');g.task('go',('move','pilot',4,5,{'speed':0}))", "positive movement"),
            ("g.actor('pilot');g.task('go',('move','pilot',4,5,{'collide':'typo'}))", "walls"),
            ("g.actor('pilot');g.task('go',('move_by','pilot',0,32768))", "task destination"),
            ("g.task('go',('cancel_move','pilot'))", "unknown actor"),
            ("g.task('lens',('focus',0,0,16))", "sixteenths"),
            ("g.task('lens',('focus',0,0,0.3))", "sixteenths"),
            ("g.task('lens',('focus',-1,0,4))", "destination"),
            ("g.task('lens',('focus',0,0,1))", "need a camera"),
            ("g.camera.follow(runtime='yes')", "runtime=True"),
            ("g.task('bell',('break',))", "enclosing while"),
            ("g.task('bell',('continue',))", "enclosing while"),
            ("g.task('bell',('while','1',[]))", "give while a body"),
            ("g.task('bell',('switch','x',{32768:[]},[]))", "switch case"),
            ("g.task('bell',('switch','x',{},[]))", "case count"),
            ("g.task('bell',('switch','x',[],[]))", "map of integer cases"),
            ("g.task('a',('save','gate',0,[],[]))", "g.save.enable"),
            ("g.save.enable(slots=1); g.task('a',('save','gate',1,[],[]))", "save slot"),
            ("g.save.enable(); g.task('a',('save','gate',0,[],[]),local={'n':1})", "task locals"),
            ("g.save.enable(); g.task('a',('save','key',0,[],[]),('save','key',1,[],[]))", "unique save label"),
            ("g.task('bell',('controller',0))", "True or False"),
            ("g.task('bell',('terminate','missing'))", "task field"),
            ("g.task('bell',('rate','absent',1,[]))", "task field"),
            ("g.state(at=0);g.task('bell',('rate','at',32768,[]))", "rate limit"),
            ("g.task('bell',('wait',1),handle='bad id')", "short C name"),
            ("g.task('bell',('wait',1),locked='no')", "locked=True"),
            ("g.task('bell',('press','none'))", "bad task step"),
            ("g.task('bell',('do',3))", "bad task step"),
            ("g.task('bell',('if','',[],[]))", "bad task step"),
            ("g.task('bell',('until','   '))", "bad task step"),
            ("g.task('bell',('wait',5),start=2)", "booleans"),
            ("g.task('bell',('wait',5),room='missing')", "unknown task room"),
            ("g.task('bell',('join','bell'))", "different declared task"),
            ("g.task('bell',('join','unknown'))", "different declared task"),
            ("g.task('bell',('say','unknown'))", "define dialogue"),
            ("g.task('bell',('walk','unknown',0,0,4))", "unknown actor"),
            ("g.task('bell',('pan',44,44,3))", "need a camera"),
            ("g.task('bell',('wait',1),local={'state':0})", "reserved task"),
            ("g.task('bell',('wait',1),local={'laps':40000})", "task local"),
            ("g.task('x',*[('wait',1)]*254)", "sequence steps"),
            ("for i in range(2): g.task('t',('wait',1))", "Duplicate task"),
            ("for i in range(129): g.task(f't{i}',('wait',1))", "task count"),
            ("g.task('t',('wait',2)); g.check('check','a:1',tasks={'t':'missing'})", "task state"),
        ]:
            with self.subTest(declaration):
                self.convert("g=Game()\n" + declaration + "\ng.build()", fails=reason)
                self.assertEqual(self.index.read_bytes(), before)

    def test_only_task_games_allocate_state_and_only_motion_needs_extra_storage(self):
        info = self.convert("g=Game()\ng.build()")
        self.assertNotIn("tasks", info["game"])
        info = self.convert(
            "g=Game()\ng.task('listen',('join','fire'))\n"
            "g.task('fire',('press','a'),local={'ammo':5})\ng.rewind(steps=4)\ng.build()"
        )
        self.assertEqual(info["game"]["tasks"], ["listen", "fire"])
        costs = info["profile"]["systems"]["tasks"]
        self.assertEqual(costs["wram"], 16)
        blocks = info["profile"]["rewind"]["blocks"]
        self.assertEqual(blocks["hr_tasks"], 8)
        self.assertEqual(blocks["hr_runnable"], 1)
        self.assertEqual(blocks["task_fire"], 2)
        self.assertNotIn("hr_actor_task", blocks)
