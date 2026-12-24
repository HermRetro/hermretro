"""Reduce only known successes on the model's outgoing copy. Never store a cross-request cache."""

import json

REFERENCES = frozenset(
    {
        "skill_view",
        "tool_describe",
        "tool_search",
        "chromatic_component_search",
        "chromatic_component_inspect",
        "chromatic_component_list",
    }
)


def reference(name, options, data, raw, seen):
    """A matching call and identical answer must both be visible in this request."""
    key = (name, json.dumps(options, sort_keys=True))
    previous = seen.pop(key, None)
    if (
        len(raw) < 256
        or data.get("truncated")
        or data.get("errors")
        or data.get("not_found")
        or data.get("ok") is False
        or data.get("notice")
    ):
        return None
    if name.startswith("chromatic_component_") and data.get("ok") is not True:
        return None
    if name == "skill_view" and not isinstance(data.get("content"), str):
        return None
    if name in ("tool_describe", "tool_search") and not data.get("tools"):
        return None
    seen[key] = raw
    if previous == raw:
        return {"unchanged": f"Same {name} result for these arguments earlier in this context."}
    return None


def built(options, data, source):
    result = data.get("structuredContent")
    if not isinstance(result, dict) or result.get("success") is not True:
        return None
    source.built()
    if options.get("detail") == "full" or result.get("builder") != "gbdk":
        return None
    # Retain the log path, diagnostics, bank budget, hash and any independent playtest outcome.
    trimmed = {
        key: value
        for key, value in result.items()
        if key not in ("command", "args") and not (key in ("stdout", "stderr") and not value)
    }
    return {**data, "structuredContent": trimmed}
