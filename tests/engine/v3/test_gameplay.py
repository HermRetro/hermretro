from .fixture import PortableGame


class Gameplay(PortableGame):
    def test_optional_actor_surfaces_are_per_placement_and_leave_save_keys_unchanged(self):
        self.convert("""
from hermretro.saves.fields import placement_key
g=Game()
g.room("pier")
g.room("roof")
box=g.prefab("box",at=(24,40))
g.spawn(box,room="pier",surface="solid flag1",persistent=True)
g.spawn(box,room="roof",surface="platform flag2",persistent=True,always_awake=True)
g.actors.prepare()
first,second=[row[0] for row in g.actors.records]
assert (first.surface,second.surface)==(9,6)
assert placement_key(g,first)==placement_key(g,second)==("box",24,40,1)
assert "surface" in g.describe("api:g.actor")["keywords"]
assert "surface" not in g.describe("api:g.crate")["keywords"]
assert "surface" not in g.describe("api:g.player")["keywords"]
g.build()""")
        for expression, reason in [
            ('g.player(surface="solid")', "own collision rules"),
            ('g.crate("c",surface="platform")', "own collision rules"),
            ('g.actor("e",surface="rail")', "unknown surface"),
            ('g.actor("e",surface=True)', "use surface="),
        ]:
            with self.subTest(expression=expression):
                self.convert(f'g=Game();g.room("dock");{expression};g.build()', fails=reason)

    def test_placement_flags_do_not_change_save_identity_or_leak_between_placements(self):
        self.convert(
            """from hermretro.saves.fields import placement_key
g=Game()
g.room("east")
g.room("west")
m=g.prefab("moth",at=(32,64))
g.spawn(m,room="east",persistent=True,pinned=True)
g.spawn(m,room="west",persistent=True,always_awake=True)
g.actors.prepare()
a,b=[rows[0] for rows in g.actors.records]
assert a.flags != b.flags
assert placement_key(g,a)==placement_key(g,b)==("moth",32,64,1)
assert "pinned" in g.describe("api:g.actor")["keywords"]
assert "pinned" not in g.describe("api:g.player")["keywords"]
g.build()"""
        )
        for call, error in [
            ('g.player(pinned=True)', "separate pinned actor"),
            ('g.actor("moth",pinned=1)', "need booleans"),
            ('g.actor("moth",always_awake="true")', "need booleans"),
            ('g.actor("moth",at=(200,0),pinned=True)', "moth.x"),
        ]:
            self.convert(f'g=Game();g.room("east",["."*40]*18);{call};g.build()', fails=error)

    def test_named_slots_resolve_after_player_sort_and_marker_expansion(self):
        game = """g=Game()
guard=g.actor_ref("guard",room="town")
g.room("town",["@...G"])
a=g.actor("guard",at="G")
g.player(at="@")
assert guard==g.actor_ref(a,room="town")
g.on("1",f"{guard}.hidden=1")
g.build()"""
        self.convert(game)
        self.assertTrue(any("#define HR_SLOT_0 1" in header.read_text() for header in self.index.parent.glob("*.h")))
        for old, new, error in [
            ("@...G", "@..GG", "found 2 placements"),
            ('g.actor_ref("guard"', 'g.actor_ref("ghost"', "Unknown actor"),
            ('room="town"', 'room="other"', "Unknown room"),
        ]:
            self.convert(game.replace(old, new).replace("assert guard==", ""), fails=error)

    def test_animation_variants_require_a_player_an_expression_and_a_fallback(self):
        base = """g=Game()
g.sprite("hat","1")
p=g.player(sprite="hat")
p.animation("idle","hat",when="1")
g.build()"""
        for old, new, error in [
            ('when="1"', 'when=""', "nonempty when"),
            ('"idle"', '"unknown"', "player motion"),
            ("g.player(", 'g.actor("rival",', "only for the player"),
            ("", "", "give idle a default"),
        ]:
            self.convert(base.replace(old, new), fails=error)

    def test_undo_and_timed_shield_reject_inconsistent_bindings(self):
        for call, reason in [
            ('g.undo("turn","turn")', "once"),
            ('g.undo("missing")', "missing game field"),
            ('g.undo("turn",button="wrong")', "undo button"),
            ('g.combat.shield(frames=3,parry=4)', "shield parry"),
            ('g.combat.shield(cooldown=-1)', "shield cooldown"),
            ('g.combat.block().shield()', "held block"),
            ('g.combat.shield().block()', "held block"),
        ]:
            self.convert("g=Game(turn=0)\n" + call + "\ng.build()", fails=reason)

    def test_instance_rules_validate_phase_and_ignore_empty_programs(self):
        code = """g=Game()
a=g.actor("moth")
"""
        for call, reason in [
            ('a.on("1", "++other->state", phase="init")', "actor phase"),
            ('a.on("", "other->state=1")', "condition and action"),
            ('a.on("1", None)', "condition and action"),
            ('a.collisions(world="")', "boolean or C condition"),
            ('a.collisions(actors=1)', "boolean or C condition"),
            ('g.door("bad",to="shop",pop_all=True)', "needs to='return'"),
        ]:
            self.convert(code + call, fails=reason)
        self.convert(code + "g.build()")
        baked = self.game / "src/baked"
        self.assertFalse(any("switch (other->kind)" in f.read_text() for f in baked.glob("*.c")))

    def test_gameplay_auto_selects_required_plugins_and_counts_spawn_storage(self):
        game = """g=Game()
g.room('cliff',['@.*.E..E.D'])
g.player(at='@',controller='platformer').ability('dash')
g.enemy('bee',at='E')
g.pickup('seed',at='*')
g.door('gate',requires={'seed':1}, at='D')
g.build()"""
        first = self.convert(game)
        self.assertIn("encounters", first["game"]["plugins"])
        self.assertEqual(first["game"]["groups"], {"actors": 5})
        self.assertEqual(first["game"]["fields"], ["seed"])
        self.assertEqual(first["game"]["rooms"], ["cliff"])
        self.assertEqual(first["outputs"], self.convert()["outputs"])
        self.convert(game.replace("at='E'", "at='K'").replace("E", "."), fails="no spawn")
        self.convert(game.replace("at='D'", "at='D',to='elsewhere'"), fails="missing room")
        self.convert(game.replace("'seed':1", "'seeds':1"), fails="unknown fields")
        self.convert(game.replace("dash", "daash"), fails="Unknown abilities")

    def test_reusable_placements_inherit_later_prefab_changes_except_overrides(self):
        info = self.convert("""g=Game()
bird=g.prefab("bird",speed=2,health=1)
g.spawn(bird,at=(24,40))
g.spawn(bird,at=(72,40),speed=1,health=3,behavior="still")
g.wave("flock",bird,at=(40,40),live=2,every=20)
bird.configure(speed=3,health=4).path([(32,0),(120,32)])
g.build()
from hermretro.actors.prefabs import AI
g.actors.prepare()
assert [(r.speed,r.health,AI[r.ai],r.wave) for r in g.actors.records[0]]==[
 (3,4,"path",0),(1,3,"still",0),(3,4,"path",1),(3,4,"path",1)]
""")
        self.assertEqual(info["profile"]["rooms"]["start"]["reserved"], 2)
        self.assertEqual(info["profile"]["rooms"]["start"]["pieces"], 2)
        self.assertEqual(info["profile"]["systems"]["waves"]["wram"], 4)
        self.assertIn("game_paths.c", info["outputs"])

    def test_bad_wave_settings_abort_before_replacing_outputs(self):
        for body, reason in [
            ('g.wave("pack","gone")', "Define a prefab"),
            ('g.wave("pack",bird,count=2,live=3)', "no more live"),
            ('g.wave("pack",bird,persistent=True)', "nonpersistent"),
            ('g.wave("pack",bird,when="")', "nonempty wave"),
            ('bird.configure(role="player")', "Cannot retune"),
        ]:
            with self.subTest(body=body):
                self.convert(f'g=Game();bird=g.prefab("bird");{body};g.build()', fails=reason)

    def test_save_layout_and_field_selection_fail_before_replacing_generated_code(self):
        data = self.convert("g=Game(bells=3); g.save.enable(slots=2).blob('flags',768); g.build()")
        self.assertEqual(data["profile"]["save"]["recordBytes"], 7 + 8 + 6 + 768)
        first = self.index.read_bytes()
        for code, expected in [
            ("g=Game(bells=3); g.save.enable(slots=8).blob('flags',768)", "allow"),
            ("g=Game(); g.save.enable(fields=['score'])", "unknown field"),
            ("g=Game(bells=3); g.save.enable(version=1).migrate(1)", "earlier version"),
            ("g=Game(bells=3); g.save.enable(fields=['bells','bells'])", "overlap"),
            ("g=Game(bells=3); g.save.enable(autosave='checkpoint')", "checkpoint"),
        ]:
            with self.subTest(code=code):
                self.convert(code + "; g.build()", fails=expected)
                self.assertEqual(self.index.read_bytes(), first)

    def test_message_layout_checks_the_final_locale_and_exposes_only_needed_hooks(self):
        game = "g=Game(); g.hud('Ready'); g.build()"
        data = self.convert(game)
        self.assertEqual(data["game"]["plugins"], ["interface"])
        self.convert(
            game.replace("g.hud", "g.ui.translate({'Ready':'too long to fit in a row'}); g.hud"), fails="columns"
        )
        self.convert("g=Game();g.hud('more {points:7}');g.build()", fails="1–6 columns")

    def test_bad_rpg_data_fails_during_conversion(self):
        for code, message in [
            ("g.inventory.add('leaf').recipe('tea',{'leaf':2})", "Unknown recipe items"),
            ("g.inventory.add('stone',initial=2,maximum=1)", "initial quantity"),
            ("g.inventory.add('leaf',attack=2)", "needs a slot"),
            ("g.inventory.add('tea',heal=5)", "Healing items"),
            ("g.inventory.add('coin').wallet('coin')", "wallet field distinct"),
            ("g.inventory.menu()", "at least one item"),
            ("g.progress.levels([10,10])", "strictly increasing"),
            ("g.achievement('rich',{'money':2})", "Unknown field money"),
            ("g.travel.add('mill')", "Missing travel destination mill"),
            ("g.town.clock(); g.npc('ivy','Tea?',schedule={1:(199,4)})", "would leave"),
            ("g.battle.foe('moth',health=3,pattern=[])", "foe turns"),
        ]:
            with self.subTest(code=code):
                self.convert("g=Game(); " + code + "; g.build()", fails=message)

    def test_sequence_reports_unknown_and_concurrent_targets(self):
        self.convert("g=Game(); g.sequence('s',('say','hi'));g.build()", fails="define dialogue hi")
        self.convert("g=Game(); g.sequence('s',('walk','p',4,6,10));g.build()", fails="unknown actor p")
        self.convert(
            "g=Game(); g.sequence('s',('parallel',('pan',4,6,10),('pan',0,4,20)));g.build()",
            fails="multiple moves for camera",
        )

    def test_reactions_need_valid_senses_and_only_allocate_the_selected_modes(self):
        code = 'g=Game()\ng.actor("moth").react({})\ng.build()'
        for params, reason in [
            ('"chase",health=1', "need a player target"),
            ('"orbit",seen=True', "needs a player"),
            ('"circle",health=1', "Unknown reaction"),
            ('"still"', "needs a reaction condition"),
            ('"patrol",alerted=1', "needs a boolean"),
            ('"wander",health=256', "reaction health"),
            ('"path",when="1"', "Give moth a path"),
        ]:
            with self.subTest(params=params):
                self.convert(code.format(params), fails=reason)
        simple = self.convert('g=Game()\ng.actor("moth")\ng.build()')
        self.assertNotIn("game_reactions.c", simple["outputs"])
        composed = self.convert(code.format('"orbit",when="ticks & 16"'))
        self.assertIn("game_reactions.c", composed["outputs"])
        header = (self.index.parent / "game_runtime.h").read_text()
        self.assertIn("#define HR_AI_ORBIT 1", header)
        self.assertNotIn("#define HR_AI_SEEK", header)

    def test_sound_memory_costs_only_listener_games_and_rewinds_with_each_slot(self):
        code = """g=Game()
g.player()
g.enemy("fox",at=(80,24)).react("{}",alerted=True)
g.rewind(steps=4)
g.build()"""
        plain = self.convert(code.format("still"))["profile"]
        hearing = self.convert(code.format("investigate"))["profile"]
        self.assertEqual(hearing["estimates"]["wram"] - plain["estimates"]["wram"], 10 * 5)
        self.assertEqual(hearing["rewind"]["blocks"]["actors"], 2 * 59)
        self.assertEqual(hearing["systems"]["encounters"]["wram"], 2 * 6)

    def test_door_feedback_rejects_missing_art_or_lock_and_costs_only_selected_events(self):
        game = """g=Game(keys=0)
g.player(at=(16,32))
g.door("hatch",at=(16,48),requires={"keys":1},block=True)
g.on("refused","++keys",edge="rise")
g.on("refused","++keys",edge="fall")
g.rewind(steps=4)
g.build()"""
        profile = self.convert(game)["profile"]
        self.assertEqual(profile["systems"]["event edges"]["wram"], 2)
        self.assertEqual(profile["rewind"]["blocks"]["hr_edges"], 2)
        self.convert(game.replace('block=True', 'open_sprite="lit"'), fails="unknown conditional sprite")
        self.convert(game.replace('requires={"keys":1},', ''), fails="needs requires")
        self.convert(game.replace('edge="rise"', 'edge="rising"'), fails="Invalid edge 'rising'. Use edge='rise'")
        self.convert(game.replace('edge="rise"', 'phase="init",edge="rise"'), fails="per-frame")

    def test_fitting_contact_geometry_requires_an_unambiguous_visible_rectangle(self):
        base = """g=Game()
g.sprite("blank",["........"]*8)
g.player(sprite="blank").fit_hitbox()
g.build()"""
        self.convert(base, fails="blank is transparent")
        self.convert(
            base.replace('sprite="blank"', '').replace('fit_hitbox()', 'fit_hitbox(inset=4)'),
            fails="no shared contact area",
        )
        self.convert(base.replace('fit_hitbox()', 'fit_hitbox().hitboxes((0,0,2,2))'), fails="choose hitboxes")

    def test_only_enemies_take_defeat_actions(self):
        self.convert("g=Game()\ng.player(at=(0,0)).on_defeat('++score')", fails="needs an enemy")
        self.convert("g=Game()\ng.enemy('bee', at=(0,0)).on_defeat('')", fails="add an effect")
