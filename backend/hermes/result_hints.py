"""Shorten the model's outgoing copy without caching across requests or hiding diagnostics."""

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
    if not isinstance(result, dict):
        return None
    success = result.get("success")
    if success is True:
        source.built()
    if options.get("detail") == "full" or result.get("builder") != "gbdk":
        return None
    # On a HermRetro Engine failure the project log holds the full linker command.
    # Keep both output streams and leave the pending edit count untouched.
    if success is not True:
        path = result.get("logPath")
        if (
            success is not False
            or not source.composed
            or result.get("logError")
            or not isinstance(path, str)
            or not path.strip()
        ):
            return None
    # Retain the log path, diagnostics, bank budget, hash and any independent playtest outcome.
    trimmed = {
        key: value
        for key, value in result.items()
        if key not in ("command", "args") and not (success and key in ("stdout", "stderr") and not value)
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
    key = ("runtime-inspect", result["projectRoot"])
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
    key = ("runtime-build", result["outputPath"])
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
    if isinstance(checks, dict) and isinstance(checks.get("results"), list):
        if "verification" in result:
            _checked_build(reply, checks)
        else:
            reply["routeChecks"] = _repeated(checks, previous.get("routeChecks"))
    return {**data, "structuredContent": reply}


def _repeated(checks, old):
    """Earlier runtimes only omit identical, plain successes visible in the same request."""
    prior = old.get("results") if isinstance(old, dict) else None
    if not isinstance(prior, list):
        return checks
    same, changed = [], []
    for row in checks["results"]:
        if (
            isinstance(row, dict)
            and set(row) == {"name", "status", "frame", "source"}
            and row["status"] == "passed"
            and row in prior
        ):
            same.append(row["name"])
        else:
            changed.append(row)
    return {**checks, "passedAgain": same, "results": changed} if same else checks


def _screen_reference(value):
    return (
        isinstance(value, dict)
        and value.keys() == {"frame", "step", "image"}
        and all(type(n) is int and n >= 0 for n in value.values())
        and value["image"] > 0
    )


def _fixed_pass(row):
    """Keep each image reference. Only a final screenshot can stand in for the run's end frame."""
    if (
        row.get("source") != "fixed"
        or row.get("status") != "passed"
        or type(row.get("frame")) is not int
        or row["frame"] < 0
        or row.keys() - {"name", "source", "status", "frame", "screens"}
    ):
        return None
    if "screens" not in row:
        return {"frame": row["frame"]}
    screens = row["screens"]
    if not isinstance(screens, list) or len(screens) not in (1, 2) or not all(map(_screen_reference, screens)):
        return None
    if len(screens) == 1:
        return screens[0] if screens[0]["frame"] == row["frame"] else None
    first, last = screens
    if (
        first["step"] < last["step"]
        and first["image"] < last["image"]
        and first["frame"] <= last["frame"] <= row["frame"]
    ):
        return {"frame": row["frame"], "screens": screens}
    return None


def _checked_build(reply, checks):
    """Group plain HermRetro Engine passes for this ROM. Preserve every image, warning and failure in full."""
    rom = reply.get("rom")
    digest = checks.get("romSha256")
    if (
        not isinstance(rom, dict)
        or not isinstance(digest, str)
        or not re.fullmatch(r"[0-9a-f]{64}", digest)
        or digest != rom.get("sha256")
        or reply["verification"] not in ("passed", "failed", "inconclusive")
        or {"fixedPassed", "forBuiltRom"} & checks.keys()
    ):
        return
    seen, passed, details = set(), {}, []
    for row in checks["results"]:
        name = row.get("name") if isinstance(row, dict) else None
        if not isinstance(name, str) or not name or name in seen:
            return
        seen.add(name)
        if evidence := _fixed_pass(row):
            passed[name] = evidence
        else:
            details.append(row)
    if not passed:
        return
    # The model still has the exact path and digest. Neither the original tool
    # result nor the copy saved for subsequent comparisons is changed.
    if rom.get("path") == reply["outputPath"]:
        reply["rom"] = {key: value for key, value in rom.items() if key != "path"}
    report = {key: value for key, value in checks.items() if key != "romSha256"}
    report.update(forBuiltRom=True, fixedPassed=passed, results=details)
    reply["routeChecks"] = report


_SCENE = re.compile(r"\w+: \d+x\d+ blocks, \d+ tiles of \d+, \d+ different blocks of \d+, \d+ palettes")


def studio_script(data, seen):
    """Collapse only unchanged converter progress. Keep palette losses, edits and custom output."""
    output = data.get("output")
    if not isinstance(output, str):
        return data
    key = ("runtime-script", "scenes")
    known = seen.get(key, set())
    lines = output.splitlines(keepends=True)
    progress = {line for line in lines if _SCENE.fullmatch(line.rstrip("\r\n"))}
    seen[key] = progress
    kept = [line for line in lines if line not in progress or line not in known]
    if len(kept) == len(lines):
        return data
    return {**data, "output": "".join(kept), "unchangedSceneReports": len(lines) - len(kept)}
