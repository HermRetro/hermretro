"""One Guided game with a scripted user, and what the agent spent on each card and how long the user waited for it."""

from __future__ import annotations

import json
import subprocess
import time
from dataclasses import dataclass, field
from pathlib import Path

import bench
from bench import chat as bench_chat
from bench import usage as bench_usage
from bench.sessions import BenchError, family, snapshot

RUNS = bench.RUNS.with_name("bench-guided")
DRIVER = Path(__file__).with_suffix(".mjs")
FINISHED = "finished game"


@dataclass
class Wait:
    """From the user's answer to the next card, and the calls made until they answered that one too."""

    card: str
    began: float
    shown: float
    ended: float
    calls: list[bench_usage.ApiCall] = field(default_factory=list)


def run(prompt: Path, profile: str, home: Path, checkout: Path, think: int, *, edit: str | None = None) -> Path:
    cwd, why = bench_chat.workspace(profile, home, checkout)
    if why:
        print(why, flush=True)
    cwd.mkdir(parents=True, exist_ok=True)
    folder = RUNS / time.strftime("%Y%m%d-%H%M%S")
    folder.mkdir(parents=True)
    record = {"prompt": prompt.read_text(encoding="utf-8"), "commit": bench.commit_of(checkout), "think": think}
    if edit:
        record["edit"] = edit
    bench.write_record(folder, record)
    print(f"making one Guided game on {checkout}: {folder}", flush=True)
    command = ["node", str(DRIVER), profile, str(prompt), str(folder / "events.jsonl"), str(think), str(cwd)]
    if edit:
        command.append(edit)
    if subprocess.run(command, check=False).returncode:
        raise BenchError(f"the game did not finish; the run is kept in {folder}")
    return folder


def events(folder: Path) -> list[dict]:
    log = folder / "events.jsonl"
    if not log.is_file():
        raise BenchError(f"{folder} is not a Guided run (no events.jsonl)")
    return [json.loads(line) for line in log.read_text(encoding="utf-8").splitlines()]


def waits(found: list[dict]) -> list[Wait]:
    rows, end = [], found[-1]["at"]
    for event in found:
        if event["type"] == "sent" and (not rows or rows[-1].card):
            if rows:
                rows[-1].ended = event["at"]
            rows.append(Wait("", event["at"], end, end))
        elif event["type"] == "delivery" and rows:
            rows[-1].card = "finished edit" if event["editing"] else FINISHED
            rows[-1].shown = event["at"]
        elif event["type"] == "card" and rows:
            rows[-1].card, rows[-1].shown = event["name"], event["at"]
    if rows and not rows[-1].card:
        rows[-1].card = FINISHED
    return rows


def report(home: Path, folder: Path) -> str:
    found = events(folder)
    session = next((event for event in found if event["type"] == "session"), None)
    if session is None:
        raise BenchError(f"{folder} started no chat")
    rows = waits(found)
    if not rows:
        raise BenchError(f"{folder} ended before its prompt was sent")
    logged = bench_usage.api_calls(home / "logs")
    with snapshot(home / "state.db") as db:
        own, helpers, _delegations = family(db, session["stored"])
        started = dict(db.execute("SELECT id, started_at FROM sessions"))
    parts = [part for part in [*own, *helpers] if started.get(part, 0) <= rows[-1].ended]
    made = {part: [call for call in logged.get(part, []) if call.at <= rows[-1].ended] for part in parts}
    gaps = [
        f"{part}: {why}, so its numbers are too low" for part, kept in made.items() if (why := bench_usage.gap(kept))
    ]
    if session["stored"] not in started:
        gaps.insert(0, f"{session['stored']}: its chat was deleted, so its numbers may be too low")
    for call in sorted(call for kept in made.values() for call in kept):
        row = next((row for row in reversed(rows) if row.began <= call.at), None)
        if row and bench_usage.UNLOGGED not in (call.input, call.output):
            row.calls.append(call)
    everything = Wait(
        "total", rows[0].began, rows[-1].shown, rows[-1].ended, [call for row in rows for call in row.calls]
    )
    cells = [
        ["waiting for", "wait", "model calls", "output", "context per call", "cache writes", "input", "cached reads"]
    ]
    cells += [line(row, row.shown - row.began) for row in rows]
    cells.append(line(everything, sum(row.shown - row.began for row in rows)))
    widths = [max(map(len, column)) for column in zip(*cells, strict=True)]
    text = ["  ".join(cell.ljust(width) for cell, width in zip(row, widths, strict=True)).rstrip() for row in cells]
    model = f"{session.get('model')}, {session.get('reasoning')} reasoning"
    outcome = "delivered" if found[-1].get("delivered") else "not delivered"
    took = bench.minutes(rows[-1].ended - rows[0].began)
    milestones = []
    for name, event_type in (("first decision", "card"), ("first playable", "playable")):
        event = next((e for e in found if e["type"] == event_type), None)
        if event:
            milestones.append(f"{name} {bench.minutes(event['at'] - rows[0].began)}")
    heading = f"{session['stored']}: {model}, {outcome}, {took} in all"
    return "\n".join([heading, *([", ".join(milestones)] if milestones else []), *text, *gaps])


def line(row: Wait, wait: float) -> list[str]:
    calls = row.calls
    context = sum(call.input for call in calls) / len(calls) if calls else 0
    return [
        row.card,
        bench.minutes(wait),
        str(len(calls)),
        f"{sum(call.output for call in calls) / 1000:.0f}k",
        f"{context / 1000:.0f}k",
        f"{sum(call.write for call in calls) / 1000:.0f}k",
        f"{sum(call.input for call in calls):,}",
        f"{sum(call.read for call in calls):,}",
    ]
