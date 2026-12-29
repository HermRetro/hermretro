"""Locate invalid Studio events before compiling a game."""

from .studio_fixture import IMPORT, SCENE, StudioFixture


class StudioScripts(StudioFixture):
    def test_legacy_commands_report_the_original_node_and_reject_unbound_labels(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ACTOR_SET_POSITION_TO_VALUE", args={"actorId": "player", "vectorX": "0"}),
                dict(command="EVENT_ACTOR_INVOKE", args={"actorId": "player"}),
                dict(command="EVENT_IF_EXPRESSION", args={"expression": "bad();"}),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
r=p.report()
assert "EVENT_ACTOR_SET_POSITION_TO_VALUE" in r["commands"] and "EVENT_ACTOR_SET_POSITION" not in r["commands"]
errors=r["unsupported"]
assert len(errors)==3 and all(e["at"].endswith(f".script[{i}]") for i,e in enumerate(errors)),errors
assert "vectorY" in errors[0]["reason"] and "scene actor" in errors[1]["reason"],errors
p.game()""",
            fails="GB Studio import blocked",
        )
        self.change(SCENE, script=[dict(command="EVENT_GOTO_LABEL", args={"label": "nowhere"})])
        self.convert(IMPORT + 'StudioProject("source").game()', fails="unknown label")

    def test_actor_interaction_cannot_recursively_invoke_itself(self):
        sprite = self.change("assets/sprites/marker.png.gbsres")
        self.change(
            "project/scenes/start/actors/box.gbsres",
            _resourceType="actor",
            id="box",
            x=3,
            y=4,
            spriteSheetId=sprite["id"],
            script=[dict(command="EVENT_ACTOR_INVOKE", args={"actorId": "$self$"})],
        )
        self.convert(IMPORT + 'StudioProject("source").game()', fails="Recursive actor interaction box")

    def test_only_active_player_overrides_need_named_animation_states(self):
        self.change(SCENE, type="PLATFORM")
        self.change(
            "project/engine_field_values.gbsres",
            engineFieldValues=[
                dict(id="ADVENTURE_RUN_ANIM", value="Away"),
                dict(id="PLATFORM_FLOAT_ANIM", value="Closed"),
                dict(id="PLATFORM_FALL_ANIM", value="Plummet"),
                dict(id="PLATFORM_DASH_ANIM", value="Burst"),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
errors=p.report()["unsupported"]
assert len(errors)==1 and errors[0]["at"].endswith("engineFieldValues[2]"), errors
assert "Plummet" in str(errors), errors
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_studio_speeds_cost_storage_only_when_written_and_follow_the_right_actor(self):
        self.change("project/settings.gbsres", startMoveSpeed=0.78125)
        self.change(
            SCENE,
            script=[dict(command="EVENT_ACTOR_MOVE_RELATIVE", args=dict(actorId="player", x=1, y=0))],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
assert g.tasks.rates=={"player":25},g.tasks.rates
assert g.motion.tuning.expressions["STUDIO_GRID_SPEED"]==25
assert not any(k.startswith("gs_move_rate_") for k in g.motion.tuning.values)
g.build()"""
        )
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ACTOR_MOVE_RELATIVE", args=dict(actorId="player", x=1, y=0)),
                dict(command="EVENT_ACTOR_SET_MOVEMENT_SPEED", args=dict(actorId="player", speed=1.5)),
                dict(command="EVENT_ACTOR_SET_MOVEMENT_SPEED", args=dict(actorId="player", speed=0.25)),
            ],
        )
        self.convert(
            IMPORT
            + """g=StudioProject("source").game()
rate=g.tasks.rates["player"]
assert g.motion.tuning.expressions["STUDIO_GRID_SPEED"]==rate
assert {k:v for k,v in g.motion.tuning.values.items() if k.startswith("gs_move_rate_")}=={rate:("uint8_t",25)}
g.build()"""
        )

    def test_unrepresentable_actor_speed_is_located_in_the_event(self):
        self.change(
            SCENE, script=[dict(command="EVENT_ACTOR_SET_MOVEMENT_SPEED", args=dict(actorId="player", speed=8))]
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
[item]=p.report()["unsupported"]
assert item["at"].endswith(".script[0]") and "32nds" in item["reason"],item
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_project_options_are_validated_at_their_source_row(self):
        fields = [
            ("INPUT_ADVENTURE_INTERACT", "INPUT_UP"),
            ("FEAT_PLATFORM_RUN", "false"),
            ("PLATFORM_FALL_ANIM", 3),
            ("SHOOTER_WALL_COLLISION_GROUP", "COLLISION_GROUP_9"),
            ("plat_grounded", 0),
            ("unknown_setting", 1),
            ("INPUT_ADVENTURE_INTERACT", "INPUT_B"),
        ]
        self.change(
            "project/engine_field_values.gbsres",
            engineFieldValues=[dict(id=k, value=v) for k, v in fields],
        )
        self.convert(
            IMPORT
            + f"keys={[key for key, _ in fields]!r}\n"
            + """
blocked=StudioProject("source").report()["unsupported"]
assert len(blocked)==len(keys),blocked
for i,(key,issue) in enumerate(zip(keys,blocked,strict=True)):
    assert issue["at"].endswith(f"engine_field_values.gbsres.engineFieldValues[{i}]"),issue
    assert key in issue["reason"],issue
assert "Duplicate" in blocked[-1]["reason"]
from hermretro import Game
Game().build()"""
        )

    def test_absolute_and_signed_relative_dialogue_cursors_use_studio_byte_offsets(self):
        raw = r"\003\004\003AB\004\376\002CD\012EF"
        self.change(SCENE, script=[dict(command="EVENT_TEXT", args=dict(text=raw, minHeight=6))])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
g=p.game()
assert next(iter(g.ui.messages.values())).text=="!P:3,2!AB!R:-2,1!CD\\nEF"
g.build()"""
        )
        for code in (r"\003\000\001", r"\004\400\001", r"\003\025\001", r"\003\001"):
            self.change(SCENE, script=[dict(command="EVENT_TEXT", args=dict(text=code))])
            self.convert(IMPORT + 'StudioProject("source").game()', fails=".script[0]")

    def test_retained_dialogue_uses_the_previous_window_only_when_requested(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_TEXT", args=dict(text="BEFORE")),
                dict(command="EVENT_TEXT", args=dict(text="AFTER", clearPrevious=False, textX=2)),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
p.game().build()"""
        )
        pages = [path.read_text() for path in self.index.parent.glob("game_page_*.c")]
        self.assertEqual(sum("hr_restore_panel();" in page for page in pages), 1)
        retained = next(page for page in pages if "hr_restore_panel();" in page)
        self.assertNotIn("hr_border(", retained)
        self.assertLess(retained.index("hr_reveal();"), retained.index("hr_restore_panel();"))
        self.convert('g=Game(); g.ui.box(retain=1)', fails="retain=True")

    def test_inline_waits_buttons_and_tempo_are_lowered_only_in_dialogue(self):
        text = r"!S2!A%t$01$B\006\060\012C!W:8f!D"
        self.change(SCENE, script=[dict(command="EVENT_TEXT", args=dict(text=text))])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
p.game().build()"""
        )
        page = next(self.index.parent.glob("game_page_*.c")).read_text()
        for term in ["HR_TEXT_RATE, 2", "HR_TEXT_TEMPO, gs_", "HR_TEXT_INPUT, J_A|J_B", "HR_TEXT_DELAY, 8"]:
            self.assertIn(term, page)
        for command, code in [("EVENT_TEXT_DRAW", text), ("EVENT_TEXT", r"\006\000"), ("EVENT_TEXT", "!S9!bad")]:
            self.change(SCENE, script=[dict(command=command, args=dict(text=code))])
            self.convert(IMPORT + 'StudioProject("source").game()', fails=".script[0]")

    def test_field_preflight_identifies_unknown_and_build_only_keys_in_the_script(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ENGINE_FIELD_SET", args=dict(engineFieldKey=key, value=8))
                for key in ("plat_walk_vel", "FEAT_PLATFORM_DASH", "foo")
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
assert "FEAT_PLATFORM_DASH" in bad and "foo" in bad and "plat_walk_vel" not in bad,bad
Game().build()"""
        )

    def test_studio_controller_features_use_room_specific_buttons_and_masks(self):
        self.change(SCENE, type="PLATFORM")
        fields = {
            "plat_camera_block": "PLATFORM_CAMERA_LOCK_SCREEN_BOTH",
            "FEAT_PLATFORM_DASH": 1,
            "plat_dash_mask": 239,
            "INPUT_PLATFORM_RUN": "INPUT_A",
            "FEAT_PLATFORM_FLOAT": 1,
        }
        self.change(
            "project/engine_field_values.gbsres", engineFieldValues=[dict(id=k, value=v) for k, v in fields.items()]
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
p.game().build()"""
        )
        tuning = (self.game / "src/baked/game_tuning.c").read_text()
        self.assertIn("gs_plat_camera_block=3", tuning)
        self.assertIn("gs_plat_dash_mask=239", tuning)
        header = (self.game / "src/baked/game_motion.h").read_text()
        self.assertIn("HR_HAS_DASH_TAP 1", header)
        self.assertIn("CONTROL_PLATFORMER ? (J_A)", header)

    def test_controller_callbacks_check_the_scene_kind_and_event_name(self):
        self.change(
            SCENE,
            type="ADVENTURE",
            script=[
                dict(command="EVENT_SET_ADVENTURE_CALLBACK_SCRIPT", args=dict(event="jumpStart")),
                dict(command="EVENT_PLATFORMER_STATE_SET", args=dict(state="dash")),
                dict(command="EVENT_ADVENTURE_STATE_SET", args=dict(state="warp")),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=str(p.report()["unsupported"])
for part in ["Unknown ADVENTURE callback","needs a PLATFORM scene","ADVENTURE states"]:
    assert part in bad,bad
Game().build()"""
        )

    def test_projectile_preflight_flags_empty_slots_invalid_masks_and_missing_groups(self):
        marker = self.change("assets/sprites/marker.png.gbsres")
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_LAUNCH_PROJECTILE_SLOT", args=dict(actorId="player", slot=2)),
                dict(
                    command="EVENT_LAUNCH_PROJECTILE",
                    args=dict(actorId="player", spriteSheetId=marker["id"], collisionMask=["4"]),
                ),
            ],
        )
        self.change(
            "project/scenes/start/actors/mob.gbsres",
            _resourceType="actor",
            name="Shell",
            id="shell",
            x=4,
            y=8,
            spriteSheetId=marker["id"],
            hit1Script=[dict(command="EVENT_SET_TRUE", args=dict(variable="0"))],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
report=p.report()
assert not report["ready"],report
for hint in ["Load projectile slot 2","Unknown collision group","Set an actor collision group"]:
    assert hint in str(report["unsupported"]),report
Game().build()"""
        )

    def test_an_invalid_studio_collision_box_reports_the_bad_extent(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ACTOR_SET_COLLISION_BOX", args=dict(actorId="player", x=0, y=0, width=0, height=8))
            ],
        )
        self.convert(IMPORT + 'StudioProject("source").game().build()', fails="collision size")

    def test_unknown_animation_states_speeds_and_frame_references_are_located(self):
        self.change(
            SCENE,
            script=[
                dict(command="EVENT_ACTOR_SET_STATE", args=dict(actorId="player", spriteStateId="Absent")),
                dict(command="EVENT_ACTOR_SET_ANIMATION_SPEED", args=dict(actorId="player", speed=256)),
                dict(command="EVENT_ACTOR_SET_SPRITE", args=dict(actorId="player", spriteSheetId="missing")),
                dict(command="EVENT_ACTOR_SET_FRAME", args=dict(actorId="player", frame={"type": "bad"})),
                dict(command="EVENT_ACTOR_SET_FRAME_TO_VALUE", args=dict(actorId="player", variable="missing")),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=sorted(p.report()["unsupported"],key=lambda row:row["at"])
assert [row["at"].split(".script")[-1] for row in bad]==["[0]","[1]","[2]","[3]","[4]"],bad
assert "Unsupported expression type" in bad[3]["reason"] and "Unknown variable" in bad[4]["reason"],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_invalid_motion_and_effects_identify_each_source_node_before_build(self):
        events = [
            ("ACTOR_MOVE_TO", {"actorId": "player", "moveType": "wavy"}),
            ("ACTOR_MOVE_RELATIVE", {"actorId": "player", "lockDirection": ["z"]}),
            ("CAMERA_SET_LOCK", {"axis": ["w"]}),
            ("CAMERA_PROPERTY_SET", {"property": "camera_offset_z"}),
            ("OVERLAY_MOVE_TO", {"speed": 9}),
            ("OVERLAY_SHOW", {"color": "blue"}),
            ("OVERLAY_SET_SCANLINE_CUTOFF", {"units": "meters"}),
            ("FADE_OUT", {"speed": -1}),
            ("ACTOR_EMOTE", {"actorId": "player", "emoteId": "absent"}),
            ("ACTOR_EFFECTS", {"actorId": "player", "effect": "flicker", "timeUnits": "minutes"}),
            ("ACTOR_EFFECTS", {"actorId": "player", "effect": "splitOut", "speed": 0}),
        ]
        self.change(SCENE, script=[dict(command="EVENT_" + key, args=args) for key, args in events])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert [row["at"].split(".script")[-1] for row in bad]==[f"[{i}]" for i in range(11)],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_dialogue_reports_invalid_assets_layout_and_control_codes_by_event(self):
        events = [
            ("MENU", dict(variable="0", layout="circle")),
            ("MENU", dict(variable="0", items=9)),
            ("CHOICE", dict(variable="0", trueText="Same", falseText="Same")),
            ("TEXT", dict(text=["One", "Two"], closeWhen="notModal")),
            ("TEXT", dict(position="left")),
            ("TEXT", dict(text="!BAD!")),
            ("TEXT", dict(closeWhen="text", closeDelayFrames=-2, closeDelayUnits="frames")),
            ("TEXT", dict(avatarId="missing")),
            ("SET_DIALOGUE_FRAME", dict(tilesetId="missing")),
            ("TEXT", dict(clearPrevious="false")),
        ]
        self.change(SCENE, script=[dict(command="EVENT_" + key, args=args) for key, args in events])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert [row["at"].split(".script")[-1] for row in bad]==[f"[{i}]" for i in range(10)],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_invalid_numeric_expressions_and_tables_stay_out_of_generated_code(self):
        cases = ["1; harm()", "not_a_field", "min(2)", "8++4", "1+(", "abs(2,3)", "3**4", "(1)" * 200, "$0$)"]
        events = [
            dict(command="EVENT_VARIABLE_MATH_EVALUATE", args=dict(variable="0", expression=source)) for source in cases
        ]
        events.append(
            dict(
                command="EVENT_DATA_TABLE",
                args=dict(
                    indexVariable="0",
                    data=dict(variables=["1"], rows=[dict(values=[dict(type="variable", value="1")])]),
                ),
            )
        )
        self.change(SCENE, script=events)
        self.convert(
            IMPORT
            + """p=StudioProject("source")
bad=p.report()["unsupported"]
assert [row["at"].split(".script")[-1] for row in bad]==[f"[{i}]" for i in range(10)],bad
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_missing_field_fetch_is_visible_and_invalid_script_values_stop_at_the_event(self):
        def assignment(kind, value):
            return dict(command="EVENT_SET_VALUE", args={"variable": "0", "value": {"type": kind, "value": value}})

        self.change(SCENE, script=[assignment("engineField", "retired_knob")])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
r=p.report()
assert r["ready"] and "retired_knob reads as zero" in str(r["changes"]),r
p.game().build()"""
        )
        self.change(
            SCENE, script=[assignment("expression", "boom();"), assignment("engineField", "SHOOTER_TRIGGER_ACTIVATION")]
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
r=p.report()
errors=r["unsupported"]
assert len(errors)==2 and all(row["at"].endswith(f".script[{i}]") for i,row in enumerate(errors)),r
assert "Compile-time" in errors[1]["reason"],r
p.game()""",
            fails="GB Studio import blocked",
        )

    def test_link_packets_preserve_counts_and_use_explicit_fields(self):
        args = {"sendVariable": "4", "receiveVariable": "7", "size": 2}
        self.change(
            "project/variables.gbsres",
            variables=[dict(id=str(i), name=f"word{i}") for i in range(4, 10)],
        )
        self.change(
            SCENE,
            script=[
                {"command": "EVENT_LINK_HOST", "args": {}},
                {"command": "EVENT_LINK_TRANSFER", "args": args},
                {"command": "EVENT_LINK_CLOSE", "args": {}},
                {"command": "EVENT_INC_VALUE", "args": {"variable": "6"}},
                {"command": "EVENT_INC_VALUE", "args": {"variable": "9"}},
            ],
        )
        self.pack()
        self.convert(
            IMPORT
            + """p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
words = lambda *ids: tuple(p.name("variable", str(i)) for i in ids)
assert g.link.packets == {(words(4, 6), words(7, 9)): 0},g.link.packets
g.build()"""
        )
        for key, value, issue in [
            ("size", 17, "link variables"),
            ("sendVariable", "511", "referenced globals"),
            ("sendVariable", "L0", "numeric global ID"),
        ]:
            self.change(SCENE, script=[{"command": "EVENT_LINK_TRANSFER", "args": {**args, key: value}}])
            self.pack()
            self.convert(
                IMPORT
                + f'issues=StudioProject("assets/source.zip").report()\nassert "{issue}" in str(issues),issues\nGame().build()'
            )

    def test_reused_saves_keep_only_unambiguous_old_marks_and_reject_duplicate_call_ids(self):
        call = dict(id="place", command="EVENT_CALL_CUSTOM_EVENT", args={"customEventId": "camp"})
        save = dict(id="rest", command="EVENT_SAVE_DATA", args={"saveSlot": 1}, children={"true": [], "load": []})
        self.change("project/scripts/camp.gbsres", _resourceType="script", id="camp", script=[save])
        for count in (1, 2):
            self.change(SCENE, script=[dict(call, id=str(i)) for i in range(count)])
            self.convert(
                IMPORT
                + f"""from hermretro.compat.studio.catalog import symbol
from hermretro.saves.fields import tag
from pathlib import Path
g=StudioProject("source").game()
g.build()
key=tag("bookmark:"+symbol("save","rest","save"))
code="".join(p.read_text() for p in Path("src/baked").glob("*.c"))
assert code.count(f"case {{key}}ul:")=={int(count == 1)},key"""
            )
        self.change(SCENE, script=[call, call])
        self.convert(IMPORT + 'StudioProject("source").game()', fails="Give each call and save event a distinct ID")

    def test_recursive_calls_fail_with_a_script_path_and_disabled_branches_are_inert(self):
        call = dict(command="EVENT_CALL_CUSTOM_EVENT", args={"customEventId": "loop"})
        self.change("project/scripts/repeat.gbsres", _resourceType="script", id="loop", script=[call])
        self.change(SCENE, script=[call])
        self.convert(IMPORT + 'StudioProject("source").game()', fails="Recursive custom script")
        self.change(
            SCENE,
            script=[
                dict(
                    command="EVENT_IF_VALUE",
                    args={"variable": "0", "operator": "==", "value": 77, "__disableElse": True},
                    children={"true": [dict(command="EVENT_SET_TRUE", args={"variable": "1"})], "false": [call]},
                )
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
assert any("comparator" in label for label in p.report()["changes"])
p.game().build()"""
        )
