"""Tool description and arguments for binding and replaying a test plan."""

from .. import plan_checks, playtest_expectations

ACTIONS = ("run", "bind", "unbind", "status", "recheck")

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
