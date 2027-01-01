"""Schema and shared validation limits for the build report tool."""

from ...system import engines
from .. import pipeline, plan_checks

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
