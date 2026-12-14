"""Read direct emulator evidence from a repair chat. A recorded verdict is the agent's, not a probe result."""

from __future__ import annotations

import sqlite3
from collections import Counter, deque
from dataclasses import dataclass, field
from pathlib import Path

from backend import catalog, library
from backend.build import pipeline
from backend.system import paths
from bench.sessions import BenchError, decoded
from engine.scripts.emulator_worker.recording import read_recording, recorded_buttons

PROJECTS = {"gbdk.json": "gbdk", "project.gbsproj": "gbstudio"}
STOP_STATUS = {"passed": "stopped", "failed": "failed"}
LAUNCHES = ("chromatic_project_select", "chromatic_rom_build", "chromatic_emulator_run", "chromatic_emulator_replay")


def current_build(game: Path) -> dict:
    """The scorer and the report require the same successful build of the current sources."""
    last = (library.Registry(paths.library_dir()).entry_for(str(game)) or {}).get("lastBuild")
    rom = pipeline.rom_state(game, last)
    if rom["problem"] or not last or not last.get("ok"):
        raise BenchError(rom["problem"] or "No successful build for this repair trial.")
    return rom


class Controller:
    """Collect button deliveries as the engine verifies the journal, independent of step and sample boundaries."""

    def __init__(self):
        self.changes: dict[int, frozenset[str]] = {}

    def accept(self, row, digest, branches):
        if row["kind"] in ("branch", "failure", "replay"):
            raise ValueError("Not an uninterrupted manual run")
        if row["kind"] == "controller":
            frame = row["appliesBeforeFrame"]
            if frame != row["frame"] + 1:
                raise ValueError("Inconsistent input frame")
            self.changes[frame] = frozenset(recorded_buttons(row["activeButtons"]))

    def freeze(self, branches):
        """Only the last button set before a tick was sampled. Ignore an unsampled change after the last tick."""
        branch = branches["branch-0001"]
        if branch["startingCondition"]["type"] != "clean-boot":
            raise ValueError("Not a clean boot")
        self.changes.pop(branch["frame"] + 1, None)
        if not any(self.changes.values()):
            raise ValueError("No controller input")


@dataclass
class Attempt:
    build: int
    rom: str
    original: str
    stop: dict = field(default_factory=dict)
    archive: str | None = None

    def inputs(self, game: Path) -> dict | None:
        """A stop receipt must still describe these exact journal bytes, including after an archive move."""
        if not self.stop:
            return None

        def resolve(path, *, existing):
            real = Path(path).resolve(strict=existing)
            if not real.is_relative_to(game):
                raise ValueError("Outside the trial game")
            return real

        controller = Controller()
        try:
            folder = resolve(self.archive or self.original, existing=True)
            run = read_recording(folder, resolve, review=controller)
            if (
                run["rom"]["sha256"] == self.rom
                and run["frame"] == run["totalFrames"]
                and all(
                    run[key] == self.stop[key]
                    for key in ("sessionId", "status", "outcome", "eventDigest", "totalFrames")
                )
            ):
                return controller.changes
        except (OSError, RuntimeError, ValueError, TypeError, KeyError, IndexError, AttributeError):
            # An absent, damaged or incomplete recording cannot establish a retest. Still report the chat's cost.
            return None
        return None


@dataclass
class Evidence:
    recordings: str = "unknown"
    final: str = "unknown"
    repeated: str = "unknown"


@dataclass
class Trial:
    game: Path
    kind: str | None = None
    attempts: dict[str, Attempt] = field(default_factory=dict)
    requests: dict[tuple[str, str], deque[tuple[int, str | None]]] = field(default_factory=dict)
    ambiguous_slots: set[int] = field(default_factory=set)
    uncertain_until: int = 0
    build_path: str | None = None
    latest: str | None = None

    def check_legacy_ids(self, db: sqlite3.Connection, sessions: tuple[str, ...]) -> None:
        """The cost report groups legacy receipts by provider ID. Skip only groups that merge distinct
        messages. An ambiguous launch can supersede an earlier pass, but a status lookup cannot."""
        columns = {row[1] for row in db.execute("PRAGMA table_info(messages)")}
        legacy = "tool_call_uid IS NULL" if "tool_call_uid" in columns else "1"
        collisions = db.execute(
            f"SELECT MIN(slot), MAX(CASE WHEN tool_name IN ({', '.join('?' * len(LAUNCHES))}) THEN slot END)"
            " FROM (SELECT tool_call_id, tool_name, MIN(id) AS slot FROM messages"
            f" WHERE session_id IN ({', '.join('?' * len(sessions))}) AND role = 'tool' AND {legacy}"
            " AND tool_call_id IS NOT NULL GROUP BY tool_call_id, tool_name, COALESCE(message_uid, id))"
            " GROUP BY tool_call_id HAVING COUNT(*) > 1",
            (*LAUNCHES, *sessions),
        )
        for slot, last_launch in collisions:
            self.ambiguous_slots.add(slot)
            self.uncertain_until = max(self.uncertain_until, last_launch or 0)

    def request(self, origin: str, call_id: str, slot: int, args: dict) -> None:
        # Status lookups can return the same outcome as a stop. Keep their place in the sequence too.
        if call_id:
            outcome = args.get("outcome")
            stop = outcome if args.get("action") == "stop" and outcome in ("passed", "failed") else None
            self.requests.setdefault((origin, call_id), deque()).append((slot, stop))

    def requested_stop(self, origin: str, call_id: str, slot: int) -> str | None:
        """A provider can reuse a call id. Only one request between consecutive receipts is unambiguous."""
        pending = self.requests.get((origin, call_id))
        preceding = []
        while pending and pending[0][0] < slot:
            preceding.append(pending.popleft()[1])
        return preceding[0] if len(preceding) == 1 else None

    def observe(self, slot: int, tool: str, outcome: str | None, result: dict, build: int, rom: str | None) -> None:
        if slot in self.ambiguous_slots:
            return
        data = decoded(result.get("structuredContent"), dict)
        if tool == "chromatic_project_select":
            self.kind = next(
                (kind for file, kind in PROJECTS.items() if data.get("projectPath") == str(self.game / file)), None
            )
        elif tool == "chromatic_rom_build":
            self.build_path = data.get("outputPath")
        elif tool in ("chromatic_emulator_run", "chromatic_emulator_replay"):
            recording = decoded(data.get("recording"), dict)
            session, path = recording.get("sessionId"), recording.get("recordingPath")
            if recording and slot > self.uncertain_until:
                self.latest = session
            # A recorded replay supersedes the previous run but cannot establish a manual verdict.
            if (
                tool == "chromatic_emulator_run"
                and self.kind
                and rom
                and isinstance(session, str)
                and isinstance(path, str)
                and data.get("romSha256") == rom
                and data.get("romPath") == self.build_path
                and self.build_path in tuple(str(self.game / file) for file in catalog.layout.GAME_ROMS)
            ):
                self.attempts.setdefault(session, Attempt(build, rom, path))
        elif tool == "chromatic_emulator_recording":
            attempt = self.attempts.get(str(data.get("sessionId")))
            if not attempt:
                return
            if data.get("status") == "archived" and data.get("originalPath") == attempt.original:
                attempt.archive = data.get("archivePath")
            elif data.get("status") == "restored" and data.get("recordingPath") == attempt.original:
                attempt.archive = None
            elif (
                outcome
                and attempt.build == build
                and data.get("recordingPath") == attempt.original
                and data.get("outcome") == outcome
                and data.get("status") == STOP_STATUS[outcome]
            ):
                attempt.stop = data

    def summary(self, builds: int, finished: bool) -> Evidence:
        if not self.attempts:
            return Evidence()
        runs = [(a, a.inputs(self.game)) for a in self.attempts.values()]
        counts = Counter(a.stop["outcome"] if route else "unknown" for a, route in runs)
        result = Evidence(f"{counts['passed']} passed, {counts['failed']} failed, {counts['unknown']} unknown")
        if not self.kind or not finished or not any(a.build == builds and route for a, route in runs):
            return result
        try:
            current = current_build(self.game)["sha256"]
        except (BenchError, OSError):
            return result

        before, passed = [], []
        for attempt, route in runs:
            if not route:
                continue
            outcome, end = attempt.stop["outcome"], attempt.stop["totalFrames"]
            if attempt.build == builds and attempt.rom == current:
                if self.latest == attempt.stop["sessionId"]:
                    result.final = f"{outcome} ({end} frames)"
                if outcome == "passed":
                    passed.append((end, route))
            elif attempt.rom != current and outcome == "failed":
                before.append((end, route))

        # Each failed attempt counts once, even if several later traversals repeated it.
        if before and passed:
            matches = [
                frames
                for frames, route in before
                if any(
                    frames <= end and route == {f: b for f, b in inputs.items() if f <= frames}
                    for end, inputs in passed
                )
            ]
            result.repeated = f"{len(matches)}/{len(before)} failed runs"
            if matches:
                result.repeated += f" (longest {max(matches)} frames)"
        return result
