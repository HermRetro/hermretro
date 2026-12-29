"""Reject ambiguous controls and invalid screen layouts before invoking the C compiler."""

from .fixture import PortableGame


class Screens(PortableGame):
    def test_positioned_text_preserves_author_order_and_bounds_field_growth(self):
        self.convert('g=Game(v=1);g.dialogue("tag","!P:1,1!{v:d}!P:5,1!END");g.build()')
        source = (self.index.parent / "game_page_tag.c").read_text()
        self.assertIn("hr_length>4", source)
        self.assertNotIn("hr_reading_order", source)
        self.convert('g=Game();g.dialogue("tag","!P:2,3!AB!R:-3,-1!CD!K:b!EF");g.build()')
        source = (self.index.parent / "game_page_tag.c").read_text()
        self.assertIn("memcpy(hr_panel+62,hr_reading_order+0,2)", source)
        self.assertIn("memcpy(hr_panel+41,hr_reading_order+2,4)", source)
        self.assertIn("hr_text_cue(0, 4,", source)
        for text, error in [
            ("!P:20,1!A", "cursor column"),
            ("!R:0,-1!A", "cursor row"),
            ("!P:1,0!AB!P:2,0!C", "only 1"),
            ("!P:2,0!AB!P:2,0!C", "overlap"),
            ("!P:2,a!AB", "integer tile coordinates"),
            ("{v:d}!R:2,0!AB", "fixed-width"),
        ]:
            self.convert(f'g=Game(v=1);g.dialogue("tag","{text}");g.build()', fails=error)

    def test_inline_fonts_wrap_with_the_active_face_and_reject_unknown_names(self):
        self.convert(
            """g=Game(initial=65,face=1,n=3)
g.ui.font("signs", ["33333333"]*8, first=65)
g.ui.charset("A")
g.dialogue("panel","!F:signs!AAAAAAAAAA AAAAAAAAAA {initial:c}\\n!V:face!A!W:1f!{n:d}")
g.build()"""
        )
        page = (self.index.parent / "game_page_panel.c").read_text()
        self.assertIn("switch ((uint8_t)face)", page)
        self.assertIn("hr_glyph_override=FONT_signs+1", page)
        self.assertIn("HR_TEXT_DELAY", page)
        for text, error in [
            ("!F:missing!A", "Unknown dialogue font"),
            ("!V:oops!A", "game field"),
            ("!V:i!A!V:j!B", "one font field"),
        ]:
            self.convert(f'g=Game(i=0,j=0); g.dialogue("page","{text}"); g.build()', fails=error)

    def test_inline_pacing_is_optional_bounded_and_keeps_dynamic_field_positions(self):
        header = self.index.parent / "game_runtime.h"
        self.convert('g=Game();g.dialogue("bar","Ready!");g.build()')
        self.assertNotIn("HR_TEXT_CUES", header.read_text())
        self.convert('g=Game(n=-308);g.dialogue("bar","!S0!A{n:d}!W:1s!B!K:a+b!C");g.build()')
        self.assertIn("#define HR_TEXT_CUES 1", header.read_text())
        page = (self.index.parent / "game_page_bar.c").read_text()
        self.assertIn("hr_decimal_width(n)-1, HR_TEXT_DELAY, 60", page)
        self.assertIn("HR_TEXT_KEY, J_A|J_B", page)
        for args, reason in [
            ('"!K:no!"', "Unknown text button"),
            ('"!W:1200s!"', "text wait"),
            ('"!K:a!",modal=False', "modal dialogue"),
            ('"!T:typo!"', "game field"),
            ('"!S2!"*33', "text cue index"),
        ]:
            self.convert('g=Game();g.dialogue("bar",' + args + ');g.build()', fails=reason)

    def test_character_slots_allocate_the_selected_alphabet_only(self):
        source = 'g=Game(initial=65); g.hud("{initial:c}"); '
        sparse = self.convert(source + 'g.ui.charset("BACB"); g.build()')
        self.assertIn("game_characters.c", sparse["outputs"])
        wide = self.convert(source + 'g.build()')
        self.assertGreater(wide["profile"]["estimates"]["tiles"], sparse["profile"]["estimates"]["tiles"] + 20)
        self.assertNotIn("game_characters.c", self.convert('g=Game();g.hud("ABC");g.build()')["outputs"])
        self.convert(source + 'g.ui.charset("Ω"); g.build()', fails="character codes")
        self.convert(source + 'g.ui.charset("ÿ"); g.build()', fails="lacks character")

    def test_decimal_fields_measure_on_demand_and_budget_the_largest_stamp(self):
        self.convert('g=Game(xp=0); g.hud("{xp:d} XP {xp:03}"); g.ui.draw("{xp:d}!",4,0,layer="overlay"); g.build()')
        baked = self.index.parent
        header = (baked / "game_runtime.h").read_text()
        self.assertIn("#define HR_DRAW_CELLS 7", header)
        self.assertIn("#define HR_UI_DECIMAL 1", header)
        page = (baked / "game_interface.c").read_text()
        self.assertIn("hr_decimal_width", page)
        self.assertIn("hr_padded_number", page)
        self.convert('g=Game(xp=0); g.hud("{xp:3}"); g.build()')
        self.assertNotIn("HR_UI_DECIMAL", (baked / "game_runtime.h").read_text())
        for bad in ("00", "07d", "000", "10", "d2"):
            self.convert('g=Game(xp=0); g.hud("{xp:' + bad + '}"); g.build()', fails="1–6 columns")

    def test_text_pacing_and_voices_are_optional_and_check_bad_settings(self):
        self.convert('g=Game()\ng.dialogue("hi","HI")\ng.build()')
        header = self.game / "src/baked/game_runtime.h"
        for flag in ["HR_VOICES", "HR_PACING", "HR_SLIDES"]:
            self.assertNotIn(flag, header.read_text())
        self.convert("""g=Game()
g.dialogue("hi","HI")
g.controls(a=g.ui.pacing(3, fast=False),b=g.ui.voice())
g.build()""")
        self.assertIn("HR_PACING", header.read_text())
        self.assertNotIn("HR_SLIDES", header.read_text())
        self.assertNotIn("HR_USE_audio", header.read_text())
        for action, reason in [
            ("g.ui.pacing(65)", "ticks between glyphs"),
            ("g.ui.pacing(fast=1)", "fast=False"),
            ("g.ui.pacing(1,exit=8)", "slide speed"),
            ("g.ui.box(slide=(2,))", "slide=(enter,exit)"),
            ("g.ui.box(studio_timing=1)", "studio_timing=True"),
            ("g.ui.box(slide=(False,2))", "slide speed"),
            ("g.ui.overlay(messages=True); g.ui.pacing(enter=3)", "window position"),
        ]:
            self.convert(f"g=Game()\n{action}\ng.build()", fails=reason)

    def test_intentional_spaces_share_one_tile_across_retained_and_studio_pages(self):
        def tiles(retain, studio):
            info = self.convert(f"""g=Game()
g.dialogue("first","A A",box=g.ui.box(retain={retain}))
g.dialogue("second",["A A","A  A"],box=g.ui.box(studio_timing={studio}))
g.build()
""")
            return info["profile"]["estimates"]["tiles"]

        plain = tiles(False, False)
        for retain, studio in [(True, False), (False, True), (True, True)]:
            with self.subTest(retain=retain, studio=studio):
                self.assertEqual(tiles(retain, studio), plain + 1)

    def test_text_draws_share_overlapping_cells_and_validate_all_locales(self):
        self.convert("""g=Game(score=3)
g.room("hall")
first = g.ui.draw("ABC", 2, 1)
assert first == g.ui.draw("ABC", 2, 1)
other = g.ui.draw("D{score:1}", 3, 1)
stamp = g.ui.draw("E", 2, 1, layer="overlay")
g.controls(a=first,b=other,start=stamp)
g.build()""")
        source = (self.game / "src/baked/game_runtime.h").read_text()
        self.assertIn("#define HR_DRAW_CELLS 4", source)
        self.assertIn("#define HR_DRAW_WORLD 3", source)
        self.assertIn("extern uint8_t hr_ink[5]", source)
        for text, extra, error in [
            ('"AB",19,2,layer="overlay"', "", "needs 2 columns"),
            ('"AB",1,2,layer="field"', "", "background or overlay"),
            ('"A",20,1,layer="overlay"', "", "draw column"),
            ('"A",19,1,layer="overlay"', 'g.ui.locale("second",{"A":"two"})', "second drawn text"),
            ('"A",0,1', "", "Use g.room"),
        ]:
            self.convert(f"g=Game()\n{extra}\ng.ui.draw({text})\ng.build()", fails=error)

    def test_font_sheets_trim_columns_and_prefer_longest_mapping(self):
        self.convert("""from hermretro.interface.text import Typesetter
g=Game()
g.ui.font("round",[".33.....1111...."]*8,first=65,default=True,mapping={"ab":65,"a":[65,66]})
ui=g.ui
ui.face=ui.faces["round"]
font=Typesetter(ui)
assert font.width("ababab")==1
assert font.width("aa")==2
assert font.render("ab")==font.render("A")
assert font.render("a")==font.render("AB")
g.hud("ab")
g.build()""")
        for args, reason in [
            ('["00"]*8', "8x8"),
            ('["33333333"]*8, mapping={"a":[-1]}', "font code"),
            ('["33333333"]*8, table={"a":9}', "tile reference"),
            ('["33333333"]*8, first=256', "first font code"),
        ]:
            self.convert(f'g=Game()\ng.ui.font("broken",{args})\ng.build()', fails=reason)

    def test_overlay_shares_the_raster_interrupt_and_refuses_a_second_owner(self):
        code = 'g=Game(); g.hud("HUD"); g.ui.overlay(x=8,y=4,cutoff=10); '
        plain = self.convert(code + "g.build()")
        self.assertEqual(plain["profile"]["claims"]["lcd.stat"], "overlay")
        combined = self.convert(code + 'g.room("sky"); g.band(8,["."]); g.build()')
        self.assertEqual(combined["profile"]["claims"]["lcd.stat"], "raster")
        self.plugin("local.other", exclusive=["lcd.stat"])
        self.convert(code + 'g.use("local.other"); g.build()', fails="both need lcd.stat")
        for key, value in (("x", 161), ("y", -1), ("cutoff", 145)):
            self.convert(f"g=Game(); g.ui.overlay({key}={value}); g.build()", fails=key)

    def test_box_settings_do_not_steal_sprite_patterns_or_change_default_budgets(self):
        code = 'g=Game(); g.dialogue("talk","OK"); g.build()'
        plain = self.convert(code)
        top = self.convert("""g=Game()
g.ui.portrait("cat",["3"*16]*16)
g.dialogue("talk","OK",portrait="cat",box=g.ui.box(position="top",delay=30))
g.build()""")
        for key in ("sprite_tiles", "sprite_palettes"):
            self.assertEqual(plain["profile"]["estimates"].get(key, 0), top["profile"]["estimates"].get(key, 0))
        self.assertNotIn("lcd.stat", plain["profile"]["claims"])
        self.assertEqual(top["profile"]["claims"]["lcd.stat"], "overlay")

    def test_boxes_reject_invalid_placement_and_unreachable_menu_actions(self):
        for body, reason in [
            ('g.ui.box(width=21)', "window width"),
            ('g.ui.box(inset=(0,18))', "text row"),
            ('g.ui.frame("edge"); g.dialogue("x","Y",box=g.ui.box(inset=(0,0)))', "tile for the frame"),
            ('g.dialogue("x","Y",box=g.ui.box(layout="list"))', "needs choices"),
            ('g.menu("x",{"OK":""},box=g.ui.box(layout="choice"))', "exactly two"),
            ('g.menu("x",{"OK":""},box=g.ui.box(delay=2))', "modal text"),
            ('g.menu("x",{"OK":""},box=g.ui.box(initial="missing"))', "existing field"),
            ('g.menu("x",{"OK":""},box=g.ui.box(close="b"))', "confirm a menu"),
            ('g.dialogue("x","Y",modal=False,box=g.ui.box(delay=8))', "modal text"),
            ('g.ui.portrait("cat",["1"*129])', "128 pixels"),
        ]:
            with self.subTest(body):
                self.convert("g=Game(); " + body + "; g.build()", fails=reason)

    def test_translated_widths_report_the_language_message_position_font_and_field(self):
        code = """g=Game(coins=2)
g.ui.frame("thin")
g.ui.locale("fr",{"Pay":"Payer le prix {coins:6}"})
g.menu("shop",{"Pay":""})
g.build()"""
        self.convert(
            code,
            fails="fr message shop: 'Payer le prix {coins:6}' needs 20 columns. "
            "Shorten it to 17 (fixed font, row 2, column 3, field widths coins=6)",
        )

    def test_bad_frames_languages_and_notices_fail_before_linking(self):
        for body, reason in [
            ('g.ui.frame("thin",["123"])', "24 by 24"),
            ('g.ui.frame("thin",color=4)', "frame ink"),
            ('g.dialogue("ask","Q",frame="absent")', "Unknown dialogue frame"),
            ('g.ui.frame("x"); g.ui.frame("x")', "Duplicate dialogue frame"),
            ('g.ui.locale("base",{})', "reserved locale"),
            ('g.ui.locale("de",{"Hi":1})', "translated text"),
            ('g.dialogue("say","Q",duration=4)', "modal=False"),
            ('g.menu("shop",{"pay":""},frame=True)', "Unknown dialogue frame"),
            ('g.dialogue("say","Q",modal=False,choices={"Ok":""})', "nonmodal message"),
            ('g.dialogue("say",["A","B"],modal=False)', "one page"),
            ('g.dialogue("say","Q",modal=False); g.sequence("cue",("say","say"))', "duration"),
        ]:
            with self.subTest(body):
                self.convert("g=Game(); " + body + "; g.build()", fails=reason)

    def test_default_width_fits_initial_values_and_plain_counters_skip_clock_code(self):
        self.convert('g=Game(debt=-123); g.hud("{debt}"); g.build()')
        baked = self.index.parent
        self.assertIn("hr_number(0,debt,4)", (baked / "game_interface.c").read_text())
        self.assertNotIn("HR_TIMECODE", (baked / "game_runtime.h").read_text())
        self.convert('g=Game(); g.hud("elapsed time {ticks:clock}"); g.build()', fails="21 columns")
        self.convert('g=Game(); g.dialogue("talk","{ticks:bad}"); g.build()', fails="ticks:clock")

    def test_screen_errors_preserve_the_last_generated_game(self):
        before = self.index.read_bytes()
        for body, reason in [
            ('g.pause(); g.ui.pause({"OK":""})', "both use START"),
            ('g.pause(step="a"); g.menu("a",{"one":""},button="A")', "both use A"),
            ('g.menu("setup",{"Yes":""},marks={"No":"1"})', "existing option"),
            ('g.menu("gear",["Same","Same"],result="picked")', "distinct labels"),
            ('g.menu("gear",{"OK":"yes=1"},result="picked")', "distinct labels"),
            ('g.menu("setup",{"Yes":""},marker="ok")', "one character"),
            ('g.ui.settings("setup",{"Yes":"lives"})', "from 0 to 1"),
            ('g.travel.map("map",["P--P"],{"P":"port"})', "exactly once"),
            ('g.travel.map("map",["P"+20*"-"],{"P":"port"})', "20 characters"),
            ('g.room("port"); g.travel.map("map",["P"]+[" "]*17,{"P":"port"},title="Port")', "heading rows"),
            ('g.save.menu()', "g.save.enable"),
            ('g.save.enable(slots=2).menu(labels=["A","A"])', "distinct label"),
            ('g.save.enable(slots=2).menu(); g.save.enable(slots=1)', "final slot count"),
            ('g.save.enable().menu(action="store",confirm=("OK","OK"))', "two distinct"),
            ('g.save.enable().menu(action="erase",confirm=None)', "erase menu needs a confirmation"),
            ('g.inventory.add("tea"); g.inventory.menu(action="equip",items=["tea"])', "equipment slot"),
        ]:
            with self.subTest(body=body):
                self.convert(f"g=Game(lives=2); {body}; g.build()", fails=reason)
                self.assertEqual(self.index.read_bytes(), before)

    def test_a_read_only_slot_menu_allocates_no_confirmation_state(self):
        info = self.convert('g=Game(coins=3); g.save.enable(slots=8).menu(); g.build()')
        self.assertNotIn("game_slot.c", info["outputs"])
        self.assertEqual(info["profile"]["systems"]["interface"]["wram"], 340)

    def test_named_menu_checks_resolve_after_all_pages_are_defined(self):
        info = self.convert("""g=Game()
g.check("show","a:8",dialogue="offer",choice="Sell")
g.test("select","a:8").expect(dialogue=2,choice="Buy")
g.route("open",("a:8",{"dialogue":"offer","choice":"Buy"}))
g.goal("find",["a:4"],{"dialogue":"offer","choice":"Sell"})
g.reboot("ready","b:4",after="a:8",expect={"dialogue":"offer","choice":"Buy"})
g.dialogue("story","Intro")
g.menu("offer",{"Buy":"","Sell":""},button="a")
g.build()""")
        for name, index in [("show", 1), ("select", 0), ("open", 0), ("find", 1), ("ready", 0)]:
            check = info["checks"][name]
            row = check["steps"][0] if "steps" in check else check
            self.assertEqual(row["expect"], {"dialogue": 2, "choice": index, "hr_options": 2})

    def test_bad_menu_expectations_name_the_available_labels(self):
        for fields, reason in [
            ('dialogue="typo"', "Choose from ['shop']"),
            ('choice="Buy"', "together with its dialogue"),
            ('dialogue="shop",choice="Buy"', "original label from ['Sell']"),
            ('dialogue="shop",choice="Sell",hr_options=0', "Expected 1 options"),
        ]:
            with self.subTest(fields=fields):
                self.convert(
                    f'g=Game(); g.menu("shop",{{"Sell":""}}); g.check("shop","-:4",{fields}); g.build()', fails=reason
                )
