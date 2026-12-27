from .fixture import PortableGame


class Gameplay(PortableGame):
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
