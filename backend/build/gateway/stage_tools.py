from __future__ import annotations

import json
from pathlib import Path

from ...hermes import host, workflow
from ...hermes.declare import Tool
from ...library import bindings
from ...system import engines
from .. import plan_stages, plan_fields
from . import plan_audio, plan_cards, plan_documents, plan_previews
from ...hermes.tool_args import tool_error

logger = host.logger

_PLAN = {
    "type": "array",
    "maxItems": 30,
    "description": "Optional replacement sheet. Omit for ordinary decisions.",
    "items": {
        "type": "object",
        "properties": {
            "section": {"type": "string", "maxLength": 30},
            "text": {"type": "string", "maxLength": 120},
            "by": {"type": "string", "enum": list(plan_fields.WRITERS)},
        },
        "required": ["section", "text", "by"],
        "additionalProperties": False,
    },
}

_STRUCTURED_CHOICE = {
    "type": "object",
    "required": ["name"],
    "additionalProperties": False,
    "properties": {
        "name": {"type": "string", "maxLength": 100},
        "note": {"type": "string", "maxLength": 120},
        "recommended": {"type": "boolean"},
        "example": {"type": "string", "maxLength": 4096},
        "palette": {"type": "array", "maxItems": 8, "items": {"type": "string"}},
    },
}

PLAN_ASK_TOOL = {
    "name": "chromatic_plan_ask",
    "description": (
        "Name|effect|candidate, best first. Reuse game PNG paths or ROM. Optional bases per question: "
        "PNG → RGBs darkest first (= original), strip:frames:fps → PNG, play:start:frames → holds from boot "
        "(-:30 A:5) or @frame, tune:start:frames src/file.h NAME holds → integer #define value, "
        "lines → game text, ink:rows → RGBs, colors:123,6ac,ffe → rows (0-f, . clear, / separates). Wait for picks."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "questions": {
                "type": "array",
                "minItems": 1,
                "maxItems": 5,
                "items": {"type": "string", "maxLength": 300},
            },
            "choices": {
                "type": "array",
                "maxItems": 5,
                "items": {
                    "type": "array",
                    "maxItems": 5,
                    "items": {"anyOf": [{"type": "string", "maxLength": 4320}, _STRUCTURED_CHOICE]},
                },
            },
            "bases": {"type": "array", "maxItems": 3, "items": {"type": "string", "maxLength": 4096}},
            "plan": _PLAN,
        },
        "required": ["questions"],
        "additionalProperties": False,
    },
}

_OPTION = {
    "type": "object",
    "properties": {
        "name": {"type": "string", "maxLength": 40},
        "note": {"type": "string", "maxLength": 120},
        "recommended": {"type": "boolean"},
        "image": {
            "type": "string",
            "maxLength": 4096,
            "description": "Project or tool-result PNG path.",
        },
    },
    "required": ["name", "image"],
    "additionalProperties": False,
}

_TAKE = {
    "type": "object",
    "required": ["frames"],
    "additionalProperties": False,
    "properties": {
        "start": {"type": "integer", "minimum": 0, "maximum": 1800},
        "frames": {"type": "integer", "minimum": 1, "maximum": 3600},
        "buttons": {"type": "string", "maxLength": 512},
    },
}


def _sounds(effect=False):
    return {
        "type": "array",
        "maxItems": 32,
        "items": {
            "type": "object",
            "required": ["name", "scene", "inGame" if effect else "solo"],
            "additionalProperties": False,
            "properties": {
                "name": {"type": "string", "maxLength": 40},
                "scene": {"type": "string", "maxLength": 40},
                "solo": _TAKE,
                **({"inGame": _TAKE} if effect else {}),
            },
        },
    }


_PICTURES = {"type": "array", "minItems": 1, "maxItems": 3, "items": _OPTION}

PLAN_REVIEW_TOOL = {
    "name": "chromatic_plan_review",
    "description": (
        "Review one decision. After brief use any order, repeat as needed. proposal: topic + summary. "
        "compare: topic + options. style/title/cover: 1–3 PNG options. presentation: title + cover. "
        "art: project art. levels: maps. level: playable sample with optional tuning and playtest. "
        "sound or level: ROM music/effects. Capture solo or in play. Start and button holds in frames from boot "
        "(-:90 Start:4 Right+A:8). Follow nextStep."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "stage": {
                "type": "string",
                "enum": list(plan_stages.GUIDED),
            },
            "topic": {"type": "string", "maxLength": 60},
            "summary": {"type": "string", "maxLength": 400},
            "brief": {
                "type": "object",
                "properties": {
                    "title": {"type": "string", "maxLength": 60},
                    "summary": {
                        "type": "string",
                        "maxLength": 600,
                        "description": "2–3 sentences.",
                    },
                    "plays": {
                        "type": "array",
                        "maxItems": 8,
                        "items": {"type": "string", "maxLength": 200},
                    },
                    "controls": {
                        "type": "array",
                        "maxItems": 10,
                        # The host validates this before routing. The scoped catalog and handler
                        # enforce a nonempty list unless the selected engine supports passive games.
                        "description": "In-game actions only.",
                        "items": {
                            "type": "object",
                            "properties": {
                                "action": {"type": "string", "maxLength": 40},
                                "button": {"type": "string", "enum": list(plan_fields.BUTTONS)},
                            },
                            "required": ["action", "button"],
                            "additionalProperties": False,
                        },
                    },
                    "details": {
                        "type": "array",
                        "maxItems": 12,
                        "description": "Scope and exclusions.",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": {"type": "string", "maxLength": 30},
                                "text": {"type": "string", "maxLength": 300},
                            },
                            "required": ["name", "text"],
                            "additionalProperties": False,
                        },
                    },
                },
                "required": ["title", "summary", "plays", "controls"],
                "additionalProperties": False,
            },
            "title": _PICTURES,
            "cover": _PICTURES,
            "levelName": {"type": "string", "maxLength": 60},
            "playtest": {
                "type": "array",
                "items": {"type": "string", "maxLength": 160},
                "maxItems": 5,
                "description": "Short yes/no checks. Yes means it worked.",
            },
            "music": _sounds(),
            "effects": _sounds(True),
            "options": {"type": "array", "maxItems": 12, "items": _OPTION},
            "tuning": {
                "type": "array",
                "maxItems": 8,
                "description": "Values shaping play.",
                "items": {
                    "type": "object",
                    "properties": {
                        "name": {"type": "string", "maxLength": 30},
                        "value": {"type": "string", "maxLength": 30},
                    },
                    "required": ["name", "value"],
                    "additionalProperties": False,
                },
            },
            "plan": _PLAN,
        },
        "required": ["stage"],
        "additionalProperties": False,
    },
}

PLAN_PROGRESS_TOOL = {
    "name": "chromatic_plan_progress",
    "description": "Optional after brief. Replace tasks for substantial work or save changed agent decisions by section. User choices are saved automatically.",
    "parameters": {
        "type": "object",
        "properties": {
            "changes": {
                "type": "array",
                "maxItems": 8,
                "items": {
                    "type": "object",
                    "properties": {
                        "section": {"type": "string", "maxLength": 60},
                        "text": {"type": "string", "maxLength": 240},
                    },
                    "required": ["section", "text"],
                    "additionalProperties": False,
                },
            },
            "tasks": {
                "type": "array",
                "minItems": 1,
                "maxItems": 12,
                "items": {
                    "type": "object",
                    "properties": {
                        "name": {"type": "string", "maxLength": 60},
                        "state": {"type": "string", "enum": list(plan_fields.TASK_STATES)},
                    },
                    "required": ["name", "state"],
                    "additionalProperties": False,
                },
            },
        },
        "additionalProperties": False,
    },
}

NEXT_STEPS = {
    "NO_PLAN": "Carry on without it: this conversation is not a Guided game.",
    "NO_STAGE": "Carry on: all reviews are complete.",
    "DELEGATED": "Choose for the user and continue without this review.",
    "WRONG_STAGE": "Show the stage the error names, once its work is done.",
    "WAITING": "Leave that card open and keep the finished work for later. End your turn.",
    "SETTLED": "Use the saved choice or invite the user to revisit it in Decisions.",
    "STALE": "Offer current examples for the changed game.",
    "NOT_BUILDING": "Show the current stage with chromatic_plan_review first.",
    "INVALID": "Send the call again with the arguments its schema describes.",
}
WAIT = "End your turn now and wait for the user."


def _handler(name: str, act):
    def handle(args: dict, **kwargs) -> str:
        try:
            args = args if isinstance(args, dict) else {}
            if host.is_child(str(kwargs.get("session_id") or "")):
                return tool_error("Only the main conversation plans with the user.", "PARENT_ONLY")
            ids = [str(kwargs[key]) for key in ("conversation_id", "session_id") if kwargs.get(key)]
            profile = host.profile_identity()
            registry = host.registry()
            if len(ids) == 2:
                registry.note_alias(profile, *ids)
            kind, bound = registry.binding_for(profile, ids)
            root = Path(bound["projectRoot"]) if kind == "game" and bound.get("projectRoot") else None
            try:
                engine = engines.recorded(bound or {})
                return json.dumps({"ok": True, **act(registry, bindings.plan_in(profile, ids=ids), args, root, engine)})
            except plan_stages.StageError as refused:
                return tool_error(str(refused), refused.code, NEXT_STEPS[refused.code])
        except Exception as error:
            logger.exception("%s failed", name)
            return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")

    return handle


def _ask(registry, find, args, root, engine) -> dict:
    options = plan_cards.choices(args)

    def prepare(bound):
        plan_previews.prepare(root, engine, args.get("bases"), options, bound)

    plan = plan_stages.ask(registry, find, args.get("questions"), args.get("plan"), options, prepare)
    step = "Playtest included. " if plan["sample"] else ""
    return {"asked": len(plan["questions"]), "nextStep": step + WAIT}


def _review(registry, find, args, root, engine) -> dict:
    stage = args.get("stage")
    snapshot, sheet = plan_stages.expect(registry, find, stage, args.get("plan"))
    if root is None and stage in ("art", "level", "sound"):
        raise plan_stages.StageError("INVALID", "Create the approved game before reviewing its assets or build.")
    card = plan_cards.card(stage, args, root, host.data_dir() / "frames", allow_passive=engines.of(engine).open_design)
    if stage in ("level", "sound") and snapshot["guided"]:
        card.update(plan_audio.card(args, root, snapshot["capture"] or snapshot["cards"].get(stage, {})))
        if stage == "sound" and not card["sounds"]:
            raise plan_stages.StageError("INVALID", "Give a music or effects excerpt for a sound review.")
    plan = plan_stages.show(registry, find, stage, card, sheet, revision=snapshot["review"])
    if sheet is not None:
        plan_documents.write(root, plan)
    if plan["shown"] is None:
        return {"stage": None, "nextStep": "No maps to review. Continue."}
    return {"stage": stage, "nextStep": workflow.meanwhile(plan, engine) or WAIT}


def _progress(registry, find, args, root, _engine) -> dict:
    plan = plan_stages.progress(registry, find, args.get("tasks"), args.get("changes"))
    if args.get("changes"):
        plan_documents.write(root, plan)
    return {"tasks": len(plan["tasks"])}


plan_ask_handler = _handler("chromatic_plan_ask", _ask)
plan_review_handler = _handler("chromatic_plan_review", _review)
plan_progress_handler = _handler("chromatic_plan_progress", _progress)

TOOLS = (
    Tool(PLAN_ASK_TOOL, plan_ask_handler, step_words=None),
    Tool(PLAN_REVIEW_TOOL, plan_review_handler, step_words=None),
    Tool(PLAN_PROGRESS_TOOL, plan_progress_handler, step_words=None),
)
