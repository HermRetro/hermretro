"""Present the shared engine contract to a chat that writes its game in C."""

from copy import deepcopy

from ..system import engines
from . import tool_hints

_ADAPTED = frozenset(
    {
        "chromatic_project_inspect",
        "chromatic_graphics_reduce",
        "chromatic_graphics_analyze",
        "chromatic_emulator_inspect",
        "chromatic_project_create",
        "chromatic_rom_build",
        "chromatic_emulator_step",
        "chromatic_emulator_run",
        "chromatic_playtest",
        "chromatic_emulator_replay",
    }
)


def composed_schema(name, advertised, policy):
    if name in ("write_file", "patch"):
        tip = (
            "Write new files directly. Read existing files including play-routes.json fully this turn before replacing. Prefer patch for edits."
            if name == "write_file"
            else "Use game-relative paths for updates and adds, absolute paths for moves or deletes. Anchor each @@ hunk with unique lines such as a route name. A brace alone may repeat."
        )
        return {**advertised, "description": tip + " " + advertised.get("description", "")}
    if name in ("read_file", "search_files"):
        result = deepcopy(advertised)
        fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
        if "path" in fields:
            target = (
                "file or readable subfolder. Omitted path or game root searches src/ only"
                if name == "search_files"
                else "text file. Game root lists entry files. Use search_files target:files for folders, chromatic_graphics_analyze for PNGs"
            )
            fields["path"]["description"] = (
                f"Selected game {target}. Game-relative paths work. Use skill_view for guides. {tool_hints.HEADER_READS}"
            )
        return result
    descriptions = {
        "search": "Find V3 mechanics by query or plan:true. Inspect suggested names. Use next as offset, namesOnly for IDs.",
        "inspect": "Use name or batch names. Try motion, api:g.sprite, or recipe:platformer for playable code.",
        "list": "List plugins, or search files by inventory. For V3 resources use inventory:{folder:'game',query:'room:yard',references:true}.",
        "add": "Use recipe:platformer for runtime or kit:art for bare C sprites, palette fitting and fonts. Try id@version, new:local.wind, new:meter:local.energy.",
        "validate": "Preview a kit, recipe or plugin, or check active dependencies. Convert for hardware budgets.",
        "save": "Save a project plugin by name to the local library at its declared version.",
        "remove": "Remove an inactive custom plugin with a clean saved copy.",
    }
    action = name.removeprefix("chromatic_component_")
    if name == "chromatic_rom_build":
        result = runtime_schema(name, advertised, policy)
        result["description"] = (
            "Compile and run Game checks, play-routes.json (steps, inspect and screens or moves and expect) and optional quickCheck. "
            "Read verification for the test verdict and routeChecks for the first miss. success covers compilation."
        )
        return result
    if action not in descriptions:
        result = runtime_schema(name, advertised, policy)
        fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
        if name == "chromatic_project_create" and "foundation" in fields:
            fields["foundation"]["description"] = (
                "runtime (default): edit assets/art/make.py, including C via g.helper and g.native. "
                "bare: own src/main.c. Use kit:art for graphics. Name restarts game_reset() because GBDK declares reset()."
            )
        elif name == "chromatic_project_script":
            result["description"] = (
                "Run a saved Python helper or convert assets/art/make.py. Only successful edits return. "
                "Save art/cover.png. Edit play-routes.json via file tools. For pixels use "
                'chromatic_emulator_inspect {"view":"screen"}. ' + tool_hints.SCRIPT_LIMITS
            )
        elif name == "chromatic_project_inspect":
            result["description"] = "Use {} for converted rooms, fields, checks and C sources."
        elif name == "chromatic_emulator_run" and "verify" in fields:
            result["description"] = (
                "Boot the only standard build with {} or restart:true after rebuilding. includeImages:true allows scale 1–6. tryInput probes a copy. "
                "Use recording:{} for a fresh recording. Omit outputPath. Use verify with romPath alone for a named check."
            )
            if "recording" in fields:
                fields["recording"]["description"] = (
                    'Use {} to record. Omit outputPath or choose a new folder directly in artifacts/playtests/.'
                )
            fields["verify"]["description"] = (
                "Only with romPath. Record a named game check or file route ending in expect.variables from boot. "
                "Use its name, never a hash. Returns finishRun on success."
            )
            if "debugMode" in fields:
                fields["debugMode"].update(enum=["rom"], description="Omit for C.")
        elif name == "chromatic_emulator_step" and "inputs" in fields:
            if "sampleCount" in fields:
                fields["sampleCount"]["minimum"] = 1
            result["description"] = (
                "Use frames, inputs or route with expect.variables. Omit frames with inputs. Max 8 samples including final. Optional feedback. "
                "Watch 16 globals or debug 32 final values, e.g. actors[2].state. Use non-static names from inspect view:symbols. "
                "Skip images with includeImages:false. Scale 1–4, up to 6 for one frame."
            )
            for key, text in {
                "frames": "Omit buttons for neutral. Use 0 with debug alone to read current values.",
                "sampleCount": "1–8 evenly spaced frames across inputs, or a subset of route endpoints. Omit with sample:true.",
                "route": "16 steps, 64 inputs per step, 128 inputs and 3600 frames total. until:{ready:1} stops early. expect.variables stops on a miss. Optional final debug and watch.",
                "feedback": "Compare screens and count frames with changing audio for the step or each route leg.",
            }.items():
                if key in fields:
                    fields[key]["description"] = text
            fields["inputs"]["description"] = (
                "Use full button names, e.g. start:2 -:30 right+a:4 select:2. Separate inputs with spaces or commas."
            )
            if "watch" in fields:
                fields["watch"]["description"] = 'Changes over time, e.g. {"variableNames":["hp"]}. Up to 16 names.'
        elif name == "chromatic_emulator_observe":
            result["description"] = (
                "Read one current frame and inputs with {}. For timed input use emulator_step, for memory use emulator_inspect."
            )
        elif name == "chromatic_emulator_inspect" and "symbol" in fields:
            result["description"] = (
                'Inspect OAM, VRAM or memory. Text pixels via view:screen. Add includeScanlineSummary for sprite limits. List globals with view:symbols. Read {"view":"memory","symbol":"hp"}.'
            )
            fields["symbol"]["description"] = (
                "Optional substring in symbols. Exact name in memory replaces region, offset and bank. Omit length for a compiled 8/16-bit scalar. Value is unsigned."
            )
            if "limit" in fields and "offset" in fields:
                fields["limit"]["description"] = (
                    "1–40 OAM entries, symbols or top screen colors. More symbols via offset:next."
                )
                fields["offset"]["description"] = (
                    "Symbols page start, OAM starting slot 0–39 (before visibleOnly), or region byte offset. Without bank, a CPU address in that region also works."
                )
            if "length" in fields:
                fields["length"]["description"] = "Raw bytes 1–2048. With a symbol, 1–256."
            if "includeScanlineSummary" in fields:
                fields["includeScanlineSummary"]["description"] = "Sprite counts by row for oam or screen."
            if "region" in fields:
                fields["region"]["description"] = (
                    "Required for raw memory. VRAM example {view:vram,offset:0,length:64}."
                )
        elif name == "chromatic_game_info" and "controls" in fields:
            width = fields["controls"].get("additionalProperties", {}).get("maxLength", 160)
            result["description"] = (
                result.get("description", "")
                + f" Description ≤400 characters, action ≤{width}. Draw art/cover.png outside assets/, 160×144 opaque, 3–32 colors."
            )
            if "description" in fields:
                fields["description"]["description"] = "Short game description, at most 400 characters."
            fields["controls"]["description"] = (
                'Full verified map, e.g. {"A":"Hold to glide"}. Use {} for passive games. '
                f"Button ≤20 characters, action ≤{width}. Include timing."
            )
        elif name == "chromatic_build_report":
            result["description"] = tool_hints.report(result.get("description", ""), engines.of(policy.engine).report)
        return result
    result = deepcopy(advertised)
    result["description"] = descriptions[action]
    params = result.get("parameters", result.get("input_schema", {}))
    if action == "save":
        params["properties"] = {"name": {"type": "string"}}
    return result


def runtime_schema(name, advertised, policy):
    if name == "chromatic_build_report":
        description = advertised.get("description", "").replace(
            "Use F1 for a requested finish, even without a plan.",
            "Use F1 for an agreed continuous run or a planned F1.",
        )
        return {**advertised, "description": description}
    if name == "chromatic_plan_review":
        return _open_review(advertised)
    if name == "chromatic_game_info":
        result = deepcopy(advertised)
        fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
        if "controls" in fields:
            fields["controls"]["description"] = (
                "Replace with verified button actions. Use {} for a passive experience. Describe chords and timing."
            )
        return result
    result = assisted_schema(name, advertised, policy)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    if name == "chromatic_project_inspect":
        result["description"] = "Use summary:true for converted rooms, fields, checks and C sources."
    elif name == "chromatic_project_create" and "destinationPath" in fields:
        fields["destinationPath"]["description"] = "Only by request, under the Studio games folder."
    elif name == "chromatic_emulator_inspect" and "symbol" in fields:
        fields["symbol"]["description"] = (
            "Memory on the current build. A fixed C symbol replaces region, offset and bank. "
            "Read 1–256 bytes. Length 1 or 2 adds unsigned value."
        )
    elif name == "chromatic_rom_build":
        result["description"] = (
            "Build and test Game checks, play-routes.json (steps, inspect and screens or moves and expect) and optional quickCheck. "
            "Read routeChecks for the first miss."
        )
        if "detail" in fields:
            fields["detail"]["description"] = "Full adds arguments, header and passing game inputs."
    elif name == "chromatic_emulator_step":
        if "sampleCount" in fields:
            fields["sampleCount"]["description"] = "Even samples with buttons and frames. Default last frame only."
        if "savedRoute" in fields:
            fields["savedRoute"]["description"] = "Play a passing game check or play-routes.json route from this frame."
        if "route" in fields:
            fields["route"]["description"] = (
                "Stop on a miss. Use expect.variables inside steps, omit watch and debug. 8 steps, 64 inputs, 3600 frames total."
            )
    elif name == "chromatic_project_script":
        result = deepcopy(result)
        result["description"] = (
            "Convert game rules and artwork with assets/art/make.py, retiring its obsolete generated files. "
            "Other offline helpers can write files under the usual rules. " + tool_hints.SCRIPT_LIMITS
        )
        fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
        if "script" in fields:
            fields["script"]["description"] = (
                "assets/art/make.py or a project-relative .py file under scratch/ or art/."
            )
    return result


def _open_review(advertised):
    result = deepcopy(advertised)
    result["description"] = (
        "Show the current Guided review and follow nextStep. Pass brief for brief, three options for style, "
        "title or cover. level reviews a working sample of the experience. Omit silent audio. "
        "For levels give up to 12 maps or options:[] if none remain. For presentation give three title "
        "and three cover images. Wait for the user's decision."
    )
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    brief = fields.get("brief", {}).get("properties", {})
    if "controls" in brief:
        brief["controls"].pop("minItems", None)
        brief["controls"]["description"] = "List actual inputs. Use [] for no player input."
    if "details" in brief:
        brief["details"]["description"] = "Preserve the requested behaviors, constraints and exclusions."
    if "playtest" in fields:
        fields["playtest"]["description"] = "Short yes/no questions about the observed behavior. Yes means it worked."
    if "tuning" in fields:
        fields["tuning"]["description"] = "Any values that shape the experience."
    return result


def assisted_schema(name, advertised, policy):
    if name == "chromatic_project_script":
        return {**advertised, "description": advertised.get("description", "") + " " + tool_hints.SCRIPT_LIMITS}
    result = schema(name, advertised, policy)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    if name == "chromatic_rom_build":
        result["description"] += " Optional quickCheck and play-routes.json run on fresh copies. Inspect routeChecks."
    if name == "chromatic_emulator_step" and "route" in fields:
        fields["route"]["description"] = (
            "Total 8 steps, 64 inputs, 3600 frames. Only image options and detail alongside route. "
            "Use expect.variables inside steps, omit debug and watch. Stops on a miss."
        )
    return result


def _helper_schema(name, advertised):
    """Older C games install source helpers and do not have a V3 resource index."""
    result = deepcopy(advertised)
    params = result.get("parameters", result.get("input_schema", {}))
    fields = params.get("properties", {})
    fields.pop("events", None)
    if name == "chromatic_component_save" and "files" in fields:
        params["required"] = ["name", "description", "files"]
    if name == "chromatic_component_list" and "inventory" in fields:
        folder = fields["inventory"]["properties"]["folder"]
        folder["enum"] = [value for value in folder["enum"] if value != "game"]
    return result


def schema(name, advertised, policy):
    if name.startswith("chromatic_component_"):
        return _helper_schema(name, advertised)
    if name not in _ADAPTED:
        return advertised
    result = deepcopy(advertised)
    parameters = result.get("parameters", result.get("input_schema", {}))
    properties = parameters.get("properties", {})
    for option in engines.of(policy.engine).lacks(name.removeprefix("chromatic_"), properties.keys()):
        properties.pop(option)
    if name == "chromatic_project_inspect":
        result["description"] = (
            "Read project settings and health. Use summary:true for source files and build settings."
        )
    elif name == "chromatic_graphics_analyze":
        properties.pop("colorMode", None)
    elif name == "chromatic_graphics_reduce":
        result["description"] = (
            "Fit art to a new color background PNG. Crops and scales to four colors per tile. No overwrite."
        )
        defaults = {
            "palettes": "Default 8.",
            "maxTiles": "Default 256.",
            "outputPath": "New PNG under art/. Keep the original.",
        }
        for key, value in defaults.items():
            if key in properties:
                properties[key]["description"] = value
    elif name == "chromatic_emulator_inspect":
        result["description"] = (
            "Inspect OAM (includeScanlineSummary for sprite limits), VRAM or memory without advancing. "
            "Use region, offset and length for raw bytes. "
            "Use symbol and length for globals."
        )
    elif name == "chromatic_project_create":
        name_shown = engines.of(policy.engine).name
        result["description"] = f"Create this {name_shown} game. Omit destinationPath and select the new project."
        properties["template"] = {"type": "string", "enum": ["c"]}
        parameters["required"] = list(dict.fromkeys([*parameters.get("required", []), "template"]))
    elif name == "chromatic_rom_build":
        result["description"] = "Build the selected game. Use the default project and ROM paths."
        properties.pop("captureDebugArtifacts", None)
        for key in ("sourcePath", "projectPath", "outputPath", "colorMode"):
            properties.pop(key, None)
    elif name == "chromatic_emulator_run":
        properties.pop("testStart", None)
        if not engines.of(policy.engine).game_plugins:
            parameters["required"] = list(dict.fromkeys([*parameters.get("required", []), "romPath"]))
        result["description"] = "Boot or reuse a ROM. Optional tryInput checks a global against neutral on a copy."
    else:
        _c_checks(name, result, properties, engines.of(policy.engine).game_checks)
    return result


def _c_checks(name, result, fields, compiled_types):
    """Expose only the C selectors on the shared play and replay tools."""
    types = (
        "Typed WRAM globals like hp, hero.x or actors[2].state."
        if compiled_types
        else "Fixed WRAM globals: hp (u8), speed:i8, score:u16 or x:i16."
    )

    def expectation(group):
        if expect := group.get("expect"):
            expect["description"] = (
                "Check final variables, playback or matching frames."
                if "audio" in expect.get("properties", {})
                else "Check final variables or matching frames."
            )
            checks = expect.get("properties", {})
            checks.pop("scene", None)
            if "variables" in checks:
                checks["variables"]["description"] = types
            if "frames" in checks:
                checks["frames"]["description"] = (
                    "Match by default unless binding variables or audio."
                    if name == "chromatic_playtest"
                    else "Match by default."
                )

    if name != "chromatic_emulator_step":
        result["description"] = (
            "Bind TEST-PLAN.md checks to recordings or replay them after builds."
            if name == "chromatic_playtest"
            else "Replay inputs. Use expect.frames ignore and onDivergence continue for state or audio alone."
        )
        expectation(fields)
        expectation(fields.get("bindings", {}).get("items", {}).get("properties", {}))
        return
    result["description"] = (
        f"Inputs e.g. a:2 -:8 right+b:20. {types} Use watch for up to 16 per frame or debug for 32 final values. "
        "Separate route uses expect.variables. State only with includeImages:false."
    )
    route = fields.get("route", {})
    route["description"] = (
        "Up to 8 steps, 64 inputs, 3600 frames. Use route alone with image options or detail. Stops on a miss."
    )
    if "detail" in fields:
        fields["detail"]["description"] = (
            "Compact gives route endpoints. Full adds step observations and recording metadata. Misses always include details."
        )
    step = route.get("items", {}).get("properties", {})
    expectation(step)
    until = fields.get("until", {})
    until["description"] = "Stop on a newly true comparison or change. Frames bound the wait."
    for condition in (until.get("items", {}), step.get("until", {})):
        for selector in ("scene", "dialogue", "player"):
            condition.get("properties", {}).pop(selector, None)
        condition["required"] = ["variable"]
    for key, description in (("watch", "Report changes by frame."), ("debug", "Read final values.")):
        if key in fields:
            field = fields[key]
            names = field["properties"]["variableNames"]
            names.pop("description", None)
            names["minItems"] = 1
            field.update(properties={"variableNames": names}, required=["variableNames"], description=description)


def reply(tool, data, text, error):
    """The engine's plain completion line repeats the frame. Keep every other message, including missed waits."""
    if error or not tool.startswith("chromatic_emulator_"):
        return data, text
    if "frame" in data and text == f"Completed (frame: {data['frame']}).":
        text = ""
    if tool in ("chromatic_emulator_input_test", "chromatic_emulator_trials"):
        # Used to match diagnostics to a build in chat_state. The live ROM is already identified on boot.
        data = {key: value for key, value in data.items() if key != "romSha256"}
    return data, text
