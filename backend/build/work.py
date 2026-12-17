"""Check stage outputs outside the registry lock and commit against the same assignment."""

from __future__ import annotations

import hashlib
import json
from datetime import datetime
from functools import lru_cache
from pathlib import Path

from ..game import freshness, game_card, game_cover, project
from ..system import paths
from ..system.safe_io import read_nofollow
from . import documents, finish_run, pipeline, plan_checks, plan_stages, playtest, workflow
from .plan_stages import StageError


__all__ = ["delivery", "receipt"]


def _active(bound):
    plan = plan_stages.state(bound)
    if not plan or plan.get("closed") or "version" not in plan:
        raise StageError("NO_PLAN", "No active first build in this conversation.")
    if plan["version"] != 1:
        raise StageError("UNSUPPORTED", workflow.assignment(plan))
    return plan


@lru_cache(maxsize=1)
def _template_art() -> frozenset[str]:
    manifest = json.loads(paths.ENGINE_MANIFEST.read_text(encoding="utf-8"))
    return frozenset(
        item["sha256"]
        for item in manifest["entries"]
        if item["path"].startswith("examples/") and item["path"].lower().endswith(".png")
    )


def _art(root: Path) -> bool:
    for file in freshness.source_files(root) or ():
        if file.suffix.lower() != ".png" or not file.is_relative_to(root / "assets"):
            continue
        try:
            data, _ = read_nofollow(file, max_bytes=2 * 1024 * 1024)
            if hashlib.sha256(data).hexdigest() in _template_art():
                continue
            if len(data) < 33 or not all(int.from_bytes(data[i : i + 4], "big") for i in (16, 20)):
                continue
            game_cover.decode_png(data)
            return True
        except (OSError, game_cover.PngError):
            continue
    return False


def output(bound, stage: str, *, review=False) -> dict:
    if not bound or "workflow" not in bound or stage == "brief":
        return {}
    plan = _active(bound)
    if not bound.get("projectRoot"):
        raise StageError("NO_PROJECT", "Create the approved project first.")
    root = Path(bound["projectRoot"])
    if project.game_kind(root) != plan["engine"]:
        raise StageError("WRONG_ENGINE", "Restore the original project descriptor before continuing.")
    if stage == "art" and not _art(root):
        raise StageError("INVALID", "Add original PNG art to assets/ first. Starter art does not count.")
    if stage == "cover" and not review and not game_cover.check_cover(game_cover.cover_path(root))["ok"]:
        raise StageError("INVALID", "Set the cover with chromatic_game_info first.")
    if not workflow.BY_NAME[stage].needs_rom:
        return {}
    last = bound.get("lastBuild")
    rom = pipeline.rom_state(root, last)
    if rom["problem"] or not last or not last.get("sources"):
        raise StageError("BUILD_FIRST", rom["problem"] or "Build the game first.")
    if plan.get("revisedAt") and (last.get("t") or 0) < plan["revisedAt"]:
        raise StageError("BUILD_FIRST", "Build the revised game with chromatic_rom_build first.")
    if stage == "level" and review:
        preview = (bound.get("presented") or {}).get("unfinished") or {}
        if preview.get("reviewRom") != rom["sha256"] or preview.get("revision") != plan["revision"]:
            raise StageError(
                "PREVIEW_FIRST", "Show this level with chromatic_present_game and unfinished before review."
            )
    if stage in ("build", "verify", "deliver"):
        data = game_card.load(root)
        card = game_card.status(root, data=data, strict=True)
        if not card["complete"]:
            raise StageError("GAME_INFO_INCOMPLETE", game_card.next_step(card["missing"]))
        controls = data.get("controls")
        mapped = (
            {key.casefold() for key, action in controls.items() if isinstance(action, str) and action.strip()}
            if isinstance(controls, dict)
            else set()
        )
        missing = [row["button"] for row in plan["brief"]["controls"] if row["button"].casefold() not in mapped]
        if missing:
            raise StageError(
                "GAME_INFO_INCOMPLETE", "Set these approved controls with chromatic_game_info: " + ", ".join(missing)
            )
        if "cover" in plan["picked"]:
            image = plan["cards"]["cover"]["options"][plan["picked"]["cover"]]["image"]
            if card["cover"]["sha256"] != Path(image).stem:
                raise StageError("INVALID", "Set the approved cover with chromatic_game_info.")
    return {"rom": rom["sha256"], "sources": last["sources"]}


def _coverage(plan, rows):
    if not isinstance(rows, list) or len(rows) != len(plan["requirements"]):
        raise StageError("COVERAGE", "Map each approved requirement exactly once to passing test IDs.")
    coverage = {}
    for row in rows:
        name = row.get("requirement") if isinstance(row, dict) else None
        checks = row.get("checks") if isinstance(row, dict) else None
        if (
            not isinstance(name, str)
            or name not in plan["requirements"]
            or name in coverage
            or not isinstance(checks, list)
            or not 1 <= len(checks) <= plan_checks.MAX_CHECKS
            or not all(isinstance(item, str) and plan_checks.CHECK_ID.fullmatch(item) for item in checks)
        ):
            raise StageError("COVERAGE", "Use one entry per requirement, each with one or more check IDs.")
        coverage[name] = [plan_checks.check_key(item) for item in checks]
    return coverage


def _proof(bound, coverage, *, preparing=False, shown=()):
    stamp = output(bound, "verify")
    root = Path(bound["projectRoot"])
    tests = plan_checks.read_plan(root)
    plan = _active(bound)
    if not tests or not tests.checks:
        raise StageError("COVERAGE", "Add the required checks to docs/game/TEST-PLAN.md.")
    state = playtest.read(root)
    checks, results = pipeline.assess(
        root, tests, state, stamp["rom"], shown, first_build=True, since=int(plan.get("revisedAt", 0) * 1000)
    )
    # A first build needs a current replay even if a prior report has evidence.
    bound_checks = {plan_checks.check_key(key) for key in playtest.coverage(tests, state)["bound"]}
    evidence = {}
    for key in tests.definitions:
        if key not in bound_checks:
            evidence[key] = "recording"
        elif playtest.state_check(state["bindings"][key].get("expect", {})):
            evidence[key] = "state"
            if results.get(key, {}).get("result") not in ("passed", "sampled"):
                raise StageError("PLAYTEST_FIRST", f"Pass the state assertion for {key} on this ROM first.")
        else:
            evidence[key] = "visual"
    unplayed = bound_checks - results.keys()
    if unplayed:
        raise StageError("PLAYTEST_FIRST", "Replay the current bindings: " + ", ".join(sorted(unplayed)))
    passed = {plan_checks.check_key(key) for group in ("passed", "sampled", "verified") for key in checks[group]}
    # Only errors and F1 can be resolved by a report's own recording. Hold delivery until it arrives.
    deferred = {plan_checks.check_key(key) for key in checks["error"]}
    if checks["finishUnbound"]:
        deferred.add(plan_checks.FINISH_CHECK)
    required = {key for keys in coverage.values() for key in keys}
    missing = required - passed - (deferred if preparing else set())
    if missing or checks["failed"] or checks["notRun"] or (deferred and not preparing):
        names = sorted(missing | set(checks["failed"] + checks["notRun"]) | deferred)
        raise StageError("PLAYTEST_FIRST", "Bind and pass these checks on this ROM: " + ", ".join(names))
    definitions = {key: hashlib.sha256(words.encode()).hexdigest() for key, words in tests.definitions.items()}
    previous = plan.get("previousScope")
    if previous:
        prior = set(previous["checks"])
        for name in coverage.keys() - set(previous["requirements"]):
            if all(definitions.get(key) in prior for key in coverage[name]):
                raise StageError("COVERAGE", f"Add or revise a check for {name} and replay it on the current ROM.")
    # A report can supply evidence for an error or an unbound F1 without changing the underlying replay.
    replays = {
        key: {
            "binding": (state["bindings"].get(key) or {}).get("revision"),
            "result": results.get(key, {}).get("result"),
            "ranAt": results.get(key, {}).get("ranAt"),
        }
        for key in definitions
    }
    proof = {**stamp, "definitions": definitions, "coverage": coverage, "replays": replays}
    # Keep existing delivery receipts comparable across an upgrade.
    if "proof" not in plan or "evidence" in plan["proof"]:
        proof["evidence"] = evidence
    return proof, bool(deferred)


def _visual_reasons(rows, proof):
    reasons = {}
    for row in rows:
        name = row["requirement"]
        if not any(proof["evidence"].get(key) == "state" for key in proof["coverage"][name]):
            reason = plan_stages.text(row.get("visualReason"), 200)
            if not reason:
                raise StageError(
                    "COVERAGE",
                    f"Explain what the recording shows for {name} and why state is unavailable in visualReason (1–200 characters).",
                )
            reasons[name] = reason
    return reasons


def _save(registry, find, before, change):
    def commit(plan, bound):
        if any(before.get(key) != bound.get(key) for key in ("workflow", "projectRoot", "lastBuild", "session")):
            raise StageError("STALE", "This assignment changed. Read the current work status.")
        change(plan)

    return plan_stages._change(registry, find, commit, bound=True)


def status(registry, find):
    bound = find(registry.load())
    plan = _active(bound)
    documents.sync(registry, bound)
    if workflow.current(plan) != "deliver" or plan["held"]:
        return workflow.details(plan)
    try:
        proof, _ = _proof(bound, plan["proof"]["coverage"], preparing=plan.get("needsReport", False))
        if proof == plan["proof"]:
            return workflow.details(plan)
    except StageError:
        pass

    def reopen(work):
        work["completed"].pop("verify")
        work.pop("proof")
        work["receipts"] = []

    return workflow.details(_save(registry, find, bound, reopen))


def submit(registry, find, args):
    bound = find(registry.load())
    plan = _active(bound)
    stage = workflow.current(plan)
    if type(args.get("revision")) is not int or args["revision"] != plan["revision"]:
        raise StageError("STALE", "Read the current revision with chromatic_work_status.")
    if plan["held"] or stage in workflow.reviews(plan) or stage in ("deliver", "done") or args.get("stage") != stage:
        raise StageError("WRONG_STAGE", f"Current stage: {stage}. " + workflow.assignment(plan))
    summary = plan_stages.text(args.get("summary"), 300)
    if not summary:
        raise StageError("INVALID", "Summarize this stage's outcome in 1 to 300 characters.")
    if stage == "verify":
        proof, deferred = _proof(bound, _coverage(plan, args.get("coverage")), preparing=True)
        result = {
            "rom": proof["rom"],
            "sources": proof["sources"],
            "visualReasons": _visual_reasons(args["coverage"], proof),
        }
    else:
        result = output(bound, stage)

    def advance(work):
        work["completed"][stage] = {"summary": summary, **result}
        if stage == "verify":
            work.update(proof=proof, needsReport=deferred, receipts=[])
            work["verifiedScope"] = {
                "revision": work["revision"],
                "requirements": list(work["requirements"]),
                "checks": list(proof["definitions"].values()),
            }

    updated = _save(registry, find, bound, advance)
    return {
        "stage": workflow.current(updated),
        "revision": updated["revision"],
        "completed": stage,
        "nextStep": workflow.assignment(updated),
    }


def delivery(bound, tool, *, unfinished=None, shown=(), checks=None, finish=None):
    """Authorize a first delivery. Return its immutable identity for the post-success receipt."""
    plan = _active(bound)
    if plan["held"] or workflow.current(plan) == "brief":
        raise StageError("WRONG_STAGE", "Wait for the user's approval first.")
    if (shown or finish) and plan.get("revisedAt"):
        # The report's own timestamp says nothing about when its evidence was recorded.
        # A finish run and the evidence credited for an F1 replay error can be different recordings.
        recordings = {
            verified: check["id"]
            for check in checks or ()
            if (verified := (check.get("playtest") or {}).get("verifiedBy"))
        }
        if finish:
            recordings[finish["recordingPath"]] = "finishRun"
        for path, key in recordings.items():
            _, manifest, _ = finish_run.find_recording(Path(bound["projectRoot"]), path)
            try:
                created = datetime.fromisoformat((manifest or {}).get("createdAt", ""))
                fresh = created.tzinfo is not None and created.timestamp() >= plan["revisedAt"]
            except (ValueError, TypeError, OSError, OverflowError):
                fresh = False
            if not fresh:
                raise StageError("STALE", f"Record {key} again after the revised brief.")
    if unfinished:
        return None
    if workflow.current(plan) != "deliver":
        raise StageError("WRONG_STAGE", "Finish the current assignment before final delivery.")
    proof, _ = _proof(bound, plan["proof"]["coverage"], shown=shown)
    if proof != plan["proof"]:
        raise StageError("STALE", "The verified build changed. Read chromatic_work_status and verify again.")
    if checks is not None:
        passed = {plan_checks.check_key(item["id"]) for item in checks if item["result"] == "passed"}
        if any(set(keys) - passed for keys in proof["coverage"].values()):
            raise StageError("COVERAGE", "The report must confirm every required check on the verified ROM.")
    return (bound["projectRoot"], plan["revision"], proof, tool)


def receipt(registry, find, token):
    if not token:
        return
    root, revision, proof, tool = token
    bound = find(registry.load())
    plan = _active(bound)
    if bound.get("projectRoot") != root or plan["revision"] != revision or plan.get("proof") != proof or plan["held"]:
        raise StageError("STALE", "The assignment changed during delivery.")
    if tool in plan["receipts"]:
        return
    delivery(bound, tool)

    def record(work):
        work["receipts"].append(tool)
        if tool == "chromatic_build_report":
            work["needsReport"] = False
        if len(work["receipts"]) == 2:
            work["completed"]["deliver"] = {"rom": proof["rom"]}

    _save(registry, find, bound, record)
