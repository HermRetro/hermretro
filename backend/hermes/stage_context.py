"""Shorten a Guided chat's settled stages and archived playtests in one outgoing model request. The session keeps every
original."""

from __future__ import annotations

import json

from . import design_cues, iteration

_CARD = "chromatic_plan_review"
_ASK = "chromatic_plan_ask"
_KEPT = {"skill_view", "tool_describe", "tool_search", _ASK, _CARD}
_CLEARED = "[Cleared: this stage is settled. Run it again if needed, or read the file with another limit.]"
_LONG = 160
_IMAGE = 9000
# How Hermes ends a reply once it has archived the whole of it and taken out its pictures.
_ARCHIVED = "full result: "
# What a ModRetro playtest reply says about its pictures and its recording file, beside where they are.
_ABOUT_PICTURES = {"contactSheet", "height", "rgbaSha256", "sha256", "width"}
_ABOUT_RECORDING = {"clock", "execution", "fromPrefixPin", "prefixPin", "recording", "runtime"}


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
    except (ValueError, RecursionError):
        return None


def _target(call):
    name = call.get("name")
    # Only reviews and wrapped calls need parsing to identify settled cards.
    return _inner(name, _arguments(call)) if name in (_CARD, "tool_call") else (name, None)


def _inner(name, arguments):
    """A deferred tool arrives wrapped in tool_call."""
    if name == "tool_call" and isinstance(arguments, dict):
        calls = arguments.get("calls")
        if isinstance(calls, list) and calls and isinstance(calls[0], dict):
            return calls[0].get("name"), calls[0].get("arguments")
    return name, arguments


def _said(item):
    parts = _parts(item)
    return item.get("role") == "user" and (not parts or any(part.get("type") != "tool_result" for part in parts))


def _work(call):
    name = call.get("name")
    if name == "tool_call":
        args = _arguments(call)
        calls = args.get("calls") if isinstance(args, dict) else None
        if isinstance(calls, list):
            for wrapped in calls:
                if isinstance(wrapped, dict) and design_cues.relevant(wrapped.get("name")):
                    return wrapped
        return None
    return call if design_cues.relevant(name) else None


def _failed(result):
    return result.get("error") or result.get("isError") or result.get("ok") is False or result.get("success") is False


def _success(item, field):
    value = item.get(field)
    if item.get("is_error") or not value or value == _CLEARED:
        return None
    if isinstance(value, list):
        value = next((v.get("text") for v in value if isinstance(v, dict) and v.get("type") == "text"), "")
    if not isinstance(value, str) or not value or value.lstrip()[:6].lower().startswith(("error", "failed")):
        return None
    if not value.lstrip().startswith("{"):
        return {}
    # Resumed Hermes turns can keep one marker per image after the JSON.
    if value.endswith("[screenshot]"):
        content, *markers = value.split("\n[screenshot]")
        if not any(markers):
            value = content
    try:
        result = json.loads(value)
    except (ValueError, RecursionError):
        return None
    if _failed(result):
        return None
    structured = result.get("structuredContent")
    if isinstance(structured, dict):
        return None if _failed(structured) else structured
    return result


def decision_cues(messages, stages):
    """Anchor short advice to the work that inspired it. No timers or model calls.

    Replaying the same results keeps the prefix stable within a turn. Only the outgoing
    copy changes, and no game data or generated pictures are added to the request.
    """
    if (
        stages.get("held")
        or stages.get("finish")
        or stages.get("closed")
        or not (stages.get("live") or "brief" in stages.get("approved", ()))
    ):
        return messages
    if not all(isinstance(item, dict) for item in messages):
        return messages
    cues = design_cues.DesignCues(stages)
    start = next((i + 1 for i in reversed(range(len(messages))) if _said(messages[i])), 0)
    calls = {}
    sent = messages

    def decorate(item, identifier, field):
        call = calls.pop(item.get(identifier), None)
        if not call or not cues.wants_result(call["name"]) or (result := _success(item, field)) is None:
            return item
        args = _arguments(call) if design_cues.needs_arguments(call["name"], result) else None
        hint = cues.notice(call["name"], args if isinstance(args, dict) else {}, result)
        return iteration.annotate(item, field, hint, "guided") if hint else item

    for index in range(start, len(messages)):
        item = messages[index]
        for ident, call in _calls(item):
            if ident and (work := _work(call)):
                calls[ident] = work
        if item.get("role") == "tool":
            result = decorate(item, "tool_call_id", "content")
        elif item.get("type") == "function_call_output":
            result = decorate(item, "call_id", "output")
        elif item.get("role") == "user" and isinstance(item.get("content"), list):
            parts = item["content"]
            updated = [
                decorate(part, "tool_use_id", "content")
                if isinstance(part, dict) and part.get("type") == "tool_result"
                else part
                for part in parts
            ]
            result = {**item, "content": updated} if updated != parts else item
        else:
            continue
        if result is not item:
            if sent is messages:
                sent = messages.copy()
            sent[index] = result
    return sent


def _answered(messages, settled, pending, picked):
    """The last settled card of each kind. Advice on a repeat review is not an answer."""
    cards = {}
    for index, item in enumerate(messages):
        for _, call in _calls(item):
            name, arguments = _target(call)
            if name == _CARD and isinstance(arguments, dict) and arguments.get("stage") in settled:
                cards.setdefault(arguments["stage"], []).append(index)
            elif name == _ASK and picked:
                args = arguments or _arguments(call)
                topics = args.get("topics") if isinstance(args, dict) else None
                if (
                    isinstance(topics, list)
                    and len(topics) == 1
                    and isinstance(topics[0], str)
                    and topics[0].casefold() in picked
                ):
                    # Include the settled recipes in the compacted prefix. The next turn retains
                    # the selected assets, the choice labels and the player's exact answer.
                    cards.setdefault(_ASK, []).append(index + 1)
    if pending in cards:
        cards[pending].pop()
    replies = [index for index, item in enumerate(messages) if _said(item)]
    for card in sorted(indices[-1] for indices in cards.values() if indices):
        reply = next((index for index in replies if index > card), None)
        if reply is not None:
            yield card, reply


def _size(value):
    """About how many characters the model reads. A picture costs the same whatever its file, and ``reasoning_details``
    can hold a provider's own copies of the message."""
    if isinstance(value, str):
        return _IMAGE if value.startswith("data:image/") else len(value)
    if isinstance(value, list):
        return sum(map(_size, value))
    if isinstance(value, dict):
        if value.get("type") == "image":
            return _IMAGE
        return sum(_size(item) for key, item in value.items() if key != "reasoning_details")
    return 0


def _short(value):
    if isinstance(value, str):
        return value if len(value) <= _LONG else value[:_LONG] + "...[truncated]"
    if isinstance(value, list):
        return [_short(item) for item in value]
    if isinstance(value, dict):
        return {key: _short(item) for key, item in value.items()}
    return value


def _past_drawings(arguments):
    """At a settled review's cache check, omit drawings already kept by Guided."""
    if isinstance(arguments.get("repair"), list):
        return {"repair": "[previews archived]"}
    bases, choices = arguments.get("bases"), arguments.get("choices")
    if not isinstance(bases, list) or not isinstance(choices, list) or len(bases) != len(choices):
        return arguments

    def compact(text, marker, unit="pixels"):
        if not isinstance(text, str):
            return text
        label, sep, pixels = text.rpartition(marker)
        if not sep or len(pixels) < 64 or "/" not in pixels:
            return text
        return f"{label}{sep}[{pixels.index('/')}×{pixels.count('/') + 1} {unit} archived]"

    specs, groups = bases.copy(), choices.copy()
    for i, base in enumerate(bases):
        if isinstance(base, str) and base.startswith("ink:"):
            specs[i] = compact(base, ":")
        if isinstance(base, str) and base.startswith(("colors:", "tiles:")) and isinstance(choices[i], list):
            unit = "tiles" if base.startswith("tiles:") else "pixels"
            groups[i] = [compact(value, "|", unit) for value in choices[i]]
        if isinstance(base, str) and base.startswith("scene:") and isinstance(choices[i], list):
            specs[i] = base.split(maxsplit=1)[0]
            groups[i] = [
                "|".join(value.split("|", 2)[:2]) if isinstance(value, str) and value.count("|") >= 2 else value
                for value in choices[i]
            ]
    if specs == bases and groups == choices:
        return arguments
    return {**arguments, "bases": specs, "choices": groups}


def _short_call(call):
    arguments = _arguments(call)
    if not isinstance(arguments, dict):
        return call
    name, fields = _inner(call.get("name"), arguments)
    if name == _ASK and isinstance(fields, dict):
        shorter = _past_drawings(fields)
        if shorter is fields:
            return call
        if fields is not arguments:
            first, *rest = arguments["calls"]
            shorter = {**arguments, "calls": [{**first, "arguments": shorter}, *rest]}
    elif name in _KEPT:
        return call
    else:
        shorter = _short(arguments)
    if "input" in call:
        return {**call, "input": shorter}
    return {**call, "arguments": json.dumps(shorter, ensure_ascii=False)}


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
    pending = stages.get("shown") if stages.get("held") else None
    settled = {*stages["approved"], *stages["delegated"]}
    # A saved draft already lives in art/guided/. Retire large opening grids at the brief
    # handoff when the tool catalog changes, even if there will be no later visual review.
    if not any((row.get("asset") or "").endswith(".png") for row in stages.get("decisions", [])):
        settled.discard("brief")
    picked = set()
    if stages.get("live"):
        picked = {row["subject"].casefold() for row in stages.get("decisions", []) if row.get("subject")}
        picked.difference_update(s.casefold() for s in stages.get("subjects", []))
    for card, reply in _answered(messages, settled, pending, picked):
        shorter = _cleared(messages, card)
        resent = read(shorter, reply)
        if (read(sent, reply) - resent) * 2 >= resent:
            sent = shorter
    return sent


def _without(value, keys):
    if isinstance(value, list):
        return [_without(item, keys) for item in value]
    if isinstance(value, dict):
        return {key: _without(item, keys) for key, item in value.items() if key not in keys}
    return value


def _playtest(parts):
    """An archived ModRetro playtest reply with its frames, buttons, picture files and place in the recording."""
    if not isinstance(parts, list) or not all(isinstance(part, dict) for part in parts):
        return parts
    if len(parts) < 2 or not str(parts[-1].get("text")).startswith(_ARCHIVED):
        return parts
    try:
        reply = json.loads(parts[0].get("text") or "")
        played = reply["structuredContent"]
        if played["genuineEmulatorFrames"] is not True:
            return parts
    except (ValueError, TypeError, KeyError):
        return parts
    short = {**reply, "structuredContent": _without(played, _ABOUT_PICTURES | _ABOUT_RECORDING)}
    return [{**parts[0], "text": json.dumps(short, ensure_ascii=False, separators=(",", ":"))}, *parts[1:]]


def _archived(item):
    if not isinstance(item, dict):
        return item
    if item.get("type") == "function_call_output":
        return {**item, "output": _playtest(item.get("output"))}
    if item.get("role") == "tool" or item.get("type") == "tool_result":
        return {**item, "content": _playtest(item.get("content"))}
    if item.get("role") == "user" and isinstance(item.get("content"), list):
        return {**item, "content": [_archived(part) for part in item["content"]]}
    return item


def shorten_playtests(messages: list) -> list:
    """The agent reads each reply as ModRetro wrote it. Hermes archives old ones only while it rewrites the chat, when
    the provider has to read it all again anyway, so shortening those costs nothing."""
    return [_archived(item) for item in messages]
