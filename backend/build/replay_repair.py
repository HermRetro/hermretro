"""Suggest one repair at a time using only retained results on this ROM and branch."""

from __future__ import annotations

from pathlib import Path

from . import finish_run, plan_checks, playtest


def _route(binding):
    return binding["recording"], binding["sessionId"], binding["branchId"]


def suggest(root: Path, sha: str, checks: list[dict] | None = None) -> dict:
    """An earlier passing assertion is useful even when pixels have changed since boot."""
    plan = plan_checks.read_plan(root)
    rom, current_sha, why = finish_run.current_rom(root)
    if not plan or plan.unreadable or why or not sha or current_sha != sha:
        return {}
    state = playtest.read(root)
    current = playtest.current(plan, state, sha)
    bindings = state["bindings"]
    failures = {k for k, result in current.items() if result["result"] == "failed"}
    details = {}
    if checks is not None:
        details = {
            plan_checks.check_key(c["id"]): c
            for c in checks
            if c["result"] == "failed" and not any(note.startswith("Not kept:") for note in c.get("notes", []))
        }
        failures = {k for k in failures if k in details and details[k]["revision"] == bindings[k]["revision"]}
    if not failures:
        return {}

    def order(key):
        action = bindings[key]["toActionIndex"]
        return (action is None, action, key)

    first = min(failures, key=order)
    source = bindings[first]
    folder, manifest, problem = finish_run.find_recording(root, source["recording"])
    if problem or manifest.get("sessionId") != source["sessionId"]:
        return {}
    if not any(branch.get("branchId") == source["branchId"] for branch in manifest.get("branches", [])):
        return {}
    route = _route(source)
    affected = [bindings[k]["id"] for k in sorted(failures, key=order) if _route(bindings[k]) == route]
    previous = [
        k
        for k, result in current.items()
        if result["result"] == "passed"
        and _route(bindings[k]) == route
        and bindings[k]["toActionIndex"] is not None
        and order(k)[:2] < order(first)[:2]
    ]
    hint = {"checks": affected}
    differences = [
        details[k]["divergence"]
        for k in failures
        if _route(bindings[k]) == route and details.get(k, {}).get("divergence")
    ]
    prefix = 0
    if differences:
        diff = min(differences, key=lambda item: item.get("frame", float("inf")))
        hint["firstFrameDifference"] = {k: diff[k] for k in ("frame", "actionIndex", "lastMatchedFrame") if k in diff}
        prefix = max(0, diff.get("actionIndex", 1) - 1)
    if previous:
        passed = bindings[max(previous, key=order)]
        hint["lastPassingCheck"] = passed["id"]
        prefix = passed["toActionIndex"]
    hint["chromatic_emulator_replay"] = {
        "romPath": str(rom),
        "recordingPath": str(folder),
        "sessionId": source["sessionId"],
        "branchId": source["branchId"],
        "toActionIndex": prefix,
        "onDivergence": "continue",
        "recording": {},
    }
    hint["next"] = (
        "Check gameplay first. Pixels can differ before a passing check. Replay replaces live play. "
        "Inspect the prefix, record the changed ending, rebind affected checks and rerun with checks."
    )
    return {"repair": hint}
