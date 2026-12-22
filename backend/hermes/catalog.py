"""Filter the model's tools and the separate deferred discovery catalog per request."""

from __future__ import annotations

import json
from copy import deepcopy
from functools import lru_cache, partial

from ..system import engines
from ..library import Access
from ..build import modes, plan_stages
from . import api, chromatic, scope, prompt, file_feedback, guides, host, stage_context


def _policy(session_id, conversation_id=None):
    try:
        return scope.current(session_id, conversation_id)
    except Exception:
        return Access()


def _guide_index(text, policy):
    if not isinstance(text, str) or "hermretro:" not in text:
        return text
    hidden = [f"hermretro:{name}" for name in prompt.SKILL_DESCRIPTIONS if not policy.guide(f"hermretro:{name}")]
    return "".join(line for line in text.splitlines(keepends=True) if not any(name in line for name in hidden))


def _system(content, policy):
    if isinstance(content, list):
        return [
            {**part, "text": _guide_index(part["text"], policy)} if isinstance(part, dict) and "text" in part else part
            for part in content
        ]
    return _guide_index(content, policy)


def _schema(name, schema, policy):
    """Scope both an advertised function and a deferred description, without editing Hermes's copy."""
    engine = policy.engine
    if name == "chromatic_build_report" and policy.mode == modes.GUIDED:
        return {**schema, "description": guides.guided_finish(schema.get("description", ""))}
    if engine == engines.MODRETRO:
        native = chromatic.schema(name, schema)
        if native is not None:
            return native
        if name != "chromatic_present_game":
            return schema
    if name not in (
        "chromatic_present_game",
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
    ):
        return schema
    result = deepcopy(schema)
    parameters = result.get("parameters", result.get("input_schema", {}))
    properties = parameters.get("properties", {})
    if name == "chromatic_present_game":
        if engine == engines.MODRETRO and policy.mode == modes.BUILD:
            result["description"] = (
                "Show the current playable ROM in the studio player. Use unfinished for an early preview. "
                "Update after meaningful builds without interrupting play, saves or recordings."
            )
        if policy.mode == modes.UNATTENDED:
            properties.pop("unfinished", None)
        elif "unfinished" in properties:
            properties["unfinished"]["description"] = (
                "Reason for the first playable level review."
                if policy.mode == modes.GUIDED
                else "Short reason for a playable work-in-progress preview. Continue working after preview."
            )
    elif name == "chromatic_project_inspect":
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
        template = "c"
        result["description"] = (
            f"Create this {engines.NAMES[engine]} game. Omit destinationPath and select the new project."
        )
        properties["template"] = {"type": "string", "enum": [template]}
        parameters["required"] = list(dict.fromkeys([*parameters.get("required", []), "template"]))
    elif name == "chromatic_rom_build":
        result["description"] = "Build the selected game. Use the default project and ROM paths."
        properties.pop("captureDebugArtifacts", None)
        for key in ("sourcePath", "projectPath", "outputPath", "colorMode"):
            properties.pop(key, None)
    elif name == "chromatic_emulator_run":
        properties.pop("testStart", None)
        parameters["required"] = list(dict.fromkeys([*parameters.get("required", []), "romPath"]))
        result["description"] = "Boot or reuse a ROM. Optional tryInput checks a global against neutral on a copy."
    else:
        _c_checks(name, result, properties)
    return result


def _c_checks(name, result, fields):
    """Expose only the C selectors on the shared play and replay tools."""
    types = "Fixed WRAM globals: hp (u8), speed:i8, score:u16 or x:i16."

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
        "Batch inputs (e.g. a:2 -:8 right+b:20) or use route for checks. "
        + types
        + " For state only set includeImages:false."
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


def _tools(tools, policy):
    for tool in tools:
        if not isinstance(tool, dict):
            continue
        function = tool.get("function", tool)
        name = function.get("name") if isinstance(function, dict) else None
        if isinstance(name, str) and policy.visible(name):
            item = _schema(name, function, policy)
            yield {**tool, "function": item} if "function" in tool else item


@lru_cache(maxsize=64)
def _guided_limit(home, turn_id):
    """Keep only the configured ceiling for this turn. Missing or unlimited means no reminder."""
    try:
        config = api.read_profile_config(home)
        limit = (config.get("agent") or {}).get("max_turns", config.get("max_turns"))
        return limit if type(limit) is int and limit > 0 else None
    except Exception:
        return None


def _turn_reminder(policy, count, turn_id):
    # Use Hermes's per-turn model call count, not the number of tool calls.
    if type(count) is not int or count <= 0:
        return ""
    guided = policy.mode == modes.GUIDED
    limit = policy.turn_limit
    if guided:
        stages = policy.stages
        if not turn_id or not stages or stages["closed"] or plan_stages.open_stage(stages):
            return ""
        limit = _guided_limit(host.profile_home(), turn_id)
    if type(limit) is not int or count > limit or count * 4 < 3 * limit:
        return ""
    # Stable within each band so the prompt prefix remains cacheable.
    if count * 10 >= 9 * limit:
        left = f"About 10% or less of this turn's {limit} configured calls remain." if guided else "Near the run limit."
        return left + " Verify the final ROM, report gaps and deliver the tested work."
    if guided:
        return (
            f"About 25% or less of this turn's {limit} configured calls remain. "
            "Bind observed checks now. Use chromatic_playtest action status for gaps and recorded steps. "
            "Reserve time for replay and delivery."
        )
    return "At least three quarters of the run budget used. Reserve time for fixes, a fresh boot and delivery."


def _remind(content, reminder):
    if reminder and isinstance(content, str):
        return content + "\n" + reminder
    if reminder and isinstance(content, list):
        return [*content, {"type": "text", "text": reminder}]
    return content


def request(request, session_id=None, conversation_id=None, api_call_count=None, turn_id=None, **_kwargs):
    policy = _policy(session_id, conversation_id)
    engine = policy.engine
    reminder = "" if policy.child or host.is_child(session_id) else _turn_reminder(policy, api_call_count, turn_id)
    filtered = dict(request)
    if isinstance(request.get("tools"), list):
        filtered["tools"] = list(_tools(request["tools"], policy))
    for key in ("instructions", "system"):
        if key in request:
            filtered[key] = _remind(_system(request[key], policy), reminder)
            reminder = ""
    for key in ("messages", "input"):
        if isinstance(request.get(key), list):
            filtered[key] = [
                {**msg, "content": _system(msg.get("content"), policy)}
                if isinstance(msg, dict) and msg.get("role") in ("system", "developer")
                else msg
                for msg in request[key]
            ]
            if reminder:
                for msg in filtered[key]:
                    if isinstance(msg, dict) and msg.get("role") in ("system", "developer"):
                        msg["content"] = _remind(msg.get("content"), reminder)
                        reminder = ""
                        break
            shorten = partial(file_feedback.compact, engine=engine) if engine and engine != engines.MODRETRO else None
            if policy.mode == modes.GUIDED and policy.stages:
                filtered[key] = stage_context.trim(filtered[key], policy.stages, shorten)
            if shorten:
                filtered[key] = shorten(filtered[key])
    return {"request": filtered}


def _compact(payload):
    return json.dumps(payload, ensure_ascii=False, separators=(",", ":"))


def _guide(args, next_call, policy):
    refused = json.dumps({"error": engines.REFUSAL})
    try:
        if not guides.allowed(policy.engine, args, policy.components, policy.mode):
            return refused
        return _compact(
            guides.filter_view(json.loads(next_call(args)), args, policy.engine, policy.components, policy.mode)
        )
    except (ValueError, TypeError, AttributeError, OSError, RuntimeError):
        return refused


def discovery(tool_name, args, next_call, session_id=None, conversation_id=None, **_kwargs):
    if tool_name in ("write_file", "patch", "chromatic_project_script"):
        return file_feedback.after_edit(
            next_call(args), session_id, conversation_id, script=tool_name == "chromatic_project_script"
        )
    guide = tool_name == "skill_view"
    if not guide and tool_name not in ("tool_search", "tool_describe", "skills_list"):
        return next_call(args)
    policy = _policy(session_id, conversation_id)
    if guide:
        return _guide(args, next_call, policy)
    if tool_name == "skills_list":
        return json.dumps(
            {
                "skills": [
                    {"name": f"hermretro:{name}", "description": description}
                    for name, description in prompt.SKILL_DESCRIPTIONS.items()
                    if policy.guide(f"hermretro:{name}")
                ]
            }
        )
    raw = next_call(args)
    try:
        result = json.loads(raw)
        if not isinstance(result.get("tools"), dict):
            return json.dumps({"error": engines.REFUSAL})
        tools = {key: _schema(key, value, policy) for key, value in result["tools"].items() if policy.visible(key)}
        answer = {"tools": tools}
        if tool_name == "tool_search":
            answer["results"] = []
            for row in result.get("results", []):
                matches = [name for name in row.get("matches", []) if name in tools]
                loaded = [name for name in row.get("loaded", []) if policy.visible(name)]
                answer["results"].append({"query": row["query"], "matches": matches, "loaded": loaded})
        return _compact(answer)
    except (TypeError, KeyError, AttributeError, ValueError):
        return json.dumps({"error": engines.REFUSAL})


def register(ctx):
    if hasattr(ctx, "register_middleware"):
        ctx.register_middleware("llm_request", request)
        ctx.register_middleware("tool_execution", discovery)
