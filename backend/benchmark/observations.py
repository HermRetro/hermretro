"""Reduce one tool exchange to bounded facts. Arguments and replies never go into the event log."""

from __future__ import annotations

import hashlib
import json
import re

from ..library import COMPONENT_ART_FILES
from . import edit_budget

CHARS_PER_TOKEN = 3.5  # Same text estimate as the CLI context report. Excludes image parts.
COMPONENT = re.compile(r"[a-z][a-z0-9_-]{0,47}")
SOURCE = re.compile(r"(?:^|/)src/([a-z][a-z0-9_-]*)\.[ch]$")
PATCH = re.compile(r"^\*\*\*\s*(?:Update|Add)\s+File:\s*(.+?)\s*$", re.MULTILINE)
SHA = re.compile(r"[a-fA-F0-9]{64}")


def obj(value):
    if isinstance(value, str):
        try:
            value = json.loads(value)
        except (ValueError, RecursionError):
            return {}
    return value if isinstance(value, dict) else {}


def fingerprint(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(",", ":")).encode()).hexdigest()[:24]


def underlying(tool, args):
    if tool == "tool_call" and isinstance(args, dict):
        calls = args.get("calls", args)
        if isinstance(calls, str):
            calls = json.loads(calls)
        if isinstance(calls, list) and len(calls) == 1:
            calls = calls[0]
        if isinstance(calls, dict) and isinstance(calls.get("name"), str):
            return calls["name"], obj(calls.get("arguments"))
    return tool, args


def area(name):
    if name == "image_generate" or name.startswith(("sprite_", "palette_", "graphics_", "tilemap_", "asset_")):
        return "artwork"
    if name.startswith(("emulator_", "rom_inspect", "playtest")):
        return "testing"
    if name in ("rom_build", "web_build", "c_check"):
        return "building"
    if name in ("patch", "write_file", "project_script", "music_compose") or name.startswith(
        ("component_", "actor_", "scene_", "trigger_", "script_", "collision_", "variable_", "dialogue_")
    ):
        return "implementation"
    return "other"


def component_source(path):
    for source, component in COMPONENT_ART_FILES.items():
        if path == source or path.endswith("/" + source):
            return component
    match = SOURCE.search(path)
    return match[1] if match and match[1] not in COMPONENT_ART_FILES.values() else None


def components(action, answer):
    if action == "search":
        return "discovered", answer.get("names") or obj(answer.get("matches")).keys()
    if action == "inspect":
        return "discovered", obj(answer.get("helpers")).keys() or [answer.get("name")]
    if action == "remove":
        return "removed", [answer.get("removed")]
    if action == "list":
        return "modified", [k for k, v in obj(answer.get("installed")).items() if "edited" in obj(v).values()]
    if action == "add":
        # A dependency already present appears in use, but has no newly copied files.
        added = answer.get("added") or []
        copied = {component_source(path) for path in added if isinstance(path, str)}
        return "installed", [k for k in obj(answer.get("use")) if k in copied]
    return None, []


def verdict(test):
    checks = test.get("checks")
    if test.get("ok") is not True or not isinstance(checks, list) or not checks:
        return None
    kept = [
        c
        for c in checks
        if isinstance(c, dict) and c.get("id") and not any(str(n).startswith("Not kept:") for n in c.get("notes") or [])
    ]
    if any(c.get("result") in ("failed", "error") for c in kept):
        return "failed"
    if len(kept) == len(checks) and all(c.get("result") == "passed" for c in kept):
        return "passed"
    return None


def digest(value):
    return value.lower() if isinstance(value, str) and SHA.fullmatch(value) else None


def writes(name, args, answer):
    if name == "project_script":
        return answer.get("changed") or []
    paths = [args.get("path")]
    if name == "patch" and isinstance(args.get("patch"), str):
        paths.extend(PATCH.findall(args["patch"]))
    return paths


def positive_tap(trial):
    return (
        trial.get("passed") is True
        and not trial.get("error")
        and trial.get("responded") == 1
        and trial.get("offsets") == 1
        and trial.get("missedOffsets") == []
        and not trial.get("inconclusiveOffsets")
    )


def proved_input(routes):
    """A passing .prove() replay changed a checked field when a single button was omitted."""
    rows = routes.get("results")
    if not isinstance(rows, list):
        return False
    for row in rows:
        if not isinstance(row, dict) or row.get("status") != "passed":
            continue
        checks = row.get("comparisons")
        if not isinstance(checks, list):
            continue
        for check in checks:
            if (
                isinstance(check, dict)
                and check.get("without") in ("a", "b", "up", "down", "left", "right", "start", "select")
                and isinstance(check.get("field"), str)
                and check["field"]
            ):
                return True
    return False


def evidence(name, args, answer, failed):
    data = obj(answer.get("structuredContent"))
    failed = bool(
        failed
        or answer.get("isError")
        or answer.get("error")
        or answer.get("status") == "error"
        or answer.get("ok") is False
        or answer.get("success") is False
        or data.get("success") is False
    )
    facts = {"area": area(name)}
    if name == "rom_build":
        rom = digest(obj(data.get("rom")).get("sha256"))
        facts["build"] = "failed" if failed else "built" if data.get("success") is True or rom else "unknown"
        if not failed and rom:
            facts["rom"] = rom
            if data.get("success") is True:
                routes = obj(data.get("routeChecks"))
                trial = obj(routes.get("quickCheck"))
                tap = args and obj(args.get("quickCheck")) and trial.get("status") == "passed" and positive_tap(trial)
                if tap or proved_input(routes):
                    facts["mechanic"] = rom
    if failed:
        return facts
    if name in ("rom_build", "playtest"):
        test = answer if name == "playtest" else obj(answer.get("playtest"))
        if result := verdict(test):
            facts.update(check=result, checked=digest(obj(test.get("rom")).get("sha256")))
    elif name == "emulator_replay":
        result = obj(data.get("verdict")).get("outcome")
        if result in ("passed", "failed") and args and args.get("expect"):
            facts.update(check=result, checked=digest(data.get("romSha256")))
    elif name == "emulator_run":
        if data.get("testOnly") or (args and "testStart" in args):
            # Clear the previous boot even if the temporary ROM happened to be byte-identical.
            return {**facts, "run": None}
        facts.update(run=digest(data.get("romSha256")))
        trial = obj(data.get("inputCheck"))
        if args and obj(args.get("tryInput")) and positive_tap(trial):
            facts["mechanic"] = facts["run"]
        if session := obj(data.get("recording")).get("sessionId"):
            facts["recording"] = fingerprint(session)
    elif name == "emulator_step" and not (data.get("advancedFrames") == 0 and "exploration" in data):
        route = obj(data.get("route"))
        if route.get("status") == "stopped" or data.get("unmet"):
            facts["miss"] = True
        elif (
            route.get("status") == "completed"
            and (route.get("asserted") is True or any(obj(s).get("expect") for s in (args or {}).get("route") or []))
            and (session := obj(data.get("recordingSpan")).get("sessionId"))
        ):
            facts["asserted"] = fingerprint(session)
    elif name == "present_game" and args is not None and not args.get("unfinished") and answer.get("ok") is True:
        if not (answer.get("missing") or answer.get("unfinished") or obj(answer.get("studio")).get("preview")):
            facts["presented"] = True
    elif name.startswith("component_") and answer.get("ok") is True:
        kind, names = components(name.removeprefix("component_"), answer)
        if kind:
            facts[kind] = [
                fingerprint(n)
                for n in names
                if isinstance(n, str) and (COMPONENT.fullmatch(n) or n in COMPONENT_ART_FILES.values())
            ][:48]
    elif name in ("write_file", "patch", "project_script"):
        paths = [p for p in writes(name, args or {}, answer) if isinstance(p, str)]
        if paths and all(
            "/art/" in "/" + p or "/assets/" in "/" + p or p.lower().endswith((".png", ".aseprite", ".gif", ".jpg"))
            for p in paths
        ):
            facts["area"] = "artwork"
        changed = {fingerprint(component) for p in paths if (component := component_source(p))}
        if changed:
            facts["writes"] = sorted(changed)[:48]
    return facts


def observe(tool, args, reply, failed=False, *, hermretro=False):
    """Missing arguments differ from an explicit empty object, especially for unfinished presentations."""
    tool, args = underlying(tool, args)
    if isinstance(reply, dict) and reply.get("_multimodal"):
        reply = reply.get("text_summary")
    text = reply if isinstance(reply, str) else json.dumps(reply, ensure_ascii=False) if reply is not None else None
    name = tool.removeprefix("chromatic_")
    answer = obj(reply)
    facts = evidence(name, args, answer, failed)
    if isinstance(args, dict) and name != "tool_call":
        # Estimate only visible arguments. Provider output also includes reasoning and prose.
        size = len(json.dumps(args, ensure_ascii=False, separators=(",", ":")))
        facts["argumentTokens"] = round(size / CHARS_PER_TOKEN)
        if hermretro and name in ("write_file", "patch"):
            facts["edit"] = edit_budget.group(writes(name, args, {}))
            path = args.get("path")
            if (
                name == "write_file"
                and isinstance(path, str)
                and path
                and not failed
                and not answer.get("error")
                and answer.get("verified", answer.get("success")) is True
            ):
                facts["written"] = fingerprint(path)
    if args is None or name == "tool_call":
        facts["partial"] = True
    if text is not None:
        facts["tokens"] = round(len(text) / CHARS_PER_TOKEN)
        if args is not None:
            facts["operation"] = fingerprint([tool, args, text])
    if name == "read_file" and args and isinstance(args.get("path"), str):
        facts["read"] = fingerprint(args["path"])
    return facts
