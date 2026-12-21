"""The live recording and recent positions for binding observed checks. Never assign a verdict or a plan ID."""

from __future__ import annotations

MAX_GROUPS = 16
MAX_POINTS = 8  # the engine's maximum route length


def snapshot(block, status: str | None = None) -> dict | None:
    if not isinstance(block, dict) or not isinstance(block.get("sessionId"), str):
        return None
    status = status or block.get("status")
    recording = {
        "path": block.get("recordingPath"),
        "id": block["sessionId"],
        "branch": block.get("branchId"),
        "status": status,
    }
    return {name: value for name, value in recording.items() if isinstance(value, str) and value}


def set_live(state: dict, recording: dict | None) -> None:
    if recording is None:
        state.pop("recording", None)
    else:
        state["recording"] = recording


def after_step(state: dict, args: dict, result: dict, span: dict) -> None:
    # A compact span names its attempt without the path: the attempt already known keeps its path.
    recording = snapshot(span, "recording")
    live = state.get("recording") or {}
    if recording is not None and recording["id"] == live.get("id"):
        recording = {**live, **recording}
    set_live(state, recording)

    emulator = state.get("emulator") or {}
    sha = emulator.get("sha256")
    if not sha or emulator.get("testOnly") or sha != (state.get("build") or {}).get("sha256"):
        return
    if result.get("romSha256", sha) != sha or (result.get("session") or {}).get("status") == "lost":
        return
    session, branch = span.get("sessionId"), span.get("branchId")
    if not session or not branch or span.get("emptyInterval") or result.get("unmet"):
        return
    route = result.get("route")
    if route:
        if route.get("status") != "completed":
            return
        steps = route["steps"]
    else:
        # Manual play often includes the actual ending and retry after a saved approach.
        steps = [{"frame": result.get("frame"), "toActionIndex": span.get("toActionIndex")}]
    points = [
        [s["frame"], s["toActionIndex"]]
        for s in steps[:MAX_POINTS]
        if type(s.get("frame")) is int and type(s.get("toActionIndex")) is int
    ]
    if not points:
        return
    item = {"recording": session, "branchId": branch, "frameAndAction": points}
    if path := args.get("routePath"):
        item["routePath"] = path[:120]
    recent = state.get("recordedSteps", [])
    if recent and not route:
        last = recent[-1]
        prior = last["frameAndAction"]
        if (
            last["recording"] == session
            and last["branchId"] == branch
            and not last.get("routePath")
            and len(prior) < MAX_POINTS
            and prior[-1][1] == span.get("fromActionIndex")
        ):
            item["frameAndAction"] = prior + points
            recent = recent[:-1]
    state["recordedSteps"] = [*recent, item][-MAX_GROUPS:]
