import unittest

from backend.features import FEATURES
from backend.hermes import declare


RPCS = {
    "asset",
    "asset_info",
    "asset_restore",
    "assets",
    "benchmark",
    "benchmark_batch_delete",
    "benchmark_compare",
    "benchmark_cover",
    "benchmark_export",
    "benchmark_keep",
    "benchmark_lineup_delete",
    "benchmark_lineup_save",
    "benchmark_play",
    "benchmark_prompt_delete",
    "benchmark_prompt_save",
    "benchmark_rate",
    "benchmark_run",
    "benchmark_run_start",
    "benchmark_run_stop",
    "benchmark_runs",
    "benchmark_setup_save",
    "benchmark_timeline",
    "benchmark_transcript",
    "build",
    "build_preview",
    "build_restore",
    "build_review",
    "builds",
    "capture_image",
    "captures",
    "device_install",
    "device_recording",
    "device_software",
    "doctor",
    "first_run",
    "game_build_status",
    "game_check_updates",
    "game_contributions",
    "game_delete",
    "game_go_back",
    "game_image",
    "game_inspect",
    "game_install",
    "game_jobs",
    "game_share",
    "game_share_setup",
    "game_thumb",
    "game_update",
    "game_updates",
    "games",
    "install",
    "page_art",
    "player",
    "plugin_setting",
    "presentations",
    "engines",
    "recorder",
    "releases",
    "remove_tools",
    "reset",
    "reset_plan",
    "skins_folder",
    "status",
    "studio_profile",
}

TOOLS = [
    "chromatic_session_status",
    "chromatic_project_discover",
    "chromatic_project_select",
    "chromatic_project_create",
    "chromatic_project_create_blank",
    "chromatic_project_inspect",
    "chromatic_project_inventory",
    "chromatic_project_refresh",
    "chromatic_scene_create",
    "chromatic_scene_update",
    "chromatic_actor_create",
    "chromatic_dialogue_update",
    "chromatic_settings_update",
    "chromatic_project_resource",
    "chromatic_graphics_analyze",
    "chromatic_graphics_reduce",
    "chromatic_graphics_grid",
    "chromatic_graphics_to_c",
    "chromatic_web_build",
    "chromatic_web_preview",
    "chromatic_device_capture",
    "chromatic_web_preview_close",
    "chromatic_c_check",
    "chromatic_rom_build",
    "chromatic_rom_inspect",
    "chromatic_toolchain_prepare",
    "chromatic_toolchain_doctor",
    "chromatic_emulator_run",
    "chromatic_emulator_replay",
    "chromatic_emulator_step",
    "chromatic_emulator_observe",
    "chromatic_emulator_input_test",
    "chromatic_emulator_trials",
    "chromatic_emulator_inspect",
    "chromatic_emulator_audio",
    "chromatic_emulator_status",
    "chromatic_emulator_close",
    "chromatic_emulator_review",
    "chromatic_emulator_checkpoint",
    "chromatic_emulator_recording",
    "chromatic_emulator_clip",
    "chromatic_emulator_debug",
    "chromatic_tilemap_atlas_create",
    "chromatic_tilemap_create",
    "chromatic_tilemap_inspect",
    "chromatic_tilemap_edit",
    "chromatic_tilemap_compile",
    "chromatic_scene_inspect",
    "chromatic_scene_delete",
    "chromatic_scene_apply",
    "chromatic_actor_inspect",
    "chromatic_actor_update",
    "chromatic_actor_delete",
    "chromatic_trigger_inspect",
    "chromatic_trigger_create",
    "chromatic_trigger_update",
    "chromatic_trigger_delete",
    "chromatic_asset_import",
    "chromatic_asset_inspect",
    "chromatic_music_compose",
    "chromatic_asset_update",
    "chromatic_asset_delete",
    "chromatic_sprite_inspect",
    "chromatic_sprite_edit",
    "chromatic_sprite_preview",
    "chromatic_sprite_contact_sheet",
    "chromatic_palette_inspect",
    "chromatic_palette_create",
    "chromatic_palette_update",
    "chromatic_palette_assign",
    "chromatic_palette_paint",
    "chromatic_graphics_analyze_scene",
    "chromatic_graphics_preview_scene",
    "chromatic_script_inspect",
    "chromatic_script_edit",
    "chromatic_script_transition",
    "chromatic_event_describe",
    "chromatic_variable_inspect",
    "chromatic_variable_set",
    "chromatic_variable_delete",
    "chromatic_engine_field_inspect",
    "chromatic_engine_field_update",
    "chromatic_collision_inspect",
    "chromatic_collision_edit",
    "chromatic_dialogue_analyze",
    "chromatic_dialogue_preview",
    "chromatic_world_dependencies",
    "chromatic_device",
    "chromatic_setup",
    "chromatic_flash",
    "chromatic_play",
    "chromatic_studio_device_cli",
    "chromatic_component_search",
    "chromatic_component_inspect",
    "chromatic_component_add",
    "chromatic_component_list",
    "chromatic_component_validate",
    "chromatic_component_remove",
    "chromatic_component_save",
    "chromatic_engine_call",
    "chromatic_project_script",
    "chromatic_present_game",
    "chromatic_game_info",
    "chromatic_playtest",
    "chromatic_build_report",
    "chromatic_plan_ask",
    "chromatic_plan_review",
    "chromatic_plan_progress",
    "chromatic_event_examples",
    "chromatic_game_publish",
    "chromatic_game_contribute",
]

HOOKS = [
    (
        "pre_tool_call",
        [
            ("guard_engine", False),
            ("make_pre_tool_call", True),
            ("make_pre_tool_call", True),
            ("approve_device_cli_install", False),
            ("guard_game_record", False),
            ("guard_patch", False),
            ("guard_plan_stage", False),
            ("approve_publish", False),
        ],
    ),
    (
        "post_tool_call",
        [
            ("remember", False),
            ("keep_brief", False),
            ("keep_inspected_images", False),
            ("snapshot_after_build", False),
            ("record_tool_call", False),
        ],
    ),
    ("subagent_start", [("on_subagent_start", False), ("child_started", False)]),
    ("subagent_stop", [("on_subagent_stop", False), ("child_stopped", False)]),
    ("post_compaction", [("rotate", False), ("compacted", False), ("follow_rotation", False)]),
    ("pre_llm_call", [("make_chat_context", True), ("build_context", False)]),
    ("post_llm_call", [("keep_delivered_images", False)]),
]

STUDIO_START = [
    "refresh_studio_profile",
    "start_install_review_cleanup",
    "prune_expired_reviews",
    "schedule_monitor",
    "resume_deletions",
]

SECTIONS = ["hermretro.guide"]

SKILLS = [
    "c-game-development",
    "deployment",
    "engine-v2",
    "engine-v3",
    "from-scratch",
    "game-delivery",
    "game-design",
    "game-development",
    "game-planning",
    "hermretro-game-uploading",
    "pixel-art",
    "rom-debugging",
    "setup",
]


class Declarations(unittest.TestCase):
    def test_tool_summaries_fit_the_hermes_search_catalog(self):
        # Hermes lists the first sentence, clipping it after 80 characters.
        for tool in declare.collect("backend", FEATURES).tools:
            with self.subTest(tool=tool.name):
                description = " ".join(tool.schema["description"].split())
                self.assertRegex(description, r"^.{1,79}[.!?](?: |$)")

    def test_each_rpc_tool_and_hook_name_is_declared_once(self):
        found = declare.collect("backend", FEATURES)
        rpcs = [name for name, _factory in found.rpcs]
        tools = [tool.name for tool in found.tools]
        hooks = found.hook_names()
        self.assertEqual(len(rpcs), len(set(rpcs)), "an RPC declared twice")
        self.assertEqual(len(tools), len(set(tools)), "a tool declared twice")
        self.assertEqual(len(hooks), len(set(hooks)), "a hook declared twice")

    def test_a_chain_calls_every_callback_and_answers_the_first_result(self):
        seen = []

        def first(tool_name=None, **_kwargs):
            seen.append(("first", tool_name))

        def second(tool_name=None):  # a narrow signature gets only what it declares
            seen.append(("second", tool_name))
            return {"action": "approve"}

        def third(**_kwargs):
            seen.append(("third",))
            return {"action": "later"}

        chained = declare.chain([first, second, third])
        self.assertEqual(chained(tool_name="x", args={}), {"action": "approve"})
        self.assertEqual(seen, [("first", "x"), ("second", "x"), ("third",)])
        self.assertEqual(chained.callbacks, (first, second, third))

    def test_the_device_cli_approval_is_chained_after_the_hardware_approvals(self):
        found = declare.collect("backend", FEATURES)
        owners = [function.__module__ for name, function, _ctx in found.hooks if name == "pre_tool_call"]
        self.assertLess(owners.index("backend.hermes.host"), owners.index("backend.setup.hooks"))

    def test_what_hermes_gets_registered_stays_the_same(self):
        found = declare.collect("backend", FEATURES)
        self.assertEqual({name for name, _factory in found.rpcs}, RPCS)
        self.assertEqual([tool.name for tool in found.tools], TOOLS)
        hooks = [
            (
                name,
                [(function.__name__, needs_ctx) for hook, function, needs_ctx in found.hooks if hook == name],
            )
            for name in found.hook_names()
        ]
        self.assertEqual(hooks, HOOKS)
        self.assertEqual([start.__name__ for start in found.studio_start], STUDIO_START)
        self.assertEqual([name for name, _text, _options in found.sections], SECTIONS)
        self.assertEqual([name for name, _path in found.skills], SKILLS)
