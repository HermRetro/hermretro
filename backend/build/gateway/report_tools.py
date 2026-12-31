from __future__ import annotations

import json
import time
from contextlib import nullcontext
from pathlib import Path

from ... import runs
from ...hermes import host
from ...hermes.declare import Tool
from ...game import game_id
from ...system import engines
from .. import finish_run, pipeline, plan_checks, playtest, recordings
from .report_plan import plan_problems, playtest_problems
from ...library.gateway import announce
from ...hermes.tool_args import other_game_refusal, tool_error

logger = host.logger


# Register the widest contract. Each chat advertises and enforces its own limits.
REPORT_LIMITS = {
    "title": engines.DETAILED_REPORT.title,
    "summary": engines.DETAILED_REPORT.summary,
    "change": engines.DETAILED_REPORT.change,
    "tested": engines.DETAILED_REPORT.tested,
    "untested": engines.DETAILED_REPORT.untested,
    "notes": engines.DETAILED_REPORT.notes,
    "suggestions": 40,
    "check": 80,
    "difficulty": 200,
}
REPORT_COUNTS = {
    "changes": 8,
    "tested": engines.DETAILED_REPORT.results,
    "untested": 6,
    "notes": 3,
    "suggestions": 4,
    "checks": plan_checks.MAX_CHECKS,
}
REPORT_KINDS = ("added", "changed", "removed")
# A test-plan check's result on this build (the plan's own status words, superseded aside).
CHECK_RESULTS = ("passed", "failed", "not run", "blocked", "needs review")
REPORT_MESSAGE = (
    "The Build page shows the report in Details and suggestions as buttons. Reply in one or two short "
    "sentences about what changed or remains blocked. Skip test lists, retries and suggestions. "
    "When nobody will answer (an explicitly unattended run), end with what you did and chose, never a question."
)
TALLY_MESSAGE = " Claim only what tally counts. Flag failures and blockers without reciting the tally."
# The Game Boy's frames in a second: its clock over the cycles of one frame.
FRAMES_PER_SECOND = 4194304 / 70224


def _report_list(key: str, limit: int, item_description: str, description: str) -> dict:
    return {
        "type": "array",
        "maxItems": REPORT_COUNTS[key],
        "description": description,
        "items": {"type": "string", "minLength": 1, "maxLength": limit, "description": item_description},
    }


BUILD_REPORT_TOOL = {
    "name": "chromatic_build_report",
    "description": (
        "Report changes and test results on the Build page. Never call "
        "from a subagent. On delivery call once after chromatic_rom_build, playtesting and "
        "chromatic_present_game. For replay error evidence or a passing finishRun for unbound F1, report "
        "first and present the same ROM afterwards. Report every open check on this build. Match "
        "chromatic_playtest results. Passing an unjudgeable replay needs recording evidence. Include "
        "finishRun for passed or failed F1. Use F1 for a requested finish, even without a plan. All bound checks and planned F1 "
        "must pass for delivery. If requested progression remains unverified, use unfinished and name the gap. "
        "Accepted evidence and finishRun persist. Reply in one or two short sentences."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "title": {
                "type": "string",
                "minLength": 1,
                "maxLength": REPORT_LIMITS["title"],
                "description": "Short name for this build, e.g. 'Robin in the sky' or 'Chubbier robin'.",
            },
            "summary": {
                "type": "string",
                "minLength": 1,
                "maxLength": REPORT_LIMITS["summary"],
                "description": "One or two plain sentences on what the user can do now.",
            },
            "changes": {
                "type": "array",
                "maxItems": REPORT_COUNTS["changes"],
                "description": "What changed in the game this turn.",
                "items": {
                    "type": "object",
                    "additionalProperties": False,
                    "required": ["kind", "text"],
                    "properties": {
                        "kind": {"type": "string", "enum": list(REPORT_KINDS)},
                        "text": {"type": "string", "minLength": 1, "maxLength": REPORT_LIMITS["change"]},
                        "asset": {
                            "type": "string",
                            "maxLength": 4096,
                            "description": "Optional path (absolute or relative to the project) "
                            "of an image this change made or edited.",
                        },
                    },
                },
            },
            "tested": _report_list(
                "tested", REPORT_LIMITS["tested"], "One check.", "What you verified yourself in the emulator."
            ),
            "untested": _report_list(
                "untested",
                REPORT_LIMITS["untested"],
                "One check.",
                "What you did not check (sound, edge cases, the real Chromatic...).",
            ),
            "questions": {
                "type": "array",
                "maxItems": 6,
                "description": "Playtest questions for the user. Prioritize checks that need human judgement. "
                "Use the exact untested line or check ID. Give a short question, one positive answer and one "
                "or two specific problems as reply buttons, e.g. 'Can you hear the fanfare?', 'Clearly', "
                "['Too quiet', 'No sound']. The page adds Other and Skip.",
                "items": {
                    "type": "object",
                    "additionalProperties": False,
                    "required": ["check", "question", "works", "issues"],
                    "properties": {
                        "check": {"type": "string", "minLength": 1, "maxLength": REPORT_LIMITS["untested"]},
                        "question": {"type": "string", "minLength": 1, "maxLength": 140},
                        "works": {"type": "string", "minLength": 1, "maxLength": 32},
                        "issues": {
                            "type": "array",
                            "minItems": 1,
                            "maxItems": 2,
                            "items": {"type": "string", "minLength": 1, "maxLength": 32},
                        },
                    },
                },
            },
            "checks": {
                "type": "array",
                "maxItems": REPORT_COUNTS["checks"],
                "description": "The result of every check in docs/game/TEST-PLAN.md not marked superseded, on this "
                "build's ROM. A check you did not play on this ROM is 'not run', even if it passed on an earlier "
                "build; one the user must judge (sound, the real Chromatic) is 'needs review'.",
                "items": {
                    "type": "object",
                    "additionalProperties": False,
                    "required": ["id", "text", "result"],
                    "properties": {
                        "id": {
                            "type": "string",
                            "minLength": 1,
                            "maxLength": plan_checks.MAX_CHECK_ID,
                            "description": "The check's ID in the test plan, e.g. 'T3'.",
                        },
                        "text": {
                            "type": "string",
                            "minLength": 1,
                            "maxLength": REPORT_LIMITS["check"],
                            "description": "The check in a few words, e.g. 'Locked gate with 2 of 3 seeds'.",
                        },
                        "result": {"type": "string", "enum": list(CHECK_RESULTS)},
                        "evidence": {
                            "type": "string",
                            "minLength": 1,
                            "maxLength": 4096,
                            "description": "A recording of this ROM (recordingPath or session id) that shows the "
                            "result, for a check chromatic_playtest could not judge (its result is error).",
                        },
                    },
                },
            },
            "difficulty": {
                "type": "string",
                "minLength": 1,
                "maxLength": REPORT_LIMITS["difficulty"],
                "description": "Optional difficulty intent and concrete observations from this build. "
                "Leave balance judgments to the player.",
            },
            "finishRun": {
                "type": "string",
                "minLength": 1,
                "maxLength": 4096,
                "description": "The recordingPath (or session id) for a played F1 from power-on to the ending on this "
                "build's ROM: started with chromatic_emulator_run restart:true and recording:{}, no checkpoint "
                "restores, then stopped (outcome 'passed' when it reached the ending). Checked against the game's "
                "ROM.",
            },
            pipeline.OVERRIDE: {
                "type": "string",
                "minLength": 1,
                "maxLength": pipeline.MAX_OVERRIDE,
                "description": f"When ending early ({pipeline.REPORT_OVERRIDE_REASONS}), say why in a few words. "
                "The card shows the build unfinished, with this and what is not verified.",
            },
            "notes": _report_list("notes", REPORT_LIMITS["notes"], "One note.", "Things the user might notice."),
            "suggestions": _report_list(
                "suggestions",
                REPORT_LIMITS["suggestions"],
                "Phrased as the user's own request, e.g. 'Make it fly faster'.",
                "Next steps the user can pick.",
            ),
            "project": {
                "type": "string",
                "maxLength": 4096,
                "description": "Optional absolute project folder. Default: this chat's current project.",
            },
        },
        "required": ["title", "summary"],
        "additionalProperties": False,
    },
}


def _report_text(value, name: str, limit: int, problems: list) -> str | None:
    if not isinstance(value, str):
        problems.append(f"{name} must be a string.")
        return None
    text = " ".join(value.split())
    if not text:
        problems.append(f"{name} is empty.")
        return None
    if len(text) > limit:
        problems.append(f"{name} is {len(text)} characters; at most {limit}.")
        return None
    return text


def _report_asset(raw: str, root: Path | None) -> tuple[str | None, str | None]:
    """An absolute path for a change's image inside the project, or (None, why it was left out)."""
    text = raw.strip()
    if text.startswith("file://"):
        text = text[len("file://") :]
    candidate = Path(text).expanduser()
    if root is None:
        # Without this chat's game there is no folder to check it against: it could be another game's picture.
        return None, f"{raw}: this chat has no game project"
    if not candidate.is_absolute():
        candidate = root / candidate
    try:
        real = candidate.resolve()
        base = root.resolve()
    except (OSError, RuntimeError):
        return None, f"{raw}: not a usable path"
    if real != base and base not in real.parents:
        return None, f"{raw}: outside the project"
    if not real.is_file():
        return None, f"{raw}: no such file in the project"
    return str(real), None


def _report_checks(values, problems: list) -> list[dict]:
    """The reported test-plan checks, each ``{id, text, result}`` and its ``evidence`` when given; a problem for each
    malformed one."""
    if not isinstance(values, list):
        problems.append("checks must be a list of objects with id, text and result.")
        return []
    if len(values) > REPORT_COUNTS["checks"]:
        problems.append(f"checks has {len(values)} items; at most {REPORT_COUNTS['checks']}.")
        return []
    checks, seen = [], set()
    for index, check in enumerate(values, 1):
        where = f"checks[{index}]"
        if not isinstance(check, dict):
            problems.append(f"{where} must be an object with id, text and result.")
            continue
        problems += [
            f"{where} has unknown field {key!r}." for key in sorted(set(check) - {"id", "text", "result", "evidence"})
        ]
        identifier = _report_text(check.get("id"), f"{where}.id", plan_checks.MAX_CHECK_ID, problems)
        key = plan_checks.check_key(identifier or "")
        if identifier and key in seen:
            problems.append(f"{where}: {identifier} is reported twice.")
        seen.add(key)
        if check.get("result") not in CHECK_RESULTS:
            problems.append(f"{where}.result must be one of {', '.join(CHECK_RESULTS)}.")
        text = _report_text(check.get("text"), f"{where}.text", REPORT_LIMITS["check"], problems)
        item = {"id": identifier, "text": text, "result": check.get("result")}
        evidence = check.get("evidence")
        if evidence is not None:
            if isinstance(evidence, str) and evidence.strip() and len(evidence) <= 4096:
                item["evidence"] = evidence.strip()
            else:
                problems.append(f"{where}.evidence must be a recording's path or session id.")
        checks.append(item)
    return checks


def _questions(values, report: dict, problems: list[str], check_width: int) -> list[dict]:
    if not isinstance(values, list) or len(values) > 6:
        problems.append("questions must be a list of at most 6 questions.")
        return []
    available = set(report["untested"]) | {item["id"] for item in report["checks"]}
    result = []
    for index, item in enumerate(values, 1):
        where = f"questions[{index}]"
        if not isinstance(item, dict) or set(item) != {"check", "question", "works", "issues"}:
            problems.append(f"{where} needs check, question, works and issues.")
            continue
        check = _report_text(item["check"], f"{where}.check", check_width, problems)
        if not check or check not in available:
            problems.append(f"{where}.check must name a distinct untested line or check ID.")
            continue
        available.remove(check)
        issues = item["issues"]
        if not isinstance(issues, list) or not 1 <= len(issues) <= 2:
            problems.append(f"{where}.issues needs one or two answers.")
            continue
        question = _report_text(item["question"], f"{where}.question", 140, problems)
        works = _report_text(item["works"], f"{where}.works", 32, problems)
        issues = [_report_text(issue, f"{where}.issues", 32, problems) for issue in issues]
        choices = [works, *issues, "Other", "Skip"]
        if len({(choice or "").casefold() for choice in choices}) != len(choices):
            problems.append(f"{where} needs distinct answers, excluding Other and Skip.")
        result.append({"check": check, "question": question, "works": works, "issues": issues})
    return result


def _tally(report: dict) -> dict:
    """What a reply may claim of this report: its checks' IDs by result, and how long a finish run that reached
    the ending played."""
    tally = {
        result: [check["id"] for check in report["checks"] if check["result"] == result] for result in CHECK_RESULTS
    }
    tally = {result: ids for result, ids in tally.items() if ids}
    run = report.get("finishRun") or {}
    if run.get("outcome") == "passed" and isinstance(run.get("frames"), int):
        tally["finishRunSeconds"] = round(run["frames"] / FRAMES_PER_SECOND)
    return tally


def _shown(report: dict) -> dict[str, str]:
    """What the report shows passed on this ROM with its own evidence, ``{check ID: the recording}``: a check
    ``chromatic_playtest`` could not judge, verified with a recording (its ``playtest.verifiedBy``), and F1 reported
    passed with a finish run that ended passed."""
    shown = {
        check["id"]: check["playtest"]["verifiedBy"]
        for check in report["checks"]
        if (check.get("playtest") or {}).get("verifiedBy")
    }
    finish = plan_checks.check_key(plan_checks.FINISH_CHECK)
    run = report["finishRun"] or {}
    for check in report["checks"]:
        if (
            plan_checks.check_key(check["id"] or "") == finish
            and check["result"] == "passed"
            and run.get("outcome") == "passed"
        ):
            shown[check["id"]] = run["recordingPath"]
    return shown


def _held(root: Path | None, shown: dict[str, str], entry: dict | None) -> dict | None:
    """The pipeline gate's refusal for the report's game (``pipeline.gate``, the report's own evidence ``shown``
    counted), None when it may be reported. Nothing holds a chat with no project, or a folder the library does not
    know that has no ROM; a library game with no ROM is held like any other (a turn that built nothing says why)."""
    if root is None:
        return None
    if entry is None and finish_run.current_rom(root)[0] is None:
        return None
    return pipeline.gate("chromatic_build_report", root, (entry or {}).get("lastBuild"), list(shown))


def _checked_report(args: dict, root: Path | None, problems: list[str]) -> str:
    """The report as ``chromatic_build_report`` answers it, checked against the game ``root`` (None: no game)."""
    entry = host.registry().entry_for(str(root)) if root is not None else None
    limits = engines.of(engines.recorded(entry or {})).report
    widths = {
        **REPORT_LIMITS,
        "title": limits.title,
        "summary": limits.summary,
        "tested": limits.tested,
        "untested": limits.untested,
        "notes": limits.notes,
    }
    report: dict = {}
    for key in ("title", "summary"):
        if key not in args:
            problems.append(f"{key} is required.")
        else:
            report[key] = _report_text(args[key], key, widths[key], problems)
    warnings: list[str] = []
    changes = args.get("changes", [])
    report["changes"] = []
    if not isinstance(changes, list):
        problems.append("changes must be a list.")
    elif len(changes) > REPORT_COUNTS["changes"]:
        problems.append(f"changes has {len(changes)} items; at most {REPORT_COUNTS['changes']}.")
    else:
        for index, change in enumerate(changes, 1):
            where = f"changes[{index}]"
            if not isinstance(change, dict):
                problems.append(f"{where} must be an object with kind and text.")
                continue
            problems += [
                f"{where} has unknown field {key!r}." for key in sorted(set(change) - {"kind", "text", "asset"})
            ]
            if change.get("kind") not in REPORT_KINDS:
                problems.append(f"{where}.kind must be one of {', '.join(REPORT_KINDS)}.")
            item = {
                "kind": change.get("kind"),
                "text": _report_text(change.get("text"), f"{where}.text", limits.change, problems),
            }
            asset = change.get("asset")
            if asset is not None:
                if not isinstance(asset, str) or not asset.strip() or len(asset) > 4096:
                    problems.append(f"{where}.asset must be a file path.")
                else:
                    resolved, why = _report_asset(asset, root)
                    if resolved:
                        item["asset"] = resolved
                    else:
                        warnings.append(f"{where}.asset left out ({why}).")
            report["changes"].append(item)
    for key in ("tested", "untested", "notes", "suggestions"):
        values = args.get(key, [])
        count = limits.results if key == "tested" else REPORT_COUNTS[key]
        width = widths[key]
        report[key] = []
        if not isinstance(values, list):
            problems.append(f"{key} must be a list of strings.")
        elif len(values) > count:
            problems.append(f"{key} has {len(values)} items; at most {count}.")
        else:
            report[key] = [
                _report_text(value, f"{key}[{index}]", width, problems) for index, value in enumerate(values, 1)
            ]
    report["checks"] = _report_checks(args.get("checks", []), problems)
    if "questions" in args:
        report["questions"] = _questions(args["questions"], report, problems, limits.untested)
    report["difficulty"] = (
        _report_text(args["difficulty"], "difficulty", REPORT_LIMITS["difficulty"], problems)
        if "difficulty" in args
        else None
    )
    report["finishRun"] = None
    if "finishRun" in args:
        value = args["finishRun"]
        if not isinstance(value, str) or not value.strip() or len(value) > 4096:
            problems.append("finishRun must be a recording's path or session id.")
        elif root is None:
            problems.append("finishRun: this chat has no game project to check the recording against.")
        else:
            report["finishRun"], why = finish_run.read_run(root, value.strip())
            if why:
                problems.append(why)
    if root is not None:
        missed, unplanned = plan_problems(root, report["checks"], report["finishRun"], "finishRun" in args)
        problems += missed
        warnings += unplanned
        refuted, unplayed = playtest_problems(root, report["checks"])
        problems += refuted
        warnings += unplayed
    unfinished, why = pipeline.override(args.get(pipeline.OVERRIDE))
    if why:
        problems.append(why)
    shown = _shown(report)
    held = _held(root, shown, entry)
    # A direct chat can report F1 without a plan. Its unfinished result still belongs on the card.
    if not held and not unfinished:
        for check in report["checks"]:
            if plan_checks.check_key(check["id"] or "") == plan_checks.FINISH_CHECK and check["result"] != "passed":
                unfinished = f"F1 {check['result']}"
    if unfinished:
        report[pipeline.OVERRIDE] = unfinished
        report["notVerified"] = held["reasons"] if held else []
        if held:
            warnings.append(f"Reported unfinished ({unfinished}): {held['error']}")
    elif held and not problems:
        return json.dumps(held)
    elif held:
        problems.append(f"{held['error']} {held['nextStep']}")
    if problems:
        return json.dumps(
            {
                "ok": False,
                "code": "INVALID_REPORT",
                "problems": problems,
                "error": "The build report was not shown. " + " ".join(problems),
                "nextStep": "Fix every listed problem and call chromatic_build_report again with the whole report.",
            }
        )
    if root is not None:
        plan = plan_checks.read_plan(root) if shown else None
        rom_sha256 = finish_run.current_rom(root)[1] if plan is not None else None
        checks = playtest.verifications(root, plan, rom_sha256, shown) if rom_sha256 else {}
        playtest.report(root, report["finishRun"], checks)  # chromatic_present_game counts the checks on this ROM
    # The card shows each image as it is now, even after a later turn rewrites it (assets listens).
    announce.build_reported(
        game=game_id(root) if root else None,
        assets=[change["asset"] for change in report["changes"] if change.get("asset")],
    )
    answer = {
        "ok": True,
        "report": report,
        "reportedAt": time.time_ns() / 1_000_000,
        "project": str(root) if root else None,
        "message": REPORT_MESSAGE,
    }
    if tally := _tally(report):
        answer["tally"] = tally
        answer["message"] += TALLY_MESSAGE
    if warnings:
        answer["warnings"] = warnings
    return json.dumps(answer)


def build_report_handler(args: dict, **kwargs) -> str:
    """``chromatic_build_report``: check the turn's build card and hand it back for the Build page, which reads it
    from the tool call. Keeps only the checks it took on their own evidence and an accepted report's finishRun."""
    try:
        args = args if isinstance(args, dict) else {}
        if host.is_child(str(kwargs.get("session_id") or "")):
            return tool_error("Only the main conversation reports a build.", "PARENT_ONLY")
        problems: list[str] = []
        known = set(BUILD_REPORT_TOOL["parameters"]["properties"])
        problems += [f"Unknown field {key!r}." for key in sorted(set(args) - known)]
        root = None
        project = args.get("project")
        ids = [str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or "")]
        # A benchmark run's chat reports on its run's game only, and no other chat on a benchmark's game.
        mine, refused = runs.project_refusal(ids, project if isinstance(project, str) and project else None)
        if refused is not None:
            return tool_error(refused[1], refused[0], "Leave out project.")
        if mine is not None:
            root = Path(mine)
        elif project is not None:
            if (
                not isinstance(project, str)
                or not project.strip()
                or not Path(project).expanduser().is_absolute()
                or not Path(project).expanduser().is_dir()
            ):
                problems.append("project must be an absolute path of an existing project folder.")
            else:
                root = Path(project).expanduser()
                refused = other_game_refusal(
                    "chromatic_build_report",
                    root,
                    str(kwargs.get("conversation_id") or ""),
                    str(kwargs.get("session_id") or ""),
                )
                if refused:
                    return refused
        else:
            try:
                found = host.chat_project(str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
            except Exception:
                logger.debug("hermretro: no project for the build report", exc_info=True)
                found = None
            root = Path(found) if found and Path(found).is_dir() else None
            refused = root and other_game_refusal(
                "chromatic_build_report",
                root,
                str(kwargs.get("conversation_id") or ""),
                str(kwargs.get("session_id") or ""),
            )
            if refused:
                return refused
        with recordings.lock(root) if root is not None else nullcontext():
            return _checked_report(args, root, problems)
    except Exception as error:  # a handler must never raise
        logger.exception("chromatic_build_report failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


TOOLS = (Tool(BUILD_REPORT_TOOL, build_report_handler, step_words=None),)  # drawn as the turn's build card instead
