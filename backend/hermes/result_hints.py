"""Reduce only known successes on the model's outgoing copy. Never store a cross-request cache."""

import json
import re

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


def studio_project(data, seen):
    """Refer back to unchanged parts of a C game inspection in this request, never to a stored summary."""
    result = data.get("structuredContent")
    if not isinstance(result, dict) or result.get("format") != "c" or not result.get("projectRoot"):
        return None
    if result.keys() - {
        "projectRoot",
        "projectPath",
        "format",
        "settings",
        "counts",
        "lastConversion",
        "lastVerification",
        "routeNames",
        "bakedFiles",
        "sources",
        "truncated",
    }:
        return None
    key = ("v2-inspect", result["projectRoot"])
    prior = seen.get(key, {})
    seen[key] = result
    same = [
        k
        for k in ("settings", "counts", "lastConversion", "routeNames", "bakedFiles", "sources")
        if k in result and k in prior and result[k] == prior[k]
    ]
    if not same:
        return None
    current = {k: v for k, v in result.items() if k not in same}
    current["unchangedSincePreviousInspection"] = same
    return {**data, "structuredContent": current}


def studio_build(data, seen):
    """Only refer back to exact, successful measurements still in this request."""
    result = data.get("structuredContent")
    if not isinstance(result, dict) or not result.get("success") or not result.get("outputPath"):
        return data
    key = ("v2-build", result["outputPath"])
    previous = seen.get(key, {})
    seen[key] = result
    reply = dict(result)
    budget = result.get("budget")
    if (
        isinstance(budget, dict)
        and budget
        and not budget.keys() - {"bankBytes", "fixedRemaining", "tightestSwitchable", "ram"}
        and budget == previous.get("budget")
    ):
        reply["budget"] = "Unchanged from the previous build here."
    checks = result.get("routeChecks")
    old = previous.get("routeChecks")
    if isinstance(checks, dict) and isinstance(old, dict) and isinstance(checks.get("results"), list):
        same, changed = [], []
        for row in checks["results"]:
            # Never shorten diagnostics, sprite warnings, failure state, user
            # routes or any result with an image attached.
            if (
                isinstance(row, dict)
                and set(row) == {"name", "status", "frame", "source"}
                and row["status"] == "passed"
                and row in old.get("results", [])
            ):
                same.append(row["name"])
            else:
                changed.append(row)
        if same:
            reply["routeChecks"] = {**checks, "passedAgain": same, "results": changed}
    return {**data, "structuredContent": reply}


_SCENE = re.compile(r"\w+: \d+x\d+ blocks, \d+ tiles of \d+, \d+ different blocks of \d+, \d+ palettes")


def studio_script(data, seen):
    """Collapse only unchanged converter progress. Keep palette losses, edits and custom output."""
    output = data.get("output")
    if not isinstance(output, str):
        return data
    key = ("v2-script", "scenes")
    known = seen.get(key, set())
    lines = output.splitlines(keepends=True)
    progress = {line for line in lines if _SCENE.fullmatch(line.rstrip("\r\n"))}
    seen[key] = progress
    kept = [line for line in lines if line not in progress or line not in known]
    if len(kept) == len(lines):
        return data
    return {**data, "output": "".join(kept), "unchangedSceneReports": len(lines) - len(kept)}
