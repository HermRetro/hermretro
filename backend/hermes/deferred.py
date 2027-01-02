"""Align Hermes's deferred tools and validation messages with this chat's catalog."""

import json
import re
from copy import deepcopy

from ..system import engines
from . import deferred_forms, tool_hints

_TOOL = re.compile(r"tool_call to '(chromatic_\w+)' ")
_PARAMETERS = "Parameters schema: "
_FIELD = re.compile(r"failed argument validation at arguments\.(\w+) \((\w+)\): ")
_UNKNOWN = re.compile(
    r"([a-zA-Z_]\w*(?:, [a-zA-Z_]\w*)*): not a parameter of (chromatic_emulator_\w+)\. "
    r"The tool was NOT invoked\. Valid parameters: [\w, ]+\."
)
_EMULATOR_RETRY = {
    "chromatic_emulator_status": "Use {} for the current ROM, frame and recording.",
    "chromatic_emulator_run": "Boot with romPath and optional initialFrames. For scale use includeImages:true. Send debug and feedback to chromatic_emulator_step.",
    "chromatic_emulator_inspect": "Use view:screen for pixels, view:symbols for globals or view:memory with symbol or region, offset and length.",
    "chromatic_emulator_step": "Use frames, inputs or route. Put expect.variables in a route step. Check the current frame with chromatic_emulator_status {}.",
    "chromatic_emulator_observe": "Use {} for the current frame. Send timed input to chromatic_emulator_step.",
}
_MISSING = {
    "chromatic_build_report": (["title", "summary"], tool_hints.REPORT_FIELDS),
    "chromatic_component_add": (["names"], "Put the names array directly in arguments. Keep name outside arguments."),
    "chromatic_graphics_analyze": (["assetPath"], "Set assetPath to the game image to inspect."),
    "chromatic_graphics_reduce": (
        ["sourcePath", "outputPath"],
        "Pass sourcePath and a new outputPath under art/. For analysis only use chromatic_graphics_analyze with assetPath.",
    ),
    "chromatic_emulator_inspect": (
        ["view"],
        "Use view:oam for sprites, view:screen for pixels or view:symbols for globals.",
    ),
    "chromatic_project_script": (["script"], 'Pass the saved helper, e.g. {"script":"scratch/draw.py"}.'),
    "chromatic_rom_inspect": (["romPath"], "Pass romPath from the build or the exact attached ROM path."),
}
SEARCH_LIMIT = 7
DESCRIBE_LIMIT = 10
_BATCHES = {
    "tool_search": ("queries", SEARCH_LIMIT, "One query per capability. For exact names use tool_describe."),
    "tool_describe": ("names", DESCRIBE_LIMIT, "Exact tool names. One name returns the full schema."),
    "tool_call": (
        "calls",
        1,
        "Prefer direct tools when available. Exactly one deferred call. Give name first, then the fields from tool_describe.",
    ),
}
_FILE_LOOKUPS = {
    "chromatic_project_files": "chromatic_project_inspect",
    "chromatic_project_write": "write_file",
    "chromatic_write_file": "write_file",
    "chromatic_project_edit": "patch",
}


def file_alternatives(missing, policy):
    """For descriptions only. Never reinterpret an edit or turn a rename into a write."""
    if not engines.of(policy.engine).game_plugins:
        return {}
    return {
        name: target
        for name in missing
        if (target := _FILE_LOOKUPS.get(name)) and policy.visible(target) and not policy.refusal(target)
    }


def _call_schema(params, calls, policy):
    """Close only the envelope. The selected tool owns the contents of arguments."""
    example = tool_hints.CALL_EXAMPLE
    if policy.visible("chromatic_project_inspect") and not policy.refusal("chromatic_project_inspect"):
        parameters = '{"summary":true}' if policy.permits("project_inspect", {"summary": True}) else "{}"
        example = '{"calls":[{"name":"chromatic_project_inspect","arguments":' + parameters + '}]}'
    params["additionalProperties"] = False
    calls["description"] = "Use an array, never a string. Example " + example
    item = calls.setdefault("items", {})
    item.update(type="object", additionalProperties=False)
    if "name" not in item.setdefault("required", []):
        item["required"].append("name")
    props = item.setdefault("properties", {})
    props.setdefault("name", {}).update(type="string", minLength=1)
    props.setdefault("arguments", {}).update(type="object", description="Only the target fields. Use {} for none.")


def schema(name, advertised, policy):
    """The shared bridge advertises batches even where the studio accepts a single call."""
    field, limit, description = _BATCHES[name]
    result = deepcopy(advertised)
    params = result.get("parameters", result.get("input_schema", {}))
    fields = params.get("properties", {})
    if isinstance(fields.get(field), dict):
        fields[field].update(minItems=1, maxItems=limit, description=description)
        if name == "tool_call":
            _call_schema(params, fields[field], policy)
    if name != "tool_search":
        result["description"] = description
    return result


def search_page(args, policy):
    """Keep one Hermes search per call. Return the rest as ready-to-send arguments, without guessing hits."""
    queries = args.get("queries") if isinstance(args, dict) else None
    if (
        not engines.of(policy.engine).game_plugins
        or not isinstance(queries, list)
        or len(queries) <= SEARCH_LIMIT
        or args.keys() - {"queries", "limit"}
        or type(args.get("limit", 1)) is not int
        or not all(isinstance(q, str) and q.strip() for q in queries)
        or sum(map(len, queries[SEARCH_LIMIT:])) > 4096
    ):
        return args, None
    return {**args, "queries": queries[:SEARCH_LIMIT]}, {**args, "queries": queries[SEARCH_LIMIT:]}


def _compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def _reply(outer, body):
    if body is not outer:
        outer["error"] = _compact(body)
    return _compact(outer)


def _reason(name, reason, body, own):
    # jsonschema can quote the worker's extra values and fields in both the detail and path.
    if "failed argument validation" in reason:
        problem = f"tool_call to '{name}' failed argument validation"
        field = _FIELD.search(reason)
        if field and field[1] in own.get("properties", {}):
            problem += f" at arguments.{field[1]} ({field[2]})"
        elif "path" in body:
            body["path"] = "arguments"
        return problem + ". Nothing ran."
    if "is missing required argument(s)" in reason:
        return f"tool_call to '{name}' is missing required arguments. Nothing ran."
    return reason.rstrip()


def validation(raw, policy, schema):
    """Sequential calls include the schema in the error. Parallel calls carry a JSON error inside it."""
    if not isinstance(raw, str) or (
        "tool_call to 'chromatic_" not in raw and "not a parameter of chromatic_emulator_" not in raw
    ):
        return raw
    try:
        outer = json.loads(raw)
        nested = isinstance(outer["error"], str) and outer["error"].startswith("{")
        body = json.loads(outer["error"]) if nested else outer
        error = body["error"]
        composed = engines.of(policy.engine).game_plugins
        if composed and body.get("error_type") == "invalid_arguments" and (unknown := _UNKNOWN.fullmatch(error)):
            fields, name = unknown.groups()
            if not policy.visible(name):
                return _compact({"error": engines.REFUSAL})
            if name not in _EMULATOR_RETRY or len(fields) > 128:
                return raw
            advice = _EMULATOR_RETRY[name]
            if name == "chromatic_emulator_step":
                if "romPath" in fields.split(", "):
                    advice = "Boot romPath with chromatic_emulator_run first. Then step the loaded ROM with inputs."
                elif "button" in fields.split(", "):
                    advice = 'Use inputs like "b:2 -:4". A press needs at least one frame. Use emulator_observe for no input.'
            body["error"] = f"{name} did not run. Unsupported fields: {fields}. " + advice
            return _reply(outer, body)
        match = _TOOL.match(error)
        if not match:
            return raw
        name = match[1]
        reason, marker, rest = error.partition(_PARAMETERS)
        if marker:
            shared, end = json.JSONDecoder().raw_decode(rest)
        else:
            shared = body.get("parameters")
        if not isinstance(shared, dict):
            return raw
        if not policy.visible(name):
            return _compact({"error": engines.REFUSAL})
        canonical = deferred_forms.canonical(name, {"parameters": shared})["parameters"]
        if (
            composed
            and name in _MISSING
            and (
                "is missing required argument(s)" in reason
                or "failed argument validation at arguments (oneOf)" in reason
            )
            and canonical.get("required") == _MISSING[name][0]
        ):
            body.pop("parameters", None)
            body["error"] = f"{name} did not run. " + _MISSING[name][1]
            return _reply(outer, body)
        own = schema(name, {"parameters": shared}, policy)["parameters"]
        if own == shared:
            return raw
        reason = _reason(name, reason, body, own)
        if marker:
            body["error"] = reason + " " + marker + _compact(own) + rest[end:]
        else:
            body.update(error=reason, parameters=own)
        return _reply(outer, body)
    except (TypeError, KeyError, AttributeError, RecursionError, ValueError):
        return raw


def message(item, policy, schema):
    """A pre-dispatch refusal can bypass tool execution middleware. Adapt only the outgoing tool result."""
    if not isinstance(item, dict):
        return item
    if item.get("type") == "function_call_output":
        field = "output"
    elif item.get("role") == "tool" or item.get("type") == "tool_result":
        field = "content"
    elif item.get("role") == "user" and isinstance(item.get("content"), list):
        parts = [
            message(part, policy, schema) if isinstance(part, dict) and part.get("type") == "tool_result" else part
            for part in item["content"]
        ]
        return {**item, "content": parts}
    else:
        return item
    content = item.get(field)
    if isinstance(content, list):
        parts = [
            {**part, "text": validation(part["text"], policy, schema)}
            if isinstance(part, dict) and part.get("type") in ("text", "input_text") and "text" in part
            else part
            for part in content
        ]
        return {**item, field: parts}
    shown = validation(content, policy, schema)
    return item if shown is content else {**item, field: shown}
