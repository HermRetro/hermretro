from __future__ import annotations

import json
from pathlib import Path

from ...hermes import host, workflow
from ...hermes.declare import Tool
from ...library import bindings
from ...system import engines
from .. import plan_stages
from . import plan_audio, plan_cards, plan_documents
from ...hermes.tool_args import tool_error

logger = host.logger

_PLAN = {
    "type": "array",
    "maxItems": 30,
    "description": (
        "The whole plan so far, as the page's plan panel lists it, replacing the last one you sent: each line "
        "under its section (Concept, Play, World, Art and sound, Left out), marked user when the user said it, "
        "agent when you decided it, open while it is still undecided."
    ),
    "items": {
        "type": "object",
        "properties": {
            "section": {"type": "string", "maxLength": 30},
            "text": {"type": "string", "maxLength": 120},
            "by": {"type": "string", "enum": list(plan_stages.WRITERS)},
        },
        "required": ["section", "text", "by"],
        "additionalProperties": False,
    },
}

PLAN_ASK_TOOL = {
    "name": "chromatic_plan_ask",
    "description": (
        "Ask unresolved Guided questions, optionally with choices in matching order. Skip settled details. End "
        "your turn after this call. The Build page returns all answers together before editing resumes."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "questions": {
                "type": "array",
                "minItems": 1,
                "maxItems": 5,
                "items": {"type": "string", "maxLength": 300},
                "description": "One to five questions, each a single sentence about this game.",
            },
            "choices": {
                "type": "array",
                "maxItems": 5,
                "items": {
                    "type": "array",
                    "maxItems": 5,
                    "items": {
                        "type": "object",
                        "required": ["name"],
                        "additionalProperties": False,
                        "properties": {
                            "name": {"type": "string", "maxLength": 100},
                            "palette": {"type": "array", "maxItems": 8, "items": {"type": "string"}},
                        },
                    },
                },
            },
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
        "note": {"type": "string", "maxLength": 120, "description": "One line on what sets it apart."},
        "image": {
            "type": "string",
            "maxLength": 4096,
            "description": "A PNG: a path in the project, or the file a tool result's images listed.",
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
        "start": {"type": "integer", "minimum": 0, "maximum": 1800, "description": "Frames to skip from power-on."},
        "frames": {"type": "integer", "minimum": 1, "maximum": 3600, "description": "Frames to record."},
        "buttons": {
            "type": "string",
            "maxLength": 512,
            "description": "Button holds in frames from power-on, including during skip. Example: -:90 Start:4 -:20 Right+A:8. Release after last hold.",
        },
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
                "scene": {
                    "type": "string",
                    "maxLength": 40,
                    "description": "Level, character or event using this cue.",
                },
                "solo": {**_TAKE, "description": "Capture this cue by itself from the presented ROM."},
                **(
                    {"inGame": {**_TAKE, "description": "Capture the effect as heard in play from the same ROM."}}
                    if effect
                    else {}
                ),
            },
        },
    }


_PICTURES = {"type": "array", "minItems": 3, "maxItems": 3, "items": _OPTION}

PLAN_REVIEW_TOOL = {
    "name": "chromatic_plan_review",
    "description": (
        "Show the current Guided review and follow nextStep. Use brief "
        "for brief, three options for style, title or cover, and levelName, playtest questions, music and effects for level. "
        "For levels, pass up to 12 labelled maps in options (group levels as needed). For a single level, pass options: []. "
        "For presentation, pass three title and three cover images. Wait for the user's decision on the Build page."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "stage": {
                "type": "string",
                "enum": [*plan_stages.STAGES, "presentation"],
                "description": "The stage you are showing: the one your context names as current.",
            },
            "brief": {
                "type": "object",
                "properties": {
                    "title": {"type": "string", "maxLength": 60},
                    "summary": {
                        "type": "string",
                        "maxLength": 600,
                        "description": "What will be built, in 2-3 sentences.",
                    },
                    "plays": {
                        "type": "array",
                        "maxItems": 8,
                        "items": {"type": "string", "maxLength": 200},
                        "description": "How the game plays, one line each.",
                    },
                    "controls": {
                        "type": "array",
                        "maxItems": 10,
                        # The host validates this before routing. The scoped catalog and handler
                        # enforce a nonempty list unless the selected engine supports passive games.
                        "description": "What each button does. The page adds each button's keyboard key and the mouse.",
                        "items": {
                            "type": "object",
                            "properties": {
                                "action": {"type": "string", "maxLength": 40},
                                "button": {"type": "string", "enum": list(plan_stages.BUTTONS)},
                            },
                            "required": ["action", "button"],
                            "additionalProperties": False,
                        },
                    },
                    "details": {
                        "type": "array",
                        "maxItems": 12,
                        "description": "Cover all levels, win conditions and exclusions in up to 12 lines. Group related levels.",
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
                "description": "Short yes/no questions about the playable level, yes means it worked.",
            },
            "music": _sounds(),
            "effects": _sounds(True),
            "options": {"type": "array", "maxItems": 12, "items": _OPTION},
            "tuning": {
                "type": "array",
                "maxItems": 8,
                "description": "The numbers that set the level's feel (speed, clock, counts).",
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
    "description": "Track tasks after Guided reviews are complete. Group work into up to 12 tasks. Update at build start and as tasks finish.",
    "parameters": {
        "type": "object",
        "properties": {
            "tasks": {
                "type": "array",
                "minItems": 1,
                "maxItems": 12,
                "items": {
                    "type": "object",
                    "properties": {
                        "name": {"type": "string", "maxLength": 60},
                        "state": {"type": "string", "enum": list(plan_stages.TASK_STATES)},
                    },
                    "required": ["name", "state"],
                    "additionalProperties": False,
                },
            },
        },
        "required": ["tasks"],
        "additionalProperties": False,
    },
}

NEXT_STEPS = {
    "NO_PLAN": "Carry on without it: this conversation is not a Guided game.",
    "NO_STAGE": "Carry on: all reviews are complete.",
    "WRONG_STAGE": "Show the stage the error names, once its work is done.",
    "WAITING": "Leave that card open and keep the finished work for later. End your turn.",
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


def _ask(registry, find, args, _root, _engine) -> dict:
    plan = plan_stages.ask(registry, find, args.get("questions"), args.get("plan"), plan_cards.choices(args))
    return {"asked": len(plan["questions"]), "nextStep": WAIT}


def _review(registry, find, args, root, engine) -> dict:
    stage = args.get("stage")
    snapshot, sheet = plan_stages.expect(registry, find, stage, args.get("plan"))
    card = plan_cards.card(stage, args, root, host.data_dir() / "frames", allow_passive=engines.of(engine).open_design)
    if stage == "level" and snapshot["guided"]:
        card.update(plan_audio.card(args, root, snapshot["cards"].get(stage, {})))
    plan = plan_stages.show(registry, find, stage, card, sheet, revision=snapshot["review"])
    plan_documents.write(root, plan)
    if plan["shown"] is None:
        stage = plan_stages.open_stage(plan)
        return {
            "stage": stage,
            "nextStep": "Continue now with " + (stage or "the final build") + ". No other layouts to review.",
        }
    return {"stage": stage, "nextStep": workflow.meanwhile(plan, engine) or WAIT}


def _progress(registry, find, args, _root, _engine) -> dict:
    return {"tasks": len(plan_stages.progress(registry, find, args.get("tasks"))["tasks"])}


plan_ask_handler = _handler("chromatic_plan_ask", _ask)
plan_review_handler = _handler("chromatic_plan_review", _review)
plan_progress_handler = _handler("chromatic_plan_progress", _progress)

TOOLS = (
    Tool(PLAN_ASK_TOOL, plan_ask_handler, step_words=None),
    Tool(PLAN_REVIEW_TOOL, plan_review_handler, step_words=None),
    Tool(PLAN_PROGRESS_TOOL, plan_progress_handler, step_words=None),
)
