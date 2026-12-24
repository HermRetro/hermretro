"""Join the benchmark's deduplicated calls with receipts and logged tool times."""

from __future__ import annotations

import re
import time
from collections import Counter, defaultdict, deque
from pathlib import Path
from typing import NamedTuple

from backend.benchmark import metrics, observations
from bench.sessions import MULTIPART, SCREENSHOT, decoded

DUPLICATE_DROP = "Removed duplicate tool call"

# How Hermes's logs start each line (hermes_logging.py: logging's `asctime`, local time).
LOG_TIME = re.compile(r"^(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d),\d+ ", re.MULTILINE)


class Drops(NamedTuple):
    """The identical tool calls Hermes dropped in each session, as far as the retained logs go back: ``since`` is the
    time of their first line (None when they hold none, so none rotated out)."""

    counts: Counter
    since: float | None

    def of(self, session: str, started: float) -> int | None:
        return self.counts[session] if self.since is None or self.since <= started else None


def duplicate_drops(logs: Path) -> Drops:
    drops, firsts = Counter(), []
    for log in sorted(logs.glob("errors.log*")):
        text = log.read_text(encoding="utf-8", errors="replace")
        if first := LOG_TIME.search(text):
            firsts.append(time.mktime(time.strptime(first.group(1), "%Y-%m-%d %H:%M:%S")))
        for line in text.splitlines():
            if DUPLICATE_DROP in line and (match := re.search(r"\[([^\]\s]+)\]", line)):
                drops[match.group(1)] += 1
    return Drops(drops, min(firsts, default=None))


def reply_text(content):
    text = content or ""
    if text.startswith(MULTIPART):
        parts = decoded(text.removeprefix(MULTIPART), list)
        return "".join(
            part.get("text") or "" for part in parts if isinstance(part, dict) and part.get("type") == "text"
        )
    return text.split(f"\n{SCREENSHOT}")[0]


class Tracker:
    def __init__(self, collisions, *, hermretro=False):
        self.hermretro = hermretro
        self.requests = defaultdict(deque)
        self.ambiguous = {slot for slot, _ in collisions}
        self.events = []
        self.timed = defaultdict(list)
        self.partial = bool(collisions)

    def request(self, slot, origin, call_id, tool, args):
        if call_id:
            self.requests[origin, call_id].append((slot, tool, args))

    def result(self, slot, origin, call_id, tool, content, at):
        pending = self.requests[origin, call_id]
        choices = []
        while pending and pending[0][0] < slot:
            choices.append(pending.popleft())
        if slot in self.ambiguous or not isinstance(tool, str) or content is None:
            return
        args = None
        if len(choices) == 1 and tool in (choices[0][1], "tool_call"):
            _, tool, args = choices[0]
        else:
            self.partial = True
        try:
            facts = observations.observe(tool, args, reply_text(content), hermretro=self.hermretro)
        except (TypeError, ValueError, RecursionError):
            self.partial = True
            return
        event = {"tool": tool, "at": at, "facts": facts}
        self.events.append(event)
        self.timed[origin, tool].append(event)

    def summary(self, started, durations):
        # Only sums are used. A rotated log or a missing receipt makes that category unknown.
        for identity, events in self.timed.items():
            times = (durations or {}).get(identity, [])
            if len(events) == len(times):
                for event, seconds in zip(events, times, strict=True):
                    event["seconds"] = seconds
        return metrics.summarize(self.events, started, partial=self.partial)


def lines(data):
    if not data:
        return []

    def seconds(items):
        return ", ".join(f"{k} {v:g}s" if v is not None else f"{k} unknown" for k, v in items.items())

    def counts(items):
        return ", ".join(f"{k} {v}" for k, v in items.items())

    output = [
        "  first" + (" (partial)" if data["partial"] else "") + ": " + seconds(data["first"]),
        "  tool time: " + seconds(data["tool_seconds"]),
        f"  build/test failures {data['failures']}, recovery {data['recovery_seconds']:g}s"
        + (" (open)" if data["unresolved"] else ""),
        f"  repeated reads {data['repeated_reads']}, identical exchanges {data['repeated_operations']}",
        "  components: " + counts(data["components"]),
    ]
    if args := data.get("argument_tokens"):
        output.extend(
            [
                f"  estimated argument tokens ({args['covered']}/{args['events']} events): " + counts(args["by_area"]),
                "  largest single arguments by area: " + counts(args["largest_by_area"]),
            ]
        )
    if edits := data.get("edit_tokens"):
        output.extend(
            [
                "  estimated edit tokens — " + counts(edits["by_kind"]),
                "  before first build — " + (counts(edits["before_build"]) or "0"),
                f"  repeated whole-file writes {edits['rewrites']} ({edits['rewrite_tokens']} estimated tokens)",
            ]
        )
    output.append("  estimated reply text tokens:")
    for tool, values in sorted(data["response_tokens"].items()):
        output.append(
            f"    {tool}: {sum(v or 0 for v in values):,} total, "
            + ", ".join(str(v) if v is not None else "?" for v in values)
        )
    return output
