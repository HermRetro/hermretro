"""Sparse HermRetro reminders. The host owns the budget and decides when to stop."""

from __future__ import annotations

import json

from .. import build
from ..system import engines
from . import host


def reminder(count, limit, *, open_design=False):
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
    elif open_design:
        tip = (
            "Check requested behavior and exclusions on the real build before delivery."
            if left <= limit // 4
            else "Consider testing the defining behavior before more polish."
        )
    elif left <= limit // 4:
        tip = "Check the main route, restart and outstanding mechanics before delivery."
    else:
        tip = "Consider testing a playable loop before more polish."
    return f"About {left} iterations after this call. {tip}"


def notice(access, session, conversation, count, limit):
    if type(count) is not int or count < 1 or not access.root:
        return None
    try:
        tip = reminder(count, limit, open_design=engines.of(access.engine).open_design)
        if type(limit) is not int or limit <= count:
            return None
        left = limit - count
        # Extra reminders need a plan and actionable advice, including late regression risk.
        if not tip and (limit < 40 or left not in {limit // 3, limit // 6, limit // 20, 20, 8}):
            return None
        bound = host.bound_game(conversation, session) or {}
        if build.plan_stages.open_stage(access.stages):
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


def annotate(item, field, tip, key="iterationNotice"):
    value = item.get(field)
    if isinstance(value, list):
        for index, block in enumerate(value):
            if isinstance(block, dict) and block.get("type") == "text":
                updated = annotate(block, "text", tip, key)
                return {**item, field: [*value[:index], updated, *value[index + 1 :]]}
    if isinstance(value, str):
        try:
            result = json.loads(value)
        except (ValueError, RecursionError):
            result = None
        if isinstance(result, dict):
            result.setdefault(key, tip)
            return {**item, field: json.dumps(result, ensure_ascii=False, separators=(",", ":"))}
        return {**item, field: value + "\n[HermRetro] " + tip}
    return item


def attach(messages, tip):
    """Annotate only a fresh tool result on the outgoing copy. Preserve images and user instructions."""
    if not tip or not messages or not isinstance(messages[-1], dict):
        return messages
    last = messages[-1]
    if last.get("role") == "tool":
        last = annotate(last, "content", tip)
    elif last.get("type") == "function_call_output":
        last = annotate(last, "output", tip)
    elif last.get("role") == "user" and isinstance(last.get("content"), list):
        parts = last["content"]
        if parts and isinstance(parts[-1], dict) and parts[-1].get("type") == "tool_result":
            last = {**last, "content": [*parts[:-1], annotate(parts[-1], "content", tip)]}
    return [*messages[:-1], last]
