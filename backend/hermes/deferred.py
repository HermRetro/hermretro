"""Show this chat's tool schema when Hermes validates a deferred call against the shared registry."""

import json
import re

from ..system import engines

_TOOL = re.compile(r"tool_call to '(chromatic_\w+)' ")
_PARAMETERS = "Parameters schema: "
_FIELD = re.compile(r"failed argument validation at arguments\.(\w+) \((\w+)\): ")


def _compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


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
    if not isinstance(raw, str) or "tool_call to 'chromatic_" not in raw:
        return raw
    try:
        outer = json.loads(raw)
        nested = isinstance(outer["error"], str) and outer["error"].startswith("{")
        body = json.loads(outer["error"]) if nested else outer
        error = body["error"]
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
        own = schema(name, {"parameters": shared}, policy)["parameters"]
        if own == shared:
            return raw
        reason = _reason(name, reason, body, own)
        if marker:
            body["error"] = reason + " " + marker + _compact(own) + rest[end:]
        else:
            body.update(error=reason, parameters=own)
        if nested:
            outer["error"] = _compact(body)
        return _compact(outer)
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
