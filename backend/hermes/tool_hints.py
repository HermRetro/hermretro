"""Short HermRetro catalog copy. Single-name tool_describe retains the complete scoped reference."""

from __future__ import annotations

from copy import deepcopy

HEADER_READS = "SDK reads and searches take one file. Use gbdk:gb.h, gbdk:cgb.h, gbdk:hardware.h or gbdk:metasprites.h."
CALL_EXAMPLE = '{"calls":[{"name":"TOOL","arguments":{}}]}'
REPORT_FIELDS = "Include title and summary. Each change needs kind (added, changed or removed) and text."

SCRIPT_LIMITS = (
    'Use {"script":"scratch/draw.py"}. 20s CPU, 30s wall, no subprocesses. Linux 512 MiB. '
    "Staged files under art/, scratch/, assets/, src/ and docs/. No gbdk.json or build/. "
    "Save progress in scratch/ and exit successfully between batches."
)

# Keep the same schema, including required fields, alternatives and validation constraints.
_SUMMARIES = {
    "project_inspect": "Inspect this project. Start with summary:true for sources and diagnostics.",
    "graphics_analyze": "Check tile budgets with assetPath.",
    "graphics_reduce": "Fit sourcePath to a new PNG outputPath.",
    "graphics_to_c": "Convert PNG to editable GBDK C and header in src/. Sprites use three colors plus transparency.",
    "c_check": 'Check banks without replacing ROM. Compile alone via {"files":["src/player.c"]}.',
    "rom_inspect": "Check the ROM header and cartridge configuration.",
    "emulator_audio": "Read sound registers and channel activity. Listen to judge quality.",
    "emulator_input_test": 'Probe a copy with {"button":"a","variable":"hp"}. Use profileFrames for pacing.',
    "emulator_review": "Review retained frames and gaps for a recordingSpan without advancing.",
    "emulator_checkpoint": "Save on a neutral recorded frame or restore on a compatible ROM. See tool_describe for conditions.",
    "emulator_recording": "Manage recordings. Stop ends play. Keep recordingPath and branchId for replay.",
    "emulator_clip": "Export retained frames as GIF. Choose one interval or cuts.",
    "emulator_inspect": 'Read a byte with {"view":"memory","symbol":"hp","length":1}.',
    "emulator_status": "Use {} for the current ROM, frame and recording state.",
    "emulator_close": "End the current emulator session.",
}
_FIELDS = {
    "colorCorrection": "Palette simulation for images.",
    "includeScanlineSummary": "Include per-line sprite counts.",
    "debugMode": "Source needs matching debug artifacts.",
    "initialFrames": "Fresh boot only, default 120.",
    "restart": "Otherwise reuse frame and held buttons for unchanged ROM.",
    "cgb": "Override cartridge mode on fresh boot.",
    "tryInput": 'Compare on a copy, e.g. {"button":"right","variable":"x:i16"}.',
    "recordingPath": "Path returned by recording.",
    "toActionIndex": "Last action to include. Omit for whole runs.",
    "branchId": "Default current branch.",
    "replayChecks": "After success replay bound checks on this build. Ends live play. Check playtest separately.",
    "captureDebugArtifacts": "Omit for C. Debug symbols are automatic.",
    "onDivergence": "Continue to judge state or audio independently of frames.",
    "imageLayout": "Arrange returned frames.",
    "scale": "Image magnification.",
    "romPath": "Built cartridge path.",
}
_CONCISE = set(_SUMMARIES) | {
    "emulator_run",
    "emulator_step",
    "emulator_observe",
    "emulator_replay",
    "playtest",
    "rom_build",
}


def call_retry(args):
    """Diagnose the outer shape only. Do not repeat the payload or infer a target."""
    if isinstance(args, dict) and "name" in args:
        issue = "Move name inside calls[0], before arguments."
    elif isinstance(args, dict) and isinstance(args.get("calls"), str):
        issue = "calls was a string. Start a new array with the tool name first."
    else:
        issue = "Send one call with a tool name and an arguments object."
    return f"Nothing ran. {issue} Use {CALL_EXAMPLE} without JSON string encoding."


def file_schema(name, advertised):
    """Explain HermRetro Engine file operations without caching the current project in a tool definition."""
    if name in ("write_file", "patch"):
        tip = (
            "Write new files directly. Patch existing files or read_file in full this turn before replacing, including play-routes.json."
            if name == "write_file"
            else "Use game-relative paths for updates and adds, absolute paths for moves or deletes. Each @@ must include unique old lines. Keep a closing brace with its preceding statement or route name."
        )
        return {**advertised, "description": tip + " " + advertised.get("description", "")}
    if name in ("read_file", "search_files"):
        result = deepcopy(advertised)
        fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
        if "path" in fields:
            target = (
                "file or readable subfolder only. Omit path for src/. No parent, plugin, home or SDK folder searches"
                if name == "search_files"
                else 'text only. Read "." for optional file status. Skip absentOptionalFiles. Folders use search_files target:files. PNGs use chromatic_graphics_analyze with assetPath'
            )
            fields["path"]["description"] = (
                f"Selected game {target}. Game-relative paths work. Use skill_view for guides. {HEADER_READS}"
            )
        return result
    return advertised


def report(description, limits):
    """Expose the delivery limits even in a multi-tool lookup without field definitions."""
    return (
        f"{REPORT_FIELDS} Title ≤{limits.title}, summary ≤{limits.summary}. "
        f"Changes and tested ≤{limits.results} each, untested ≤6, notes ≤3. Each line ≤{limits.tested} characters. "
        f"Questions ≤140 characters. Use plan IDs only for checks. {description}"
    ).rstrip()


def brief(name, schema):
    tool = name.removeprefix("chromatic_")
    if tool not in _CONCISE or not isinstance(schema, dict):
        return schema
    result = dict(schema)
    if tool in _SUMMARIES and len(result.get("description", "")) > len(_SUMMARIES[tool]):
        result["description"] = _SUMMARIES[tool]
    for key in ("parameters", "input_schema"):
        params = result.get(key)
        if not isinstance(params, dict) or not isinstance(params.get("properties"), dict):
            continue
        fields = dict(params["properties"])
        if tool == "emulator_inspect" and "symbols" in fields.get("view", {}).get("enum", ()):
            result["description"] = (
                'Text pixels via view:screen with optional rect [x,y,width,height]. '
                'List globals with view:symbols. Read {"view":"memory","symbol":"hp"}.'
            )
        for field, text in _FIELDS.items():
            value = fields.get(field)
            if isinstance(value, dict) and len(value.get("description", "")) > len(text):
                fields[field] = {**value, "description": text}
        result[key] = {**params, "properties": fields}
    return result


def _type(field, depth=0):
    """A reading aid for discovery only. Executable tools retain their entire schema."""
    if "enum" in field:
        return "|".join(map(str, field["enum"]))
    if "const" in field:
        return str(field["const"])
    choices = field.get("anyOf") or field.get("oneOf")
    if choices:
        return "|".join(_type(item, depth) for item in choices)
    kind = field.get("type", "value")
    if kind == "array":
        return "[" + _type(field.get("items", {}), depth) + "]"
    if kind == "object" and depth < 1 and field.get("properties"):
        return "{" + _fields(field, depth + 1) + "}"
    return str(kind)


def _fields(params, depth=0):
    required = params.get("required", [])
    return ", ".join(
        key + ("" if key in required else "?") + "=" + _type(field, depth)
        for key, field in params["properties"].items()
    )


def overview(name, schema):
    """Only shorten long plugin entries in a multi-name lookup. Single-name reads are always complete."""
    if not name.startswith("chromatic_") or not isinstance(schema, dict):
        return schema
    if name.removeprefix("chromatic_") in {
        "device",
        "setup",
        "flash",
        "play",
        "device_capture",
        "studio_device_cli",
        "game_publish",
        "game_contribute",
    }:
        return schema
    params = schema.get("parameters")
    if not isinstance(params, dict) or not isinstance(params.get("properties"), dict):
        return schema
    if len(str(params)) < 850:
        return schema
    try:
        description = brief(name, schema).get("description", "")
        return {"description": description, "signature": _fields(params)}
    except (TypeError, AttributeError, KeyError, RecursionError):
        return schema
