from __future__ import annotations

import json
from pathlib import Path

from ...hermes import host
from ...hermes.declare import Tool
from ...library import bindings
from .. import plan_stages, work, workflow
from . import plan_cards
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
        "Ask the user the questions their idea leaves open, in a Plan first game. The Build page shows them one at a "
        "time, each with a box the user types into, and sends every answer back in one message; the tools that change "
        "the game wait until then, so end your turn after this call. Ask only what the idea and the earlier answers "
        "do not settle, as open questions with no list of choices."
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

PLAN_REVIEW_TOOL = {
    "name": "chromatic_plan_review",
    "description": (
        "Hand the brief for either mode or a Plan first review to the user. The Build page shows the stage from this "
        "call's arguments and asks them to approve it; the tools that change the game wait until they answer, so end "
        "your turn after this call. brief takes brief; style, title and cover take options (three for the user "
        "to pick from); levels takes options (one per other level, omit the stage for one level); level takes tuning; art takes nothing (the page "
        "lists the project's assets). The plan sheet is optional. Later selections are saved automatically."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "stage": {
                "type": "string",
                "enum": list(plan_stages.STAGES),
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
                    "otherLevels": {"type": "boolean", "description": "False for endless or single-level games."},
                    "plays": {
                        "type": "array",
                        "maxItems": workflow.MAX_REQUIREMENTS,
                        "items": {"type": "string", "maxLength": 200},
                        "description": "How the game plays, one line each.",
                    },
                    "controls": {
                        "type": "array",
                        "maxItems": 10,
                        "minItems": 1,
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
                        "description": "The rest, one named line each: every level, how it is won, what is left out.",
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
    "description": (
        "For legacy Plan first chats only. New builds use chromatic_work_submit. "
        "The Build page shows the list while you work. Call it when the build starts and again as each task is done."
    ),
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
    "NO_PLAN": "Follow the current chat context. Only an active first build takes assignments.",
    "NO_STAGE": "Wait for a pending answer or read chromatic_work_status for the current assignment.",
    "WRONG_STAGE": "Show the stage the error names, once its work is done.",
    "NOT_BUILDING": "Use chromatic_work_status for new builds. Only older sessions take a task list.",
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
                return json.dumps({"ok": True, **act(registry, bindings.plan_in(profile, ids=ids), args, root)})
            except plan_stages.StageError as refused:
                return tool_error(
                    str(refused),
                    refused.code,
                    NEXT_STEPS.get(refused.code, "Read chromatic_work_status and follow nextStep."),
                )
        except Exception as error:
            logger.exception("%s failed", name)
            return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")

    return handle


def _ask(registry, find, args, _root) -> dict:
    plan = plan_stages.ask(registry, find, args.get("questions"), args.get("plan"))
    return {"asked": len(plan["questions"]), "nextStep": WAIT}


def _review(registry, find, args, root) -> dict:
    stage = args.get("stage")
    expected = plan_stages.expect(registry, find, stage)
    work.output(expected, stage, review=True)
    card = plan_cards.card(stage, args, root, host.data_dir() / "frames")
    return {
        "stage": plan_stages.show(registry, find, stage, card, args.get("plan"), expected)["shown"],
        "nextStep": WAIT,
    }


def _progress(registry, find, args, _root) -> dict:
    return {"tasks": len(plan_stages.progress(registry, find, args.get("tasks"))["tasks"])}


WORK_STATUS_TOOL = {
    "name": "chromatic_work_status",
    "description": "Recover the active first build, approved requirements, choices, receipts and next assignment. "
    "Rechecks delivery evidence and reopens verification when it changed.",
    "parameters": {"type": "object", "properties": {}, "additionalProperties": False},
}

WORK_SUBMIT_TOOL = {
    "name": "chromatic_work_submit",
    "description": "Submit the current automatic stage of a first build and continue with nextStep. "
    "For verify, match each approved requirement to its passing checks in TEST-PLAN.md. Only the user approves reviews.",
    "parameters": {
        "type": "object",
        "properties": {
            "stage": {
                "type": "string",
                "enum": [name for name in workflow.BY_NAME if name not in ("brief", "deliver")],
            },
            "revision": {"type": "integer", "minimum": 1},
            "summary": {"type": "string", "minLength": 1, "maxLength": 300},
            "coverage": {
                "type": "array",
                "maxItems": workflow.MAX_REQUIREMENTS,
                "items": {
                    "type": "object",
                    "properties": {
                        "requirement": {"type": "string"},
                        "visualReason": {
                            "type": "string",
                            "maxLength": 200,
                            "description": "Without state, describe the distinct observation for this requirement and why frames are needed.",
                        },
                        "checks": {"type": "array", "minItems": 1, "maxItems": 100, "items": {"type": "string"}},
                    },
                    "required": ["requirement", "checks"],
                    "additionalProperties": False,
                },
            },
        },
        "required": ["stage", "revision", "summary"],
        "additionalProperties": False,
    },
}


def _status(registry, find, _args, _root):
    return work.status(registry, find)


def _submit(registry, find, args, _root):
    return work.submit(registry, find, args)


work_status_handler = _handler("chromatic_work_status", _status)
work_submit_handler = _handler("chromatic_work_submit", _submit)
plan_ask_handler = _handler("chromatic_plan_ask", _ask)
plan_review_handler = _handler("chromatic_plan_review", _review)
plan_progress_handler = _handler("chromatic_plan_progress", _progress)

TOOLS = (
    Tool(WORK_STATUS_TOOL, work_status_handler, step_words=None),
    Tool(WORK_SUBMIT_TOOL, work_submit_handler, step_words=None),
    Tool(PLAN_ASK_TOOL, plan_ask_handler, step_words=None),
    Tool(PLAN_REVIEW_TOOL, plan_review_handler, step_words=None),
    Tool(PLAN_PROGRESS_TOOL, plan_progress_handler, step_words=None),
)
