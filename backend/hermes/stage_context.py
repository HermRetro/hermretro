"""Shorten the work behind settled Guided cards in one outgoing model request. The session keeps every original."""

from __future__ import annotations

import json

_CARD = "chromatic_plan_review"
_KEPT = {"skill_view", "tool_describe", "tool_search", "chromatic_plan_ask", _CARD}
_CLEARED = "[Cleared: this stage is settled. Run it again if needed, or read the file with another limit.]"
_LONG = 160
_IMAGE = 9000


def _parts(item):
    content = item.get("content")
    return [part for part in content if isinstance(part, dict)] if isinstance(content, list) else []


def _calls(item):
    """The tool calls in a chat, Responses or native message as (id, call)."""
    if item.get("type") == "function_call":
        yield item.get("call_id"), item
    for call in item.get("tool_calls") or []:
        yield call.get("id"), call.get("function") or {}
    for part in _parts(item):
        if part.get("type") == "tool_use":
            yield part.get("id"), part


def _arguments(call):
    raw = call.get("arguments", call.get("input"))
    try:
        return json.loads(raw) if isinstance(raw, str) else raw
    except ValueError:
        return None


def _target(call):
    """A deferred tool arrives wrapped in tool_call."""
    name, arguments = call.get("name"), _arguments(call)
    if name == "tool_call" and isinstance(arguments, dict):
        calls = arguments.get("calls")
        if isinstance(calls, list) and calls and isinstance(calls[0], dict):
            return calls[0].get("name"), calls[0].get("arguments")
    return name, arguments


def _said(item):
    parts = _parts(item)
    return item.get("role") == "user" and (not parts or any(part.get("type") != "tool_result" for part in parts))


def _answered(messages, settled):
    """The last card of each settled stage and the reply it got, as positions in order."""
    cards = {}
    for index, item in enumerate(messages):
        for _, call in _calls(item):
            name, arguments = _target(call)
            if name == _CARD and isinstance(arguments, dict) and arguments.get("stage") in settled:
                cards[arguments["stage"]] = index
    replies = [index for index, item in enumerate(messages) if _said(item)]
    for card in sorted(cards.values()):
        reply = next((index for index in replies if index > card), None)
        if reply is not None:
            yield card, reply


def _size(value):
    """About how many characters the model reads. A picture costs the same whatever its file."""
    if isinstance(value, str):
        return _IMAGE if value.startswith("data:image/") else len(value)
    if isinstance(value, list):
        return sum(map(_size, value))
    if isinstance(value, dict):
        return _IMAGE if value.get("type") == "image" else sum(map(_size, value.values()))
    return 0


def _short(value):
    if isinstance(value, str):
        return value if len(value) <= _LONG else value[:_LONG] + "...[truncated]"
    if isinstance(value, list):
        return [_short(item) for item in value]
    if isinstance(value, dict):
        return {key: _short(item) for key, item in value.items()}
    return value


def _short_call(call):
    arguments = _arguments(call)
    if _target(call)[0] in _KEPT or not isinstance(arguments, dict):
        return call
    if "input" in call:
        return {**call, "input": _short(arguments)}
    return {**call, "arguments": json.dumps(_short(arguments), ensure_ascii=False)}


def _shorten(item, kept):
    def reply(result, identifier, field):
        return result if result.get(identifier) in kept else {**result, field: _CLEARED}

    def part(value):
        kind = value.get("type") if isinstance(value, dict) else None
        if kind == "tool_result":
            return reply(value, "tool_use_id", "content")
        return _short_call(value) if kind == "tool_use" else value

    if item.get("type") == "function_call":
        return _short_call(item)
    if item.get("type") == "function_call_output":
        return reply(item, "call_id", "output")
    if item.get("role") == "tool":
        return reply(item, "tool_call_id", "content")
    if item.get("role") not in ("assistant", "user"):
        return item
    short = {key: value for key, value in item.items() if key != "reasoning_details"}
    if item.get("tool_calls"):
        short["tool_calls"] = [{**call, "function": _short_call(call["function"])} for call in item["tool_calls"]]
    if isinstance(item.get("content"), list):
        thoughts = ("thinking", "redacted_thinking")
        short["content"] = [part(value) for value in item["content"] if value.get("type") not in thoughts]
    return short


def _cleared(messages, card):
    kept = {identifier for item in messages[:card] for identifier, call in _calls(item) if _target(call)[0] in _KEPT}
    return [_shorten(item, kept) for item in messages[:card]] + messages[card:]


def trim(messages: list, stages: dict, shorten=None) -> list:
    """A change makes the provider read the conversation again without its cache, so change only when a settled stage
    frees half as much as that. The choice uses nothing after the reply, so later requests repeat it. ``shorten`` is
    what the request goes through next, so text it removes anyway is no saving."""
    if not all(isinstance(item, dict) for item in messages):
        return messages
    start = next((index for index, item in enumerate(messages) if item.get("role") != "system"), 0)

    def read(candidate, reply):
        return _size((shorten(candidate[:reply]) if shorten else candidate[:reply])[start:])

    sent = messages
    for card, reply in _answered(messages, {*stages["approved"], *stages["delegated"]} - {"brief"}):
        shorter = _cleared(messages, card)
        resent = read(shorter, reply)
        if (read(sent, reply) - resent) * 2 >= resent:
            sent = shorter
    return sent
