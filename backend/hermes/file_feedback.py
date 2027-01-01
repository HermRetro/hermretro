"""Shorten repeated tool results in one outgoing model request. The session keeps every original reply."""

from __future__ import annotations

import json
import re
from pathlib import Path

from .. import build, library
from ..system import engines
from . import scope, host, source_context, result_hints, play_results

_HUNK = re.compile(r"^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@", re.MULTILINE)


def after_edit(raw, session_id, conversation_id, *, script=False):
    """Add plan or script feedback only for verified changes in the active game."""
    if not isinstance(raw, str) or not any(
        name in raw for name in ("TEST-PLAN.md", "GAME-BRIEF.md", "FIRST-BUILD.md", ".py")
    ):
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
        extra = {}
        if (
            not script
            and engines.of(access.engine).game_plugins
            and len(files) == 1
            and isinstance(files[0], str)
            and files[0].endswith(".py")
            and library.workspace.allowed(access.root, access.engine, files[0])
        ):
            helper = str(Path(files[0]).relative_to(access.root))
            if helper.startswith(("scratch/", "art/")):
                extra["script"] = helper
        if (
            target in files
            and library.workspace.allowed(access.root, access.engine, str(path))
            and (recovery := build.pipeline.plan_edit(access.root))
        ):
            extra["playtest"] = recovery
        if (
            engines.of(access.engine).suggest_components
            and access.components
            and not access.child
            and not host.is_child(conversation_id)
            and (hint := library.brief_hint(access.root, files, script))
        ):
            extra["components"] = hint
        if extra:
            return json.dumps({**result, **extra}, separators=(",", ":"))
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
    path = data.get("resolvedPath", options["path"])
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
    short.pop("resolvedPath", None)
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
    path = data.get("resolvedPath", options["path"])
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


def _shorter(call, raw, seen, source, intent, files):
    if not call or not isinstance(raw, str):
        return raw
    name, options = call
    try:
        data = json.loads(raw)
        if not isinstance(data, dict) or data.get("success") is False:
            return raw
        if any(data.get(key) for key in ("error", "isError", "warning", "warnings")):
            return raw
        if name in _REFERENCES and not files:
            short = _reference(name, options, data, raw, seen)
        elif name == "chromatic_rom_build" and not files:
            short = _build(data)
        elif name == "chromatic_project_inspect":
            if not source.studio or options != {"summary": True}:
                return raw
            short = result_hints.studio_project(data, seen)
        elif name == "chromatic_project_create" and source.composed:
            short = None
        elif name == "chromatic_project_create":
            project = data.get("structuredContent")
            if (
                intent
                and options.get("template") == "c"
                and options.get("select") is True
                and isinstance(project, dict)
                and project.get("projectRoot")
                and project.get("format") == "c"
                and (hint := library.opening_hint(intent))
            ):
                return json.dumps({**data, "components": hint}, separators=(",", ":"))
            return raw
        elif name in result_hints.REFERENCES:
            short = result_hints.reference(name, options, data, raw, seen)
            if not short and name in ("tool_describe", "tool_search"):
                short = _reference(name, options, data, raw, seen)
        elif name in play_results.TOOLS:
            short = play_results.compact(name, options, data)
        elif name == "chromatic_rom_build":
            short = result_hints.built(options, data, source)
            if options.get("detail") != "full":
                short = _build(short or data) or short
                if source.studio and short:
                    short = result_hints.studio_build(short, seen)
            if short and isinstance(short.get("playtest"), dict):
                short["playtest"] = play_results.recordings(short["playtest"])
        elif name == "chromatic_playtest":
            short = None if options.get("detail") else play_results.recordings(data)
        elif name == "chromatic_project_script":
            if data.get("ok") is not True or "notice" in data:
                return raw
            tip = source.generated(data.get("changed"))
            short = {**data, "notice": tip} if tip else None
            if source.studio and options.get("script") == "assets/art/make.py":
                short = result_hints.studio_script(short or data, seen)
        elif name == "read_file":
            short = _read(options, data, raw, seen, source)
        else:
            seen.pop(data.get("resolvedPath", options["path"]), None)
            short = _edit(name, options, data, source)
        if source.composed and files and (tip := source_context.mechanic(name, options, data, intent, seen)):
            return json.dumps({**(short or data), "components": tip}, separators=(",", ":"))
        if short:
            compact = json.dumps(short, ensure_ascii=False, separators=(",", ":"))
            if len(compact) < len(raw) or "notice" in short and "notice" not in data:
                return compact
    except (ValueError, TypeError, RecursionError):
        pass
    return raw


_AUTHORING = (
    {
        "chromatic_project_create",
        "chromatic_project_inspect",
        "chromatic_rom_build",
        "chromatic_project_script",
        "chromatic_playtest",
    }
    | result_hints.REFERENCES
    | play_results.TOOLS
)


def _call(function, files):
    name = function.get("name")
    if not isinstance(name, str) or (
        name not in ("read_file", "patch", "write_file", "tool_call") and name not in _AUTHORING
    ):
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
    if not isinstance(name, str):
        return None
    if isinstance(args, dict) and name in _AUTHORING and (files or name in (*_REFERENCES, "chromatic_rom_build")):
        return name, args
    if (
        files
        and name in ("read_file", "patch", "write_file")
        and isinstance(args, dict)
        and isinstance(args.get("path"), str)
    ):
        return name, args
    return None


def _user_text(content):
    # Native user messages can also contain tool results. Only use the user's own text.
    if isinstance(content, str):
        yield content
    elif isinstance(content, list):
        for block in content:
            if not isinstance(block, dict) or block.get("type") not in ("text", "input_text"):
                continue
            if isinstance(text := block.get("text"), str):
                yield text


def _build_with_images(call, blocks):
    """Hermes can attach a sequence of screenshots after the build's JSON text."""
    return (
        call
        and call[0] == "chromatic_rom_build"
        and blocks[0].get("type") in ("text", "input_text")
        and all(
            isinstance(block, dict) and block.get("type") in ("image", "input_image", "image_url")
            for block in blocks[1:]
        )
    )


def compact(messages: list, *, files=True, components=False, studio=False, composed=False) -> list:
    """Match calls to results in chat, Responses and native content-block formats. Never cache across requests."""
    intent = ""
    calls = {}
    seen = {}
    source = source_context.SourceContext(hints=files, studio=studio, composed=composed)

    def remember(identifier, function):
        if isinstance(identifier, str) and identifier and isinstance(function, dict):
            calls[identifier] = _call(function, files)

    def shorten(item, identifier, field):
        if not isinstance(identifier, str) or item.get("is_error"):
            return item
        call = calls.pop(identifier, None)
        if call and call[0] == "chromatic_rom_build":
            source.offered = True
        raw = item.get(field)
        if isinstance(raw, list) and raw and isinstance(raw[0], dict):
            block = raw[0]
            single = len(raw) == 1 and block.get("type") == "text"
            if not single and not (files and studio and _build_with_images(call, raw)):
                return item
            text = _shorter(call, block.get("text"), seen, source, intent, files)
            return item if text is block.get("text") else {**item, field: [{**block, "text": text}, *raw[1:]]}
        result = _shorter(call, raw, seen, source, intent, files)
        return item if result is raw else {**item, field: result}

    def message(item):
        nonlocal intent
        if not isinstance(item, dict):
            return item
        if components and item.get("role") == "user":
            # Tool-result-only user blocks do not replace the request. An edit
            # in a later turn should have its own suggestion even after a long brief.
            parts = list(_user_text(item.get("content")))
            if composed and parts:
                intent = ""
            for text in parts:
                intent = (intent + " " + text[:4096])[:4096]
                if len(intent) == 4096:
                    break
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
