"""Filter the model's tools and the separate deferred discovery catalog per request."""

from __future__ import annotations

import json
import re
from copy import deepcopy

from ..system import engines
from . import scope, prompt, file_feedback


def _policy(session_id, conversation_id=None):
    try:
        access = scope.current(session_id, conversation_id)
        return access.engine, access.components
    except Exception:
        return None, False


def _guide_index(text, engine):
    if not isinstance(text, str) or "hermretro:" not in text:
        return text
    hidden = [f"hermretro:{name}" for name in engines.GUIDES.values() if name != engines.GUIDES.get(engine)]
    return "".join(line for line in text.splitlines(keepends=True) if not any(name in line for name in hidden))


def _system(content, engine):
    if isinstance(content, list):
        return [
            {**part, "text": _guide_index(part["text"], engine)} if isinstance(part, dict) and "text" in part else part
            for part in content
        ]
    return _guide_index(content, engine)


def _schema(name, schema, engine):
    """Scope both an advertised function and a deferred description, without editing Hermes's copy."""
    if name not in (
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
    if name == "chromatic_project_create":
        template = "starter" if engine == engines.MODRETRO else "c"
        result["description"] = (
            f"Create this {engines.NAMES[engine]} game. Omit destinationPath and select the new project."
        )
        properties["template"] = {"type": "string", "enum": [template]}
        parameters["required"] = list(dict.fromkeys([*parameters.get("required", []), "template"]))
    elif name == "chromatic_rom_build":
        result["description"] = "Build the selected game. Use the default project and ROM paths."
        for key in ("sourcePath", "projectPath", "outputPath"):
            properties.pop(key, None)
    elif name == "chromatic_emulator_run":
        if engine == engines.MODRETRO:
            properties.pop("tryInput", None)
        else:
            result["description"] = "Boot or reuse a ROM. Optional tryInput checks a global against neutral on a copy."
    elif engine != engines.MODRETRO:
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


def _tools(tools, engine, components):
    for tool in tools:
        if not isinstance(tool, dict):
            continue
        function = tool.get("function", tool)
        name = function.get("name") if isinstance(function, dict) else None
        if isinstance(name, str) and scope.visible(engine, name, components):
            item = _schema(name, function, engine)
            yield {**tool, "function": item} if "function" in tool else item


def request(request, session_id=None, conversation_id=None, **_kwargs):
    engine, components = _policy(session_id, conversation_id)
    filtered = dict(request)
    if isinstance(request.get("tools"), list):
        filtered["tools"] = list(_tools(request["tools"], engine, components))
    for key in ("instructions", "system"):
        if key in request:
            filtered[key] = _system(request[key], engine)
    for key in ("messages", "input"):
        if isinstance(request.get(key), list):
            filtered[key] = [
                {**msg, "content": _system(msg.get("content"), engine)}
                if isinstance(msg, dict) and msg.get("role") in ("system", "developer")
                else msg
                for msg in request[key]
            ]
            if engine == engines.HERMRETRO:
                filtered[key] = file_feedback.compact(filtered[key])
    return {"request": filtered}


def _compact(payload):
    return json.dumps(payload, ensure_ascii=False, separators=(",", ":"))


def _c_guide(args, next_call, engine, components):
    """The quick reference indexes the templates. Keep explicit file reads available to library users."""
    refused = json.dumps({"error": engines.REFUSAL})
    if not scope.skill_allowed(engine, args, components):
        return refused
    raw = next_call(args)
    try:
        guide = json.loads(raw)
        if not args.get("file_path") and isinstance(guide.get("content"), str):
            # Hermes also embeds the skill listing and YAML metadata in the main page.
            # Leave explicit file reads and unfamiliar preambles intact.
            guide["content"] = re.sub(
                r"\A(?:\[Bundle context: [^\]]+\]\s*)?---\nname: c-game-development\n.*?\n---\n+",
                "",
                guide["content"],
                count=1,
                flags=re.DOTALL,
            )
        if components:
            if isinstance(guide.get("linked_files"), dict):
                guide["linked_files"].pop("templates", None)
            return _compact(guide)
        if isinstance(guide.get("linked_files"), dict):
            links = guide["linked_files"].get("references", [])
            guide["linked_files"] = {
                "references": [
                    path for path in links if scope.skill_allowed(engine, {**args, "file_path": path}, False)
                ]
            }
        if isinstance(guide.get("content"), str):
            content = "".join(
                line
                for line in guide["content"].partition("## Optional editable components")[0].splitlines(keepends=True)
                if not any(
                    page in line
                    for page in (
                        "references/components.md",
                        "references/starting.md",
                        "references/pieces.md",
                        "chromatic_component_",
                    )
                )
            )
            guide["content"] = re.sub(r"\[[^\]]*\]\(\.\./templates/[^)]*/([^/)]+)\)", r"\1", content)
        return _compact(guide)
    except (ValueError, TypeError, AttributeError):
        return refused


def discovery(tool_name, args, next_call, session_id=None, conversation_id=None, **_kwargs):
    if tool_name in ("write_file", "patch", "chromatic_project_script"):
        return file_feedback.after_edit(
            next_call(args), session_id, conversation_id, script=tool_name == "chromatic_project_script"
        )
    guide = tool_name == "skill_view" and isinstance(args, dict) and args.get("name") == "hermretro:c-game-development"
    if not guide and tool_name not in ("tool_search", "tool_describe", "skills_list"):
        return next_call(args)
    engine, components = _policy(session_id, conversation_id)
    if guide:
        return _c_guide(args, next_call, engine, components)
    if tool_name == "skills_list":
        return json.dumps(
            {
                "skills": [
                    {"name": f"hermretro:{name}", "description": description}
                    for name, description in prompt.SKILL_DESCRIPTIONS.items()
                    if engines.guide(engine, f"hermretro:{name}")
                ]
            }
        )
    raw = next_call(args)
    try:
        result = json.loads(raw)
        if not isinstance(result.get("tools"), dict):
            return json.dumps({"error": engines.REFUSAL})
        tools = {
            key: _schema(key, value, engine)
            for key, value in result["tools"].items()
            if scope.visible(engine, key, components)
        }
        answer = {"tools": tools}
        if tool_name == "tool_search":
            answer["results"] = []
            for row in result.get("results", []):
                matches = [name for name in row.get("matches", []) if name in tools]
                loaded = [name for name in row.get("loaded", []) if scope.visible(engine, name, components)]
                answer["results"].append({"query": row["query"], "matches": matches, "loaded": loaded})
        return _compact(answer) if engine == engines.HERMRETRO else json.dumps(answer)
    except (TypeError, KeyError, AttributeError, ValueError):
        return json.dumps({"error": engines.REFUSAL})


def register(ctx):
    if hasattr(ctx, "register_middleware"):
        ctx.register_middleware("llm_request", request)
        ctx.register_middleware("tool_execution", discovery)
