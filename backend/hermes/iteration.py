"""Sparse HermRetro reminders. The host owns the budget and decides when to stop."""

from __future__ import annotations

import json
from functools import lru_cache

from .. import build
from . import api, host


@lru_cache(maxsize=64)
def _turn_limit(profile, turn):
    config = api.read_profile_config(profile)
    return (config.get("agent") or {}).get("max_turns", config.get("max_turns"))


def reminder(count, limit):
    """count includes the request being prepared. Coalesce coincident milestones on short turns."""
    if type(limit) is not int or limit <= 0:
        return None
    left = limit - count
    if left < 0 or left not in {limit // 2, limit // 4, limit // 10, min(3, max(1, limit // 20))}:
        return None
    if left <= 3:
        tip = "Report what's playable, untested or blocked. Mark any incomplete preview unfinished."
    elif left <= limit // 10:
        tip = "Leave time to verify the latest ROM and present it with honest gaps."
    elif left <= limit // 4:
        tip = "Check the main route, restart and outstanding mechanics before delivery."
    else:
        tip = "Consider testing a playable loop before more polish."
    return f"About {left} iterations after this call. {tip}"


def notice(access, session, conversation, count, turn, context):
    if type(count) is not int or count < 1 or not access.root:
        return None
    try:
        limit = context.get("max_iterations", context.get("max_turns", access.turn_limit))
        if limit is None and turn:
            limit = _turn_limit(host.profile_home(), turn)
        tip = reminder(count, limit)
        if type(limit) is not int or limit <= count:
            return None
        left = limit - count
        # Extra reminders need a plan and actionable advice, including late regression risk.
        if not tip and (limit < 40 or left not in {limit // 3, limit // 6, limit // 20, 20, 8}):
            return None
        bound = host.bound_game(conversation, session) or {}
        if build.plan_stages.open_stage(build.plan_stages.own(bound, host.profile_identity())):
            return None
        record = bound if bound.get("projectRoot") == str(access.root) else host.registry().entry_for(str(access.root))
        progress = build.authoring.progress(
            access.root, (record or {}).get("lastBuild"), remaining=left, budget_only=not tip
        )
        if not tip:
            return f"About {left} iterations after this call. {progress}" if progress else None
        return " ".join(filter(None, (tip, progress)))
    except Exception:
        host.logger.debug("Could not determine iteration progress", exc_info=True)
        return None


def _annotate(item, field, tip):
    value = item.get(field)
    if isinstance(value, list):
        for index, block in enumerate(value):
            if isinstance(block, dict) and block.get("type") == "text":
                updated = _annotate(block, "text", tip)
                return {**item, field: [*value[:index], updated, *value[index + 1 :]]}
    if isinstance(value, str):
        try:
            result = json.loads(value)
        except (ValueError, RecursionError):
            result = None
        if isinstance(result, dict):
            result.setdefault("iterationNotice", tip)
            return {**item, field: json.dumps(result, ensure_ascii=False, separators=(",", ":"))}
        return {**item, field: value + "\n[HermRetro] " + tip}
    return item


def attach(messages, tip):
    """Annotate only a fresh tool result on the outgoing copy. Preserve images and user instructions."""
    if not tip or not messages or not isinstance(messages[-1], dict):
        return messages
    last = messages[-1]
    if last.get("role") == "tool":
        last = _annotate(last, "content", tip)
    elif last.get("type") == "function_call_output":
        last = _annotate(last, "output", tip)
    elif last.get("role") == "user" and isinstance(last.get("content"), list):
        parts = last["content"]
        if parts and isinstance(parts[-1], dict) and parts[-1].get("type") == "tool_result":
            last = {**last, "content": [*parts[:-1], _annotate(parts[-1], "content", tip)]}
    return [*messages[:-1], last]
