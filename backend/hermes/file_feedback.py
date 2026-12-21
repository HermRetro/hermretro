"""Shorten repeated tool results in one outgoing model request. The session keeps every original reply."""

from __future__ import annotations

import json
import re

from .. import build, library
from ..system import engines
from . import scope, host, source_context

_HUNK = re.compile(r"^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@", re.MULTILINE)


def after_edit(raw, session_id, conversation_id, *, script=False):
    """Check only the actual plan of the active game, after a successful file tool."""
    if not isinstance(raw, str) or "TEST-PLAN.md" not in raw:
        return raw
    try:
        result = json.loads(raw)
        if not isinstance(result, dict) or result.get("error") or result.get("success") is False:
            return raw
        files = result.get("changed" if script else "files_modified")
        if not isinstance(files, list) or host.is_child(session_id):
            return raw
        access = scope.current(session_id, conversation_id)
        if not access.root or not access.engine or access.native_chat:
            return raw
        path = access.root / "docs/game/TEST-PLAN.md"
        target = str(path.relative_to(access.root)) if script else str(path)
        if target not in files or not library.workspace.allowed(access.root, access.engine, str(path)):
            return raw
        if recovery := build.pipeline.plan_edit(access.root):
            return json.dumps({**result, "playtest": recovery}, separators=(",", ":"))
    except Exception:
        # The edit already ran. Never lose the result or retry it for optional feedback.
        host.logger.debug("Could not check plan changes", exc_info=True)
    return raw


def _patch(data: dict) -> dict | None:
    diff = data.get("diff")
    if data.get("success") is not True or not isinstance(diff, str):
        return None
    locations = _HUNK.findall(diff)
    if not locations or not diff.startswith("--- ") or diff.count("\n+++ ") != 1:
        return None
    summary = {k: v for k, v in data.items() if k != "diff"}
    summary["changes"] = {"hunks": len(locations), "startLines": [int(line) for line in locations[:8]]}
    return summary


def _edit(name, options, data, source):
    path = options["path"]
    if data.get("files_modified") != [path]:
        return None
    if name == "patch":
        short = _patch(data)
        if not short:
            return None
        text = "\n".join(line[1:] for line in data["diff"].splitlines() if line.startswith("+"))
    else:
        text = options.get("content")
        if data.get("verified") is not True or not isinstance(text, str):
            return None
        short = dict(data)
    if short.get("resolved_path") == path:
        del short["resolved_path"]
    # The exact path is visible in the corresponding call.
    short.pop("files_modified")
    short["modified"] = True
    tip = source.edit(path, text, written=name == "write_file")
    if tip:
        short.setdefault("notice", tip)
    return short


def _read(options, data, raw, seen, source):
    if (
        not isinstance(data.get("content"), str)
        or data.get("is_image")
        or data.get("is_binary")
        or data.get("not_found")
    ):
        return None
    path = options["path"]
    # Only the most recent version may stand in for a repeated read. A revert must remain visible.
    previous = seen.get(path)
    seen[path] = (options, raw)
    content = source.reuse(path, data["content"])
    # Explicit small windows always give the agent the original lines on demand.
    if isinstance(options.get("limit"), int) and 0 < options["limit"] <= 16:
        return None
    if content != data["content"]:
        return {**data, "content": content}
    if previous == (options, raw) and len(raw) >= 400 and not data.get("truncated"):
        return {"unchanged": "Identical to the earlier read of this path and range in this context."}
    return None


_REFERENCES = ("tool_describe", "tool_search", "skill_view")
_FILES = ("read_file", "patch", "write_file")


def _reference(name, options, data, raw, seen):
    """Only refer to a complete copy already sent in this same request."""
    if name == "skill_view":
        if data.get("success") is not True or not isinstance(data.get("content"), str):
            return None
        key = ("guide", json.dumps(options, sort_keys=True))
        previous = seen.get(key)
        seen[key] = raw
        if previous == raw:
            return {"unchanged": "Same guide and page as above in this context."}
        return None
    tools = data.get("tools")
    if not isinstance(tools, dict):
        return None
    answer = dict(tools)
    for tool, schema in tools.items():
        if not isinstance(schema, dict) or schema.get("error"):
            continue
        key = ("schema", tool)
        encoded = json.dumps(schema, separators=(",", ":"))
        if seen.get(key) == encoded and len(encoded) >= 400:
            answer[tool] = {"unchanged": "Same schema as above in this context."}
        seen[key] = encoded
    return {**data, "tools": answer}


def _build(data):
    # Keep every diagnostic, log path and non-progress line, including warnings on successful builds.
    result = data.get("structuredContent")
    if not isinstance(result, dict) or result.get("success") is not True or not result.get("logPath"):
        return None
    output = result.get("stdout")
    if not isinstance(output, str):
        return None
    lines = output.splitlines(keepends=True)
    kept = [line for line in lines if not re.fullmatch(r"Compiling: [\w./-]+\.[cs]\r?\n?", line)]
    if len(kept) < len(lines):
        return {
            **data,
            "structuredContent": {**result, "stdout": "".join(kept), "compileLinesHidden": len(lines) - len(kept)},
        }
    return None


def _shorter(call, raw, seen, source):
    if not call or not isinstance(raw, str):
        return raw
    name, options = call
    try:
        data = json.loads(raw)
        if not isinstance(data, dict) or data.get("success") is False:
            return raw
        if any(data.get(key) for key in ("error", "isError", "warning", "warnings")):
            return raw
        if name in _REFERENCES:
            short = _reference(name, options, data, raw, seen)
        elif name == "chromatic_rom_build":
            short = _build(data)
        elif name == "read_file":
            short = _read(options, data, raw, seen, source)
        else:
            seen.pop(options["path"], None)
            short = _edit(name, options, data, source)
        if short:
            compact = json.dumps(short, ensure_ascii=False, separators=(",", ":"))
            if len(compact) < len(raw) or short.get("notice") in (source_context.EARLY_BUILD, source_context.REUSE):
                return compact
    except (ValueError, TypeError, RecursionError):
        pass
    return raw


def _call(function, engine):
    name = function.get("name")
    if name not in (*_FILES, *_REFERENCES, "chromatic_rom_build", "tool_call"):
        return None
    args = function.get("arguments", function.get("input", {}))
    if isinstance(args, str):
        try:
            args = json.loads(args)
        except (ValueError, RecursionError):
            return None
    if name == "tool_call" and isinstance(args, dict):
        calls = args.get("calls")
        if not isinstance(calls, list) or len(calls) != 1 or not isinstance(calls[0], dict):
            return None
        name, args = calls[0].get("name"), calls[0].get("arguments", {})
    if name == "chromatic_rom_build":
        return name, {}
    if name in _REFERENCES and isinstance(args, dict):
        return name, args
    if engine != engines.SCRATCH and name in _FILES and isinstance(args, dict) and isinstance(args.get("path"), str):
        return name, args
    return None


def compact(messages: list, *, engine=engines.HERMRETRO) -> list:
    """Match calls to results in chat, Responses and native content-block formats. Never cache across requests."""
    calls = {}
    seen = {}
    source = source_context.SourceContext(hints=engine == engines.HERMRETRO)

    def remember(identifier, function):
        if isinstance(identifier, str) and identifier and isinstance(function, dict):
            calls[identifier] = _call(function, engine)

    def shorten(item, identifier, field):
        if not isinstance(identifier, str) or item.get("is_error"):
            return item
        call = calls.pop(identifier, None)
        if call and call[0] == "chromatic_rom_build":
            source.offered = True
        raw = item.get(field)
        if isinstance(raw, list) and len(raw) == 1 and isinstance(raw[0], dict) and raw[0].get("type") == "text":
            block = raw[0]
            text = _shorter(call, block.get("text"), seen, source)
            return item if text is block.get("text") else {**item, field: [{**block, "text": text}]}
        result = _shorter(call, raw, seen, source)
        return item if result is raw else {**item, field: result}

    def message(item):
        if not isinstance(item, dict):
            return item
        if item.get("type") == "function_call":
            remember(item.get("call_id"), item)
        elif item.get("type") == "function_call_output":
            return shorten(item, item.get("call_id"), "output")
        elif item.get("role") == "tool":
            return shorten(item, item.get("tool_call_id"), "content")
        elif item.get("role") == "assistant" and isinstance(item.get("tool_calls"), list):
            for call in item["tool_calls"]:
                if isinstance(call, dict):
                    remember(call.get("id"), call.get("function"))
        if isinstance(item.get("content"), list):
            parts = []
            for part in item["content"]:
                if isinstance(part, dict):
                    if item.get("role") == "assistant" and part.get("type") == "tool_use":
                        remember(part.get("id"), part)
                    elif item.get("role") == "user" and part.get("type") == "tool_result":
                        part = shorten(part, part.get("tool_use_id"), "content")
                parts.append(part)
            return {**item, "content": parts}
        return item

    return [message(item) for item in messages]
