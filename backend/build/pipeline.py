from __future__ import annotations

from pathlib import Path

from . import finish_run, plan_checks, playtest, recovery
from ..game import freshness, play, project

__all__ = [
    "MAX_OVERRIDE",
    "OVERRIDE",
    "after_build",
    "check_summary",
    "gate",
    "override",
    "rom_state",
    "state",
    "plan_edit",
    "benchmark_ready",
]

OVERRIDE = "unfinished"
MAX_OVERRIDE = 160
FINISH_KEY = plan_checks.check_key(plan_checks.FINISH_CHECK)
OVERRIDE_STEP = (
    f"Only when the user asked for the game as it is now, before it passes, call again with {OVERRIDE}: their "
    "request in a few words."
)
REPORT_OVERRIDE_REASONS = (
    "a user request to see the game as it is, a failure you could not fix, or a turn that built nothing"
)
FINISH_WORDS = f"{plan_checks.FINISH_CHECK}, the one run from power-on the test plan describes,"
REBUILD = "Run chromatic_rom_build for this project, then call {tool} again."
REBUILD_PLAN = "Run chromatic_rom_build for this project, then chromatic_playtest {} on the new ROM."
RUN = "Run chromatic_playtest {}: it replays every bound check on this ROM."
FIX = (
    "For each failed check, look at its evidence images in chromatic_playtest's answer, fix the game, rebuild and run "
    "chromatic_playtest {} again; for a change made on purpose, play the check again with recording:{} and bind the "
    "new recording."
)
JUDGE = (
    "Fix what chromatic_playtest said about each check it could not judge and run it again, or verify it yourself "
    "on this ROM and give the recording that shows it as that check's evidence in chromatic_build_report; its "
    "binding stays for the next build."
)
BIND_FINISH = (
    f"Play {plan_checks.FINISH_CHECK} as the test plan says from a fresh boot (chromatic_emulator_run restart:true, "
    'recording:{}), stop it with chromatic_emulator_recording {"action":"stop","outcome":"passed"}, bind it with '
    f'chromatic_playtest {{"action":"bind","check":"{plan_checks.FINISH_CHECK}","recording":<its recordingPath>}} '
    f"and run chromatic_playtest {{}}; when no replay can judge it, give that recording as finishRun with "
    f"{plan_checks.FINISH_CHECK} passed in chromatic_build_report instead."
)
EVIDENCE_COUNTS = "chromatic_present_game counts what a chromatic_build_report accepted with that evidence on this ROM."
NO_RECORD = "No chromatic_rom_build of this game is on record, so its ROM may not be the game as its sources stand."
UNKNOWN_SOURCES = (
    "What the last chromatic_rom_build was built from is not on record (game files changed while it ran, or it ran "
    "before hermretro kept that), so its ROM may not be the game as its sources stand."
)
CHANGED = "Game files changed after the last build, so the ROM is not the game as its sources stand."
UNBUILDABLE = (
    "The game's sources cannot be built as they stand (a link, a special file, or more than a build reads from its "
    "gbdk.json, src/ and assets/: chromatic_rom_build names it), so the ROM is not the game as its sources stand."
)


def rom_state(root: Path, last_build: dict | None, sources: str | None = None) -> dict:
    """The game's ROM as ``{path, sha256, problem}``: ``problem`` says why it is not the last build of the sources as
    they stand (None when it is); a game without its source is its checked ROM (``play.verified``). Otherwise the
    library's record of the last build decides: none, a failed one, another ROM
    than it made, no record of its ROM or sources, or sources whose digest is not the one now (``sources``, else
    computed; for a game written in C, none where its build is refused). Only digests count: file times never pass a
    ROM."""
    root = Path(root)
    if play.rom_only_record(root) is not None:
        found = play.verified(root)
        if found is None:
            return {"path": None, "sha256": None, "problem": play.no_shell_rom(root)}
        return {"path": str(root / found["relative"]), "sha256": found["sha256"], "problem": None}
    rom, sha256, why = finish_run.current_rom(root)
    if why or rom is None:
        return {"path": None, "sha256": None, "problem": "This game has no readable ROM in build/ yet."}
    last = last_build if isinstance(last_build, dict) else None
    problem = None
    if last is None:
        problem = NO_RECORD
    elif last.get("ok") is False:
        problem = "The last chromatic_rom_build of this game failed, so its ROM is an older build."
    elif isinstance(last.get("sha256"), str) and last["sha256"] != sha256:
        problem = "The ROM in build/ is not the one the last chromatic_rom_build made."
    elif not isinstance(last.get("sha256"), str) or not isinstance(last.get("sources"), str):
        problem = UNKNOWN_SOURCES
    else:
        current = sources or freshness.source_digest(root)
        if current is None and project.written_in_c(root):
            problem = UNBUILDABLE
        elif current != last["sources"]:
            problem = CHANGED
    return {"path": str(rom), "sha256": sha256, "problem": problem}


def checks_state(root: Path, rom_sha256: str | None, shown=()) -> dict | None:
    """The test plan's bound checks by their result on the ROM ``rom_sha256`` (``passed``, ``sampled``, ``failed``,
    ``error``, ``notRun``: no result that stands on it, ``verified``: one a build report showed passed on this ROM
    with its own evidence, ``shown`` (check IDs) or kept (``playtest.verified``), that had no result or an
    ``error``), the open checks with no binding (``unbound``) or one made before their words changed (``stale``),
    ``finish`` (F1 when the plan lists it open, else None) and ``finishUnbound`` (F1 waits for a binding or evidence).
    None for a game without a test plan."""
    plan = plan_checks.read_plan(Path(root))
    if plan is None:
        return None
    return _results(plan, playtest.read(Path(root)), rom_sha256, shown)


def _results(plan, state, rom_sha256, shown=()):
    cover = playtest.coverage(plan, state)
    results = playtest.current(plan, state, rom_sha256)
    shown = {plan_checks.check_key(identifier) for identifier in shown} | playtest.verified(plan, state, rom_sha256)
    checks: dict = {name: [] for name in ("passed", "sampled", "verified", "failed", "error", "notRun")}
    for identifier in cover["bound"]:
        key = plan_checks.check_key(identifier)
        result = (results.get(key) or {}).get("result") or "notRun"
        checks["verified" if result in ("error", "notRun") and key in shown else result].append(identifier)
    finish = next((check for check in plan.checks if plan_checks.check_key(check) == FINISH_KEY), None)
    gaps = cover["unbound"] + cover["stale"]
    waiting = finish in gaps
    checks["verified"].extend(identifier for identifier in gaps if plan_checks.check_key(identifier) in shown)
    checks.update(
        unbound=cover["unbound"], stale=cover["stale"], finish=finish, finishUnbound=waiting and FINISH_KEY not in shown
    )
    return checks


def plan_edit(root: Path):
    return recovery.options(root)


def _stale(checks):
    return [i for i in checks["stale"] if i not in checks["verified"]]


def benchmark_ready(where):
    checks = where["checks"]
    return bool(
        where["ready"]
        and checks
        and not (set(checks["unbound"] + checks["stale"]) - set(checks["verified"]))
        and (checks["passed"] or checks["sampled"] or checks["verified"])
    )


def state(root: Path, last_build: dict | None, shown=(), sources: str | None = None) -> dict:
    """Where the game stands: ``{rom, checks, ready}`` (``checks`` None without a test plan). Ready means the ROM is
    the last build of the current sources and every bound check passed on it (sampled counts, as the build report
    takes it), F1 among them when the plan lists it; ``shown`` as ``checks_state``, ``sources`` as ``rom_state``."""
    rom = rom_state(root, last_build, sources)
    checks = checks_state(root, rom["sha256"], shown)
    ready = rom["problem"] is None and not (
        checks
        and (_stale(checks) or checks["failed"] or checks["error"] or checks["notRun"] or checks["finishUnbound"])
    )
    return {"rom": rom, "checks": checks, "ready": ready}


def gate(
    tool: str, root: Path, last_build: dict | None, shown=(), sources: str | None = None, *, benchmark=False
) -> dict | None:
    """None when ``tool`` may present or report the game (``state`` is ready); else its refusal, ``{ok: false, code,
    error, reasons, nextStep, pipeline}``: ``BUILD_FIRST`` while the ROM is not the last build of the current sources
    (its results would be of another game), ``PLAYTEST_FIRST`` while a bound check or F1 has not passed on it.
    ``reasons`` are what is not verified, one sentence each."""
    where = state(root, last_build, shown, sources)
    ready = benchmark_ready(where) if benchmark else where["ready"]
    if ready:
        return None
    rom, checks = where["rom"], where["checks"]
    if rom["problem"]:
        return _refusal(
            tool, "BUILD_FIRST", [rom["problem"]], [REBUILD_PLAN if checks else REBUILD.format(tool=tool)], where
        )
    reasons, steps = [], []
    if not checks:
        return _refusal(
            tool,
            "PLAYTEST_FIRST",
            ["No test plan for this benchmark."],
            ["Write docs/game/TEST-PLAN.md, bind and replay its checks."],
            where,
        )
    stale = _stale(checks)
    if stale:
        reasons.append(f"Changed since binding: {_names(stale)}.")
        steps.append('Review chromatic_playtest {"action":"status"} for targeted rechecks.')
    if benchmark:
        missing = [i for i in checks["unbound"] if i not in checks["verified"]]
        if missing or (where["ready"] and not checks["verified"]):
            reasons.append(f"Benchmark needs evidence for {_names(missing) or 'a nonempty test plan'}.")
            steps.append("Record, bind and replay the missing checks.")
    if checks["notRun"]:
        reasons.append(f"{_names(checks['notRun'])} {_has(checks['notRun'])} no result on this ROM.")
        steps.append(RUN)
    if checks["failed"]:
        reasons.append(f"{_names(checks['failed'])} failed on this ROM.")
        steps.append(FIX)
    if checks["error"]:
        reasons.append(f"chromatic_playtest could not judge {_names(checks['error'])} on this ROM.")
        steps.append(JUDGE)
    if checks["finishUnbound"] and checks["finish"] not in stale:
        reasons.append(f"{FINISH_WORDS} is bound to none.")
        steps.append(BIND_FINISH)
    if tool == "chromatic_present_game" and (checks["error"] or checks["finishUnbound"]):
        steps.append(EVIDENCE_COUNTS)
    refused = _refusal(tool, "PLAYTEST_FIRST", reasons, steps, where)
    if stale:
        refused["recovery"] = recovery.options(root, stale)
    return refused


def _refusal(tool: str, code: str, reasons: list[str], steps: list[str], where: dict) -> dict:
    override = OVERRIDE_STEP
    if tool == "chromatic_build_report":
        override = (
            f"If the turn must end now, retry chromatic_build_report with {OVERRIDE} only for "
            f"{REPORT_OVERRIDE_REASONS}. Give the reason in a few words."
        )
    elif tool == "chromatic_present_game":
        override = f"For a first-level review, pass {OVERRIDE} with that reason. Outside that review: " + OVERRIDE_STEP
    return {
        "ok": False,
        "code": code,
        "error": f"{tool} waits until the game's latest build passes its checks: " + " ".join(reasons),
        "reasons": reasons,
        "nextStep": " ".join([*steps, override]),
        "pipeline": where,
    }


def _names(identifiers: list[str]) -> str:
    return ", ".join(identifiers)


def _has(identifiers: list[str]) -> str:
    return "has" if len(identifiers) == 1 else "have"


def override(value) -> tuple[str | None, str | None]:
    """The override argument checked: ``(the request, None)``, ``(None, None)`` when absent, or ``(None, why not)``."""
    if value is None:
        return None, None
    if isinstance(value, str) and value.strip() and len(value.strip()) <= MAX_OVERRIDE:
        return " ".join(value.split()), None
    return None, f"{OVERRIDE} must be the user's request in 1 to {MAX_OVERRIDE} characters."


def _pending(root: Path, plan: plan_checks.Plan, sha: str | None) -> dict:
    """One snapshot for build feedback, status and partial replays. Never change the delivery gate."""
    saved = playtest.read(root)
    checks = _results(plan, saved, sha)
    pending = {}
    for group in ("failed", "error", "stale", "unbound", "sampled"):
        ids = [value for value in checks[group] if value not in checks["verified"]]
        if ids:
            pending[group] = ids
    for identifier in checks["notRun"]:
        key = plan_checks.check_key(identifier)
        recording = saved["bindings"][key].get("recording")
        if not isinstance(recording, str) or not recording or not (root / recording).is_dir():
            group = "unrecorded"
        else:
            group = "staleResults" if key in saved["results"] else "notRun"
        pending.setdefault(group, []).append(identifier)
    return {"rom": sha, "passed": len(checks["passed"]), "verified": len(checks["verified"]), "review": pending}


def _next_steps(review: dict) -> str:
    steps = []
    if review.get("failed") or review.get("error"):
        steps.append("Inspect failed/error evidence, fix and rebuild. Use replayChecks:true for full replay.")
    if review.get("staleResults") or review.get("notRun"):
        steps.append("For pending results run chromatic_playtest {} on this ROM.")
    if review.get("stale"):
        steps.append("Review changed checks via chromatic_playtest action status for targeted rechecks.")
    if review.get("unbound") or review.get("unrecorded"):
        steps.append(
            "For unbound, changed or missing recordings, play with recording:{} and bind each recording's checks in one call."
        )
    if any(
        plan_checks.check_key(i) == FINISH_KEY for k in ("unbound", "stale", "unrecorded") for i in review.get(k, [])
    ):
        steps.append("F1 needs a whole run stopped as passed.")
    if review.get("sampled"):
        steps.append("Sampled matches cover retained frames only.")
    return " ".join(steps)


def after_build(root: Path, arguments: dict, rom_sha256: str | None) -> dict | None:
    """Outstanding evidence only for the selected game's exact successful build."""
    root = Path(root)
    if not project.game_build(root, arguments if isinstance(arguments, dict) else {}):
        return None
    _, sha, why = finish_run.current_rom(root)
    plan = plan_checks.read_plan(root)
    if why or plan is None or not rom_sha256 or sha != rom_sha256:
        return None
    review = _pending(root, plan, sha)["review"]
    if not review:
        return None
    # Keep the existing unbound list for ordinary checks and identify the whole-run requirement separately.
    answer = {"staleResults": [], "notRun": [], "unbound": [], **review, "nextStep": _next_steps(review)}
    if any(plan_checks.check_key(i) == FINISH_KEY for i in answer["unbound"]):
        answer["finishUnbound"] = True
        answer["unbound"] = [i for i in answer["unbound"] if plan_checks.check_key(i) != FINISH_KEY]
    return answer


def check_summary(root: Path, *, full: bool = False) -> dict | None:
    """Full lists on request. Keep recovery notes small even for a long plan."""
    plan = plan_checks.read_plan(root)
    if plan is None:
        return None
    _, sha, why = finish_run.current_rom(root)
    summary = _pending(root, plan, sha)
    if full:
        summary["nextStep"] = why or _next_steps(summary["review"])
        if stale := summary["review"].get("stale"):
            summary["recovery"] = recovery.options(root, stale, limit=3)
    else:
        summary["review"] = {k: {"count": len(ids), "ids": ids[:8]} for k, ids in summary["review"].items()}
    return summary
