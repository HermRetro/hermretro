"""Shorten file results in one outgoing model request. The session keeps every original reply."""

from __future__ import annotations

import json
import re

_HUNK = re.compile(r"^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@", re.MULTILINE)


def _patch(data: dict) -> dict | None:
    diff = data.get("diff")
    if data.get("success") is not True or not isinstance(diff, str) or data.get("warning"):
        return None
    files = data.get("files_modified")
    if not isinstance(files, list) or len(files) != 1 or not isinstance(files[0], str):
        return None
    locations = _HUNK.findall(diff)
    if not locations or not diff.startswith("--- ") or diff.count("\n+++ ") != 1:
        return None
    summary = {k: v for k, v in data.items() if k != "diff"}
    if summary.get("resolved_path") == files[0]:
        del summary["resolved_path"]
    summary["changes"] = {"hunks": len(locations), "startLines": [int(line) for line in locations[:8]]}
    return summary


def _shorter(call, raw, seen):
    if not call or not isinstance(raw, str) or len(raw) < 400:
        return raw
    name, args = call
    try:
        data = json.loads(raw)
        if not isinstance(data, dict) or data.get("error"):
            return raw
        if name == "patch":
            short = _patch(data)
        else:
            options = json.loads(args) if isinstance(args, str) else args
            if not isinstance(options, dict) or not isinstance(options.get("path"), str):
                return raw
            if (
                not isinstance(data.get("content"), str)
                or data.get("is_image")
                or data.get("is_binary")
                or data.get("not_found")
            ):
                return raw
            # Match the entire response and arguments, including the path, range and truncation notices.
            key = (json.dumps(options, sort_keys=True), raw)
            if key not in seen:
                seen.add(key)
                return raw
            short = {"unchanged": "Identical to the earlier read of this path and range in this context."}
        if short:
            compact = json.dumps(short, ensure_ascii=False, separators=(",", ":"))
            if len(compact) < len(raw):
                return compact
    except (ValueError, TypeError, RecursionError):
        pass
    return raw


def compact(messages: list) -> list:
    """Match calls to results in chat, Responses and native content-block formats. Never cache across requests."""
    calls = {}
    seen = set()

    def remember(identifier, function):
        if isinstance(identifier, str) and identifier and isinstance(function, dict):
            name = function.get("name")
            if name in ("read_file", "patch"):
                calls[identifier] = (name, function.get("arguments", function.get("input")))
            else:
                calls.pop(identifier, None)

    def shorten(item, identifier, field):
        if not isinstance(identifier, str) or item.get("is_error"):
            return item
        call = calls.pop(identifier, None)
        raw = item.get(field)
        result = _shorter(call, raw, seen)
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
