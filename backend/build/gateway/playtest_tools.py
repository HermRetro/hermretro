from __future__ import annotations

import json
from pathlib import Path

from ...hermes import host, playtesting
from ...hermes.tool_args import tool_error, tool_project
from .. import finish_run, pipeline, plan_checks, playtest, recordings, playtest_run, recovery
from .playtest_schema import ACTIONS

logger = host.logger

BOUND = (
    "chromatic_playtest {} replays every bound check on the game's ROM as it is now: run it after every rebuild "
    "instead of replaying by hand. Compare each requirement with its expectation before claiming coverage."
)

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
