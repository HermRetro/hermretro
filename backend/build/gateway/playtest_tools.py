from __future__ import annotations

import json
from pathlib import Path

from ...hermes import host, playtesting
from ...hermes.declare import Tool
from ...hermes.tool_args import tool_error, tool_project
from .. import finish_run, pipeline, plan_checks, playtest, playtest_expectations, recordings, playtest_run, recovery

logger = host.logger

ACTIONS = ("run", "bind", "unbind", "status", "recheck")
BOUND = (
    "chromatic_playtest {} replays every bound check on the game's ROM as it is now: run it after every rebuild "
    "instead of replaying by hand. Compare each requirement with its expectation before claiming coverage."
)

# One check's ID in the test plan, and where in a recording it passed and how its replay is judged: a bind takes
# them at its top level for one check, or as each item of bindings.
CHECK = {
    "type": "string",
    "minLength": 1,
    "maxLength": plan_checks.MAX_CHECK_ID,
    "description": "The check's ID in the test plan, e.g. 'T3'.",
}
BRANCH = {
    "type": "string",
    "pattern": "^branch-[0-9]{4,}$",
    "description": "The attempt's branch to replay; default its current branch.",
}
TO_ACTION_INDEX = {
    "type": "integer",
    "minimum": 0,
    "description": "Replay the attempt's actions up to this one, the recordingSpan's toActionIndex where the check "
    "passed; default all of them. Leave it out for F1, which replays the whole run.",
}
EXPECT = {
    "type": "object",
    "additionalProperties": False,
    "description": "What the replay must end in.",
    "properties": {
        "frames": {
            "type": "string",
            "enum": list(playtest_expectations.FRAMES),
            "description": "match: every frame as recorded (the default without state or audio).",
        },
        "audio": {
            "type": "object",
            "additionalProperties": False,
            "required": ["frames"],
            "description": "Changing mixed PCM in minFrames (default 1) of the last frames, optionally while channel is active. Listening judges quality.",
            "properties": {
                "frames": {"type": "integer", "minimum": 1, "maximum": playtest_expectations.MAX_AUDIO_FRAMES},
                "minFrames": {"type": "integer", "minimum": 1, "maximum": playtest_expectations.MAX_AUDIO_FRAMES},
                "channel": {"type": "string", "enum": list(playtest_expectations.AUDIO_CHANNELS)},
            },
        },
        "scene": {
            "type": "string",
            "minLength": 1,
            "maxLength": playtest_expectations.MAX_NAME,
            "description": "GB Studio scene where the inputs end. A symbol takes priority over a unique scene name.",
        },
        "variables": {
            "type": "object",
            "maxProperties": playtest_expectations.MAX_VARIABLES,
            "additionalProperties": {"type": "integer", "minimum": -32768, "maximum": 65535},
            "description": "A GB Studio game's variable names (or symbols) and their values where the inputs end.",
        },
    },
}

PLAYTEST_TOOL = {
    "name": "chromatic_playtest",
    "description": (
        "Bind or replay recorded checks from docs/game/TEST-PLAN.md. Run after each rebuild. Default run "
        "replays bound checks with local recordings, keeps other results (unrecorded), ends the emulator "
        "session and leaves the last replay open. Results are passed, sampled (only retained frames "
        "matched), failed or error (could not judge). Use these results in chromatic_build_report. F1 replay "
        "returns finishRun on pass or failure. To bind, record from fresh boot with recording:{}. Supply "
        "check and recording plus the passing step's recordingSpan.toActionIndex (required while recording). "
        "Expect matching frames by default, or check playback, scene or variables. Use bindings to bind "
        "multiple checks atomically from one recording with individual branchId, toActionIndex and expect. "
        "F1 needs a whole run stopped as passed. Rebinding replaces prior binding and result."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "action": {
                "type": "string",
                "enum": list(ACTIONS),
                "description": "run (default), bind, unbind, status (gaps and recent recording positions) or recheck (reviewed stale check only, rebind and replay).",
            },
            "reviewed": {
                "type": "string",
                "description": "recheck only. Copy the status token after reviewing the recording and expectation.",
            },
            "check": {**CHECK, "description": "Check ID for bind, unbind or recheck."},
            "recording": {
                "type": "string",
                "minLength": 1,
                "maxLength": 4096,
                "description": "bind: the recordingPath (or session id) of the attempt that passed the checks.",
            },
            "branchId": {**BRANCH, "description": "bind: Shared default for bindings. " + BRANCH["description"]},
            "toActionIndex": {**TO_ACTION_INDEX, "description": "bind: " + TO_ACTION_INDEX["description"]},
            "expect": {**EXPECT, "description": "bind: " + EXPECT["description"]},
            "bindings": {
                "type": "array",
                "minItems": 1,
                "maxItems": plan_checks.MAX_CHECKS,
                "description": "bind, instead of check and its fields: the checks the recording passed, each with its own.",
                "items": {
                    "type": "object",
                    "additionalProperties": False,
                    "required": ["check"],
                    "properties": {
                        "check": CHECK,
                        "branchId": BRANCH,
                        "toActionIndex": TO_ACTION_INDEX,
                        "expect": EXPECT,
                    },
                },
            },
            "detail": {"type": "boolean", "description": "run: full evidence for passed checks too."},
            "checks": {
                "type": "array",
                "maxItems": plan_checks.MAX_CHECKS,
                "items": {"type": "string", "minLength": 1, "maxLength": plan_checks.MAX_CHECK_ID},
                "description": "run: only these bound checks; default every bound check.",
            },
            "project": {
                "type": "string",
                "maxLength": 4096,
                "description": "Optional absolute project folder. Default: this chat's current project.",
            },
        },
        "additionalProperties": False,
    },
}
FIELDS = {
    "run": {"action", "checks", "project", "detail"},
    "status": {"action", "project"},
    "recheck": {"action", "project", "check", "reviewed"},
    "bind": {"action", "recording", "bindings", "project", *playtest.ITEM_FIELDS},
    "unbind": {"action", "check", "project"},
}


def _run(root: str, args: dict, engine: playtesting.Engine) -> str:
    if type(args.get("detail", False)) is not bool:
        return tool_error("detail must be a boolean.", "INVALID_ARGUMENTS")
    only = args.get("checks")
    if only is not None and not (isinstance(only, list) and all(isinstance(value, str) for value in only)):
        return tool_error("checks must be a list of check IDs.", "INVALID_ARGUMENTS")
    answer, why = playtest_run.run(Path(root), engine, playtesting.saved, only)
    if why:
        return engine.answer(playtest_run.not_run(why))
    return engine.answer(playtest_run.feedback(Path(root), answer, detail=args.get("detail", False)))


def _bind(root: str, args: dict, engine: playtesting.Engine) -> str:
    """Bind one check (its fields at the top level) or several (``bindings``) to one recording."""
    several = "bindings" in args
    if several and any(name in args for name in playtest.ITEM_FIELDS if name != "branchId"):
        return tool_error("bind takes check and its fields, or bindings, not both.", "INVALID_ARGUMENTS")
    items = args["bindings"] if several else [{name: args[name] for name in playtest.ITEM_FIELDS if name in args}]
    if several and "branchId" in args and isinstance(items, list):
        items = [{"branchId": args["branchId"], **item} if isinstance(item, dict) else item for item in items]
    bindings, problems = playtest.bind_many(
        Path(root),
        engine,
        args.get("recording"),
        items,
        named=several,
        compiled_types=engine.compiled_types(Path(root)),
    )
    if problems:
        return engine.answer(
            {
                "ok": False,
                "code": "INVALID_BINDING",
                "problems": problems,
                "error": "Nothing was bound. " + " ".join(problems),
                "nextStep": "Fix every listed problem and call chromatic_playtest with action bind again.",
            }
        )
    plan = plan_checks.read_plan(Path(root))
    cover = playtest.coverage(plan, playtest.read(Path(root))) if plan else {}
    shown = [playtest.public(Path(root), binding) for binding in bindings]
    if plan:
        for item in shown:
            item["requirement"] = plan.definitions.get(plan_checks.check_key(item["id"]), "")[:300]
            item["judgedBy"] = playtest_run.judged_by(item["expect"])
    bound = {"bindings": shown} if several else {"binding": shown[0]}
    answer = {"ok": True, **bound, **cover, "nextStep": BOUND}
    if plan and not cover["unbound"] and not cover["stale"]:
        answer.update(engine.recovery(root, "bind", answer))
    return engine.answer(answer)


def _unbind(root: str, args: dict) -> str:
    """Unbind a check; a failed or unjudged result on this ROM it takes away is named (``cleared``), with what the
    build report still owes for it."""
    plan = plan_checks.read_plan(Path(root))
    check = args.get("check")
    key = plan_checks.check_key(check.strip()) if isinstance(check, str) else None
    known = playtest.current(plan, playtest.read(Path(root)), finish_run.current_rom(Path(root))[1]) if plan else {}
    lost = (known.get(key) or {}).get("result")
    removed = playtest.unbind(Path(root), check)
    cover = playtest.coverage(plan, playtest.read(Path(root))) if plan else {}
    answer = {"ok": True, "removed": removed, **cover}
    if removed and lost in ("failed", "error"):
        answer["cleared"] = {"check": check.strip(), "result": lost}
        answer["nextStep"] = (
            f"{check.strip()} {'failed' if lost == 'failed' else 'could not be judged'} on this ROM, and that result "
            "went with the binding: verify it by hand and report its true result in chromatic_build_report."
        )
    return json.dumps(answer)


def playtest_handler(args: dict, **kwargs) -> str:
    """``chromatic_playtest``: bind, unbind or run the game's bound test-plan checks."""
    try:
        args = args if isinstance(args, dict) else {}
        action = args.get("action", "run")
        if action not in ACTIONS:
            return tool_error(f"action must be one of {', '.join(ACTIONS)}.", "INVALID_ARGUMENTS")
        unknown = sorted(set(args) - FIELDS[action])
        if unknown:
            return tool_error(f"{action} takes no {', '.join(unknown)}.", "INVALID_ARGUMENTS")
        # Test plan operations belong to the main conversation.
        if host.is_child(str(kwargs.get("session_id") or "")):
            return tool_error("Only the main conversation binds or runs the test plan.", "PARENT_ONLY")
        root, refused = tool_project("chromatic_playtest", args, kwargs)
        if refused or root is None:  # narrows root to str for pyright: tool_project gives one or the other
            return refused or tool_error("chromatic_playtest: no project folder.", "NO_PROJECT")
        if action == "status":
            summary = pipeline.check_summary(Path(root), full=True)
            if summary is None:
                return tool_error("No docs/game/TEST-PLAN.md.", "NO_PLAN")
            engine = playtesting.Engine(kwargs)
            answer = {"ok": True, **summary}
            return engine.status({**summary, **engine.recovery(root, "status", answer)})
        if action == "unbind":
            return _unbind(root, args)
        engine = playtesting.Engine(kwargs)
        with recordings.lock(Path(root)):
            if action == "recheck":
                if why := recovery.rebind(Path(root), engine, args.get("check"), args.get("reviewed")):
                    return tool_error(why, "INVALID_BINDING", "Inspect status or record and bind again.")
                return _run(root, {"checks": [args["check"]]}, engine)
            return _bind(root, args, engine) if action == "bind" else _run(root, args, engine)
    except host.OtherCopyBusy as error:
        return json.dumps(
            host.other_copy_busy(error, str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        )
    except host.BrokerRestarting as error:
        return json.dumps(host.broker_restarting(error))
    except host.BrokerUnavailable as error:
        return json.dumps(host.broker_unavailable(error))
    except Exception as error:  # a handler must never raise
        logger.exception("chromatic_playtest failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


TOOLS = (Tool(PLAYTEST_TOOL, playtest_handler, step_words=("Running the test plan", "Ran the test plan")),)
