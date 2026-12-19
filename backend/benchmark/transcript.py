from __future__ import annotations

import json
import re
from collections import Counter

from ..runs import batches, store

MAX_PART = 2_000
MAX_SHOWN = 8_000
MIN_MEMBER = 1_000
MAX_WORDS = 20_000
MAX_ANSWER = 256_000
CALL = re.compile(r"(-?\d{1,6}):(.{1,200})", re.DOTALL)
WORDS = ("reasoning", "reasoning_content", "reasoning_details", "content")
KEPT = (
    "role",
    "content",
    "tool_calls",
    "tool_call_id",
    "name",
    "tool_name",
    "reasoning",
    "reasoning_content",
    "reasoning_details",
    "timestamp",
)


def _size(value) -> int:
    return len(json.dumps(value, ensure_ascii=False))


def _text(text: str, room: int, longest: int) -> tuple[str, int]:
    prefix = min(longest, room)
    out = text if len(text) <= prefix else text[:prefix] + "…"
    size = _size(out)
    if size <= room:
        return out, size
    # Find the longest prefix that fits after JSON quoting and escaping.
    low, high = 0, min(prefix, len(text))
    while low < high:
        mid = (low + high + 1) // 2
        if _size(text[:mid] + "…") <= room:
            low = mid
        else:
            high = mid - 1
    out = text[:low] + "…"
    return out, _size(out)


def _preview_sized(value, room: int, longest: int = MAX_PART, *, member: bool = False) -> tuple[object, int]:
    if isinstance(value, str):
        parsed = None
        if len(value) > longest:
            try:
                parsed = json.loads(value)
            except ValueError:
                pass
        if isinstance(parsed, dict | list):
            budget = room
            while budget >= 2:
                shown, _ = _preview_sized(parsed, budget, longest)
                if shown == parsed and len(value) <= room and _size(value) <= room:
                    return value, _size(value)
                out = json.dumps(shown, ensure_ascii=False)
                size = _size(out)
                if size <= room:
                    return out, size
                budget = min(budget * 9 // 10, budget * room // size)
        return _text(value, room, longest)
    if not isinstance(value, dict | list):
        return value, _size(value)
    mapping = isinstance(value, dict)
    shown = {} if mapping else []
    used = 2  # braces or brackets
    # The reader needs the discriminator even if a large text field came first.
    if mapping and "type" in value:
        value = {"type": value["type"], **value}
    for key, item in value.items() if mapping else enumerate(value):
        overhead = (2 if shown else 0) + (_size(key) + 2 if mapping else 0)
        available = room - used - overhead
        if available <= 0:
            break
        # A wrapped call keeps its first argument even if escaping puts it a little
        # over the per-member allowance. Later members each get their own allowance.
        if member and not shown and isinstance(item, str) and len(item) <= min(available, longest):
            part, size = item, _size(item)
        else:
            part, size = _preview_sized(item, available, longest)
        if size > available and not (member and not shown):
            break
        if mapping:
            shown[key] = part
        else:
            shown.append(part)
        used += overhead + size
    return shown, used


def _preview(value, room: int, longest: int = MAX_PART):
    return _preview_sized(value, room, longest)[0]


def _calls(message: dict) -> list[dict]:
    calls = message.get("tool_calls") if message.get("role") == "assistant" else None
    return [call for call in calls if isinstance(call, dict)] if isinstance(calls, list) else []


def _walk(messages: list[dict]) -> list[tuple[dict, list[tuple[str, dict]], str | None]]:
    seen: Counter = Counter()
    walked = []
    for message in messages:
        calls = []
        for call in _calls(message):
            calls.append((f"{seen[call.get('id')]}:{call.get('id')}", call))
            seen[call.get("id")] += 1
        answered = message.get("tool_call_id") if message.get("role") == "tool" else None
        walked.append((message, calls, None if answered is None else f"{seen[answered] - 1}:{answered}"))
    return walked


def _json(value):
    if not isinstance(value, str):
        return value
    try:
        return json.loads(value)
    except ValueError:
        return None


def _members(calls: list) -> tuple[list, list[int]]:
    shown, cut, room = [], [], MAX_SHOWN
    for place, call in enumerate(calls):
        if isinstance(call, dict) and "arguments" in call:
            whole = _json(call["arguments"])
            whole = whole if isinstance(whole, dict | list) else call["arguments"]
            part, size = _preview_sized(whole, max(room, MIN_MEMBER), member=True)
            room -= size
            if part != whole:
                cut.append(place)
            call = {**call, "arguments": part}
        shown.append(call)
    return shown, cut


def _arguments(function: dict) -> tuple[object, list[int]]:
    whole = function["arguments"]
    wrapper = _json(whole) if function.get("name") == "tool_call" else None
    calls = _json(wrapper.get("calls")) if isinstance(wrapper, dict) else None
    if isinstance(calls, list):
        members = calls
    elif isinstance(calls, dict):
        members = [calls]
    elif isinstance(wrapper, dict) and wrapper.get("name"):
        members = [wrapper]
    else:
        return _preview(whole, MAX_SHOWN), []
    shown, cut = _members(members)
    if not cut:
        return whole, cut
    if isinstance(calls, list):
        return {**wrapper, "calls": shown}, cut
    return ({**wrapper, "calls": shown[0]} if isinstance(calls, dict) else shown[0]), cut


def _sent(call: dict, name: str, cut: dict) -> dict:
    function = call.get("function")
    if not isinstance(function, dict) or "arguments" not in function:
        return call
    shown, members = _arguments(function)
    if shown != function["arguments"]:
        cut.setdefault(name, {})["sent"] = _size(function["arguments"])
    if members:
        cut[name]["members"] = members
    return {**call, "function": {**function, "arguments": shown}}


def _shown(message: dict, calls: list[tuple[str, dict]], answered: str | None, cut: dict) -> dict:
    shown = {key: message[key] for key in KEPT if key in message}
    for key in WORDS if answered is None else WORDS[:-1]:
        if key in shown:
            value = shown[key]
            if isinstance(value, str) and (key != "reasoning_details" or len(value) <= MAX_WORDS):
                shown[key] = value if len(value) <= MAX_WORDS else value[:MAX_WORDS] + "…"
            else:
                shown[key] = _preview(value, MAX_WORDS, MAX_WORDS)
    if calls:
        shown["tool_calls"] = [_sent(call, name, cut) for name, call in calls]
    if answered is not None and "content" in shown:
        shown["content"] = _preview(message["content"], MAX_SHOWN)
        if shown["content"] != message["content"]:
            whole = message["content"]
            cut.setdefault(answered, {})["returned"] = len(whole) if isinstance(whole, str) else _size(whole)
    return shown


def _exchanges(batch: str, folder: str, walked: list) -> dict:
    made: dict[str, list[str]] = {}
    for _message, calls, _answered in walked:
        for name, call in calls:
            made.setdefault(str(call.get("id")), []).append(name)
    timed: dict[str, list] = {}
    for event in batches.events(batch, folder):
        timed.setdefault(str(event.get("id")), []).append(event)
    return {
        name: event
        for call_id, names in made.items()
        if len(timed.get(call_id, ())) == len(names)
        for name, event in zip(names, timed[call_id], strict=True)
    }


def _stored(batch: str, folder: str) -> dict | None:
    run = next((run for run in batches.read(batch)["runs"] if run["folder"] == folder), None)
    if run is None:
        raise store.StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
    if run["state"] not in batches.ENDED:
        return None
    body = batches.read_run(batch, folder, batches.TRANSCRIPT)
    if (
        not isinstance(body, dict)
        or body.get("version") != batches.VERSION
        or not isinstance(body.get("messages"), list)
    ):
        return None
    messages = [message for message in body["messages"] if isinstance(message, dict)]
    return {"partial": body.get("partial") is True, "messages": messages} if messages else None


def read(batch: str, folder: str, start=0) -> dict:
    if type(start) is not int or start < 0:
        raise store.StoreError("INVALID_ARGUMENTS", "That is not a place in the run's messages.")
    stored = _stored(batch, folder)
    if stored is None:
        return {"transcript": None}
    walked = _walk(stored["messages"])
    messages: list[dict] = []
    cut: dict = {}
    names: set[str] = set()
    used = 0
    for message, calls, answered in walked[start:]:
        its_cut: dict = {}
        shown = _shown(message, calls, answered, its_cut)
        size = _size(shown)
        if messages and used + size > MAX_ANSWER:
            break
        messages.append(shown)
        for name, parts in its_cut.items():
            cut.setdefault(name, {}).update(parts)
        names.update([name for name, _call in calls] + ([answered] if answered else []))
        used += size
    end = start + len(messages)
    seconds, tokens = {}, {}
    for name, event in _exchanges(batch, folder, walked).items():
        if name not in names:
            continue
        if isinstance(took := event.get("seconds"), int | float):
            seconds[name] = took
        facts = event.get("facts")
        if isinstance(facts, dict) and type(size := facts.get("tokens")) is int and 0 <= size <= 1_000_000_000:
            tokens[name] = size
    return {
        "transcript": {
            "partial": stored["partial"],
            "messages": messages,
            "cut": cut,
            "seconds": seconds,
            **({"replyTokens": tokens} if tokens else {}),
            "next": end if end < len(walked) else None,
        }
    }


def call(batch: str, folder: str, name) -> dict:
    if not isinstance(name, str) or not CALL.fullmatch(name):
        raise store.StoreError("INVALID_ARGUMENTS", "That is not a tool call of the run.")
    stored = _stored(batch, folder)
    walked = _walk(stored["messages"]) if stored else []
    sent = next((call for _message, calls, _answered in walked for each, call in calls if each == name), None)
    result = next((message for message, _calls, answered in walked if answered == name), None)
    if sent is None and result is None:
        return {"call": None}
    function = sent.get("function") if sent and isinstance(sent.get("function"), dict) else {}
    return {
        "call": {
            "name": function.get("name"),
            "sent": function.get("arguments"),
            "returned": result.get("content") if result else None,
        }
    }
