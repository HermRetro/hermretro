"""Local recovery for HermRetro authoring. A safety copy never becomes a build or delivery candidate."""

from __future__ import annotations

import hashlib
import json
import logging
import stat
from pathlib import Path

from ..game import play
from . import checkpoints, pipeline, plan_checks, playtest, replay_repair

__all__ = ["bound", "preserve", "progress", "repair", "status"]

COPY = checkpoints.VERIFIED
logger = logging.getLogger(__name__)


def _regular(path: Path) -> bool:
    try:
        info = path.lstat()
        return stat.S_ISREG(info.st_mode) and info.st_nlink == 1 and path.resolve() == path
    except (OSError, RuntimeError):
        return False


def preserve(root: Path, answer: dict, last_build: dict | None = None) -> dict:
    """Only a complete, retained replay of the selected cartridge can replace the safety copy."""
    checks = answer.get("checks")
    if not answer.get("ok") or not checks or "review" not in answer:
        return {}
    if (
        answer["review"]
        or answer.get("unrecorded")
        or any(
            item["result"] != "passed" or any(note.startswith("Not kept:") for note in item.get("notes", []))
            for item in checks
        )
    ):
        return {}
    if not _regular(plan_checks.plan_path(root)):
        return {}
    plan = plan_checks.read_plan(root)
    if not plan or plan.unreadable:
        return {}
    expected = {plan_checks.check_key(identifier) for identifier in plan.checks}
    if {plan_checks.check_key(item["id"]) for item in checks} != expected:
        return {}
    rom = answer["rom"]
    sha = rom["sha256"]
    if rom["path"] != str(root / "build/game.gbc") or not _regular(root / "build/game.gbc"):
        return {}
    state = pipeline.checks_state(root, sha)
    if not state or {plan_checks.check_key(identifier) for identifier in state["passed"]} != expected:
        return {}
    data = play.read_rom(root, "build/game.gbc")
    if not data or hashlib.sha256(data).hexdigest() != sha:
        return {"recoveryWarning": "ROM changed or unavailable. No safety copy made."}
    checkpoints.save(root, COPY, data, last_build)
    return {"recoveryRom": COPY.as_posix()}


def bound(root: Path, last_build: dict | None) -> dict:
    """Capture a fully bound attempt without interrupting play or claiming a replay pass."""
    if not _regular(plan_checks.plan_path(root)) or not _regular(root / "build/game.gbc"):
        return {}
    plan = plan_checks.read_plan(root)
    if not plan or plan.unreadable or not plan.checks:
        return {}
    state = playtest.read(root)
    if playtest.coverage(plan, state)["bound"] != list(plan.checks):
        return {}
    data = play.read_rom(root, "build/game.gbc")
    if not data:
        return {}
    sha = hashlib.sha256(data).hexdigest()
    results = playtest.current(plan, state, sha)
    for identifier in plan.checks:
        key = plan_checks.check_key(identifier)
        if key in results:
            if results[key]["result"] != "passed":
                return {}
        elif state["bindings"][key].get("romSha256") != sha:
            return {}
    if checkpoints.saved(root / COPY) == sha:
        return {}
    checkpoints.save(root, checkpoints.BOUND, data, last_build)
    return {
        "boundRom": str(checkpoints.BOUND),
        "beforeEdits": "Unverified. Finish recording and run chromatic_playtest {} before gameplay changes.",
    }


def repair(root: Path, answer: dict) -> dict:
    return replay_repair.suggest(root, answer["rom"]["sha256"], answer["checks"])


def status(root: Path, summary: dict) -> dict:
    """Status is read-only, including after compaction or a failed rebuild."""
    result = {}
    if snapshots := checkpoints.compare(root):
        result["safetyCopies"] = snapshots
        result["restoreHint"] = "Review previous lines before editing. Rebuild with replayChecks:true to verify."
    if summary.get("review", {}).get("failed"):
        result.update(replay_repair.suggest(root, summary["rom"]))
    return result


def _open_checks(root: Path, review: dict) -> str:
    plan = plan_checks.read_plan(root)
    if not plan:
        return ""
    # Bounded excerpts distinguish unfinished mechanics even when the original plan left context.
    groups = []
    examples = []
    for group, detail in review.items():
        ids = detail["ids"]
        more = detail["count"] - len(ids[:3])
        groups.append(f"{group} {','.join(ids[:3])}" + (f" +{more}" if more else ""))
        for identifier in ids[:2]:
            if len(examples) < 2 and (words := plan.definitions.get(plan_checks.check_key(identifier))):
                examples.append(f"{identifier} {json.dumps(words[:80], ensure_ascii=False)}")
    return ". ".join([*groups, *examples, "Details via chromatic_playtest action status."])


def _budget(root: Path, review: dict, remaining: int) -> str:
    """A planning estimate, never an iteration limit or a substitute for replay."""
    if remaining <= 3:
        return ""
    if not review:
        return (
            "Late edits can invalidate passing routes. Allow time to rebuild and replay before delivery."
            if remaining <= 20
            else ""
        )
    record = ("unbound", "unrecorded", "stale")
    count = sum(review.get(k, {}).get("count", 0) for k in record)
    fixes = sum(review.get(k, {}).get("count", 0) for k in ("failed", "error", "sampled"))
    finish = any(
        plan_checks.check_key(i) == plan_checks.FINISH_CHECK for k in record for i in review.get(k, {}).get("ids", [])
    )
    # Allow for boot, replay and delivery, plus work per missing recording or failed check.
    reserve = 6 + count * 4 + fixes * 2 + (12 if finish else 0)
    # A failed endpoint deep in a recording can take several moves to repair. Count the
    # suffix once per attempt, even if several assertions on the way out failed together.
    long_routes = set()
    if "failed" in review:
        bindings = playtest.read(root)["bindings"]
        for identifier in review["failed"]["ids"]:
            binding = bindings.get(plan_checks.check_key(identifier), {})
            stop = binding.get("toActionIndex")
            if type(stop) is int and stop >= 500:
                long_routes.add((binding.get("sessionId"), binding.get("branchId")))
    reserve += 8 * len(long_routes)
    advice = [
        f"Consider reserving ~{reserve} iterations for verification and delivery."
        if reserve < remaining
        else "Prioritize verification now. Report gaps if time runs short."
    ]
    if fixes:
        advice.append("Inspect failing or sampled checks before replay.")
        if "failed" in review:
            advice.append("Use action status for a repair prefix and source comparison.")
            if long_routes:
                advice.append("Allow extra time for long recordings. Retry affected checks first.")
    if count:
        advice.append(
            'Record with recording:{} and bind checkpoints together via chromatic_playtest action bind, bindings.'
        )
        if finish:
            advice.append("F1 needs a whole run stopped as passed.")
    elif not fixes:
        advice.append("Replay bound checks with chromatic_playtest {} before more edits.")
    return " ".join(advice)


def progress(root: Path, last_build: dict | None, *, remaining: int | None = None, budget_only=False) -> str:
    """Recover from disk on resume or a budget milestone, without relying on chat history."""
    parts = []
    try:
        if root.resolve() != root or (root / "build").is_symlink() or (root / ".hermretro").is_symlink():
            return ""
        summary = (
            pipeline.check_summary(root, id_limit=plan_checks.MAX_CHECKS)
            if _regular(plan_checks.plan_path(root))
            else None
        )
        if remaining is not None and summary and (summary["review"] or summary["passed"]):
            advice = _budget(root, summary["review"], remaining)
            if advice:
                parts.append(advice)
        if budget_only:
            if parts and summary["review"]:
                ids = [i for group in summary["review"].values() for i in group["ids"]]
                parts.append("Open: " + ", ".join(ids[:4]) + (f" +{len(ids) - 4}" if len(ids) > 4 else "") + ".")
            return " ".join(parts)
        if last_build:
            current = pipeline.rom_state(root, last_build)
            if current["problem"]:
                parts.append("Last build failed." if last_build.get("ok") is False else "No current build.")
            else:
                parts.append(f"Current build {current['sha256'][:12]}.")
        if summary and summary["review"]:
            parts.append(_open_checks(root, summary["review"]))
        elif summary and summary["passed"]:
            parts.append(f"{summary['passed']} passed on disk ROM.")
        if saved := checkpoints.saved(root / COPY):
            parts.append(f"Safety copy {saved[:12]} for comparison only: chromatic_emulator_run romPath={COPY}.")
        if (candidate := checkpoints.saved(root / checkpoints.BOUND)) and candidate != saved:
            parts.append(f"Unverified bound copy {candidate[:12]}. Compare via chromatic_playtest action status.")
    except Exception:
        logger.debug("Could not recover build progress", exc_info=True)
    return " ".join(parts)
