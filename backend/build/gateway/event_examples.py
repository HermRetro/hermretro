"""Small, local GB Studio command examples for the studio. No worker or network calls."""

from __future__ import annotations

import json
import re
from functools import cache

from ...hermes import host
from ...hermes.declare import Tool
from ...hermes.tool_args import tool_error
from ... import library
from ...system import paths

_NAME = "chromatic_event_examples"
_SCHEMA = {
    "name": _NAME,
    "description": "Local GB Studio examples by command or words. Set fields for types. GBVM edits accept @art/name.gbvm.",
    "parameters": {
        "type": "object",
        "properties": {
            "events": {"type": "array", "minItems": 1, "maxItems": 5, "items": {"type": "string", "maxLength": 80}},
            "fields": {"type": "boolean"},
        },
        "required": ["events"],
        "additionalProperties": False,
    },
}


@cache
def _catalog():
    return json.loads((paths.ENGINE_ROOT / "src/events/gb-studio-events.json").read_text(encoding="utf-8"))


def _find(events, query, fields):
    words = re.findall("[A-Z0-9]+", query.upper())
    command = "_".join(words)
    if not command.startswith("EVENT_"):
        command = "EVENT_" + command
    if command not in events:
        tokens = set(words) - {"EVENT"}
        matches = []
        for key, event in events.items():
            if event.get("deprecated") or event.get("unavailable"):
                continue
            names = set(re.findall("[A-Z0-9]+", key + " " + event["name"].upper()))
            overlap = len(tokens & names)
            if overlap:
                matches.append((-overlap, len(names), key))
        matches.sort()
        if not matches or -matches[0][0] != len(tokens) or (len(matches) > 1 and matches[0][0] == matches[1][0]):
            return {"query": query, "matches": [m[2] for m in matches[:6]]}
        command = matches[0][2]
    event = events[command]
    if event.get("unavailable") or event.get("deprecated"):
        return {k: event[k] for k in ("name", "replacement", "migration", "unavailable", "deprecated") if k in event}
    result = {"example": event.get("example", {"command": command})}
    if command == "EVENT_GBVM_SCRIPT":
        result["example"] = {"command": command, "args": {"script": "@art/puzzle.gbvm", "references": []}}
    if fields:
        result["fields"] = {
            row["key"]: row["type"] for row in event.get("fields", []) if row.get("key") and row.get("type")
        }
    return result


def handle(args, session_id=None, conversation_id=None, **_kwargs):
    scope = library.engine_access(host.registry(), host.profile_identity(), [conversation_id, session_id])
    if not scope.root or not scope.visible(_NAME):
        return tool_error("Select this chat's GB Studio project first.", "NO_PROJECT")
    names = args.get("events") if isinstance(args, dict) else None
    if (
        not isinstance(names, list)
        or not 1 <= len(names) <= 5
        or not all(isinstance(k, str) and k.strip() and len(k) <= 80 for k in names)
    ):
        return tool_error("Give 1–5 commands or short searches.", "INVALID_ARGUMENTS")
    catalog = _catalog()
    examples = [_find(catalog["events"], name, args.get("fields") is True) for name in dict.fromkeys(names)]
    return json.dumps({"version": catalog["gbStudioVersion"], "events": examples}, separators=(",", ":"))


TOOL = Tool(_SCHEMA, handle, step_words=("Checking game events", "Checked game events"))
