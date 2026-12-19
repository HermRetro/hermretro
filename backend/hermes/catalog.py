"""Filter the model's tools and the separate deferred discovery catalog per request."""

from __future__ import annotations

import json
from copy import deepcopy

from ..system import engines
from . import scope, prompt


def _engine(session_id, conversation_id=None):
    try:
        return scope.current(session_id, conversation_id).engine
    except Exception:
        return None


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
    elif engine != engines.MODRETRO:
        _c_checks(name, result, properties)
    return result


def _c_checks(name, result, fields):
    """Expose only the C selectors on the shared play and replay tools."""
    types = "Fixed WRAM globals: hp (u8), speed:i8, score:u16 or x:i16."

    def expectation(group):
        if expect := group.get("expect"):
            expect["description"] = "Check final variables or matching frames."
            checks = expect.get("properties", {})
            checks.pop("scene", None)
            if "variables" in checks:
                checks["variables"]["description"] = types
            if "frames" in checks:
                checks["frames"]["description"] = "Match by default unless checking variables."

    if name != "chromatic_emulator_step":
        result["description"] = (
            "Bind TEST-PLAN.md checks to recordings or replay them after builds."
            if name == "chromatic_playtest"
            else "Replay inputs. Set expect.frames to ignore for variable-only checks."
        )
        expectation(fields)
        expectation(fields.get("bindings", {}).get("items", {}).get("properties", {}))
        return
    result["description"] = "Step inputs. " + types + " Use includeImages:false for state checks."
    route = fields.get("route", {})
    route["description"] = "Play steps in order. Stop at first missed wait or expectation."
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


def _tools(tools, engine):
    for tool in tools:
        if not isinstance(tool, dict):
            continue
        function = tool.get("function", tool)
        name = function.get("name") if isinstance(function, dict) else None
        if isinstance(name, str) and engines.visible(engine, name):
            item = _schema(name, function, engine)
            yield {**tool, "function": item} if "function" in tool else item


def request(request, session_id=None, conversation_id=None, **_kwargs):
    engine = _engine(session_id, conversation_id)
    filtered = dict(request)
    if isinstance(request.get("tools"), list):
        filtered["tools"] = list(_tools(request["tools"], engine))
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
    return {"request": filtered}


def discovery(tool_name, args, next_call, session_id=None, conversation_id=None, **_kwargs):
    if tool_name not in ("tool_search", "tool_describe", "skills_list"):
        return next_call(args)
    engine = _engine(session_id, conversation_id)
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
            key: _schema(key, value, engine) for key, value in result["tools"].items() if engines.visible(engine, key)
        }
        answer = {"tools": tools}
        if tool_name == "tool_search":
            answer["results"] = []
            for row in result.get("results", []):
                matches = [name for name in row.get("matches", []) if name in tools]
                loaded = [name for name in row.get("loaded", []) if engines.visible(engine, name)]
                answer["results"].append({"query": row["query"], "matches": matches, "loaded": loaded})
        return json.dumps(answer)
    except (TypeError, KeyError, AttributeError, ValueError):
        return json.dumps({"error": engines.REFUSAL})


def register(ctx):
    if hasattr(ctx, "register_middleware"):
        ctx.register_middleware("llm_request", request)
        ctx.register_middleware("tool_execution", discovery)
