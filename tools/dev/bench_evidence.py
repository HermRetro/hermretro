"""Read direct emulator evidence from a repair chat. A recorded verdict is the agent's, not a probe result."""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass, field
from pathlib import Path

from backend import catalog
from backend.system import paths
from bench_sessions import BenchError, decoded
from engine.scripts.emulator_worker.recording import read_recording, recorded_buttons

PROJECTS = {"gbdk.json": "gbdk", "project.gbsproj": "gbstudio"}
STOP_STATUS = {"passed": "stopped", "failed": "failed"}


def current_build(game: Path) -> dict:
    """The scorer and the report require the same successful build of the current sources."""
    last = (catalog.Registry(paths.library_dir()).entry_for(str(game)) or {}).get("lastBuild")
    rom = catalog.pipeline.rom_state(game, last)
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
    stops: dict[str, str] = field(default_factory=dict)
    build_path: str | None = None
    latest: str | None = None

    def request(self, call_id: str, args: dict) -> None:
        # A status lookup can return the same outcome as a stop. An ambiguous call id proves neither.
        if call_id in self.stops:
            self.stops[call_id] = ""
        elif call_id:
            outcome = args.get("outcome")
            self.stops[call_id] = outcome if args.get("action") == "stop" and outcome in ("passed", "failed") else ""

    def observe(self, tool: str, call_id: str, result: dict, build: int, rom: str | None) -> None:
        data = decoded(result.get("structuredContent"), dict)
        if tool == "chromatic_project_select":
            self.kind = next(
                (kind for file, kind in PROJECTS.items() if data.get("projectPath") == str(self.game / file)), None
            )
        elif tool == "chromatic_rom_build":
            self.build_path = data.get("outputPath")
        elif tool == "chromatic_emulator_run":
            recording = decoded(data.get("recording"), dict)
            session, path = recording.get("sessionId"), recording.get("recordingPath")
            if recording:
                self.latest = session
            if (
                self.kind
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
            elif (
                (outcome := self.stops.get(call_id))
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
        last, inputs = runs[-1]
        if not (self.kind and finished and inputs and last.build == builds and self.latest == last.stop["sessionId"]):
            return result
        try:
            if current_build(self.game)["sha256"] != last.rom:
                return result
        except (BenchError, OSError):
            return result

        outcome, end = last.stop["outcome"], last.stop["totalFrames"]
        result.final = f"{outcome} ({end} frames)"
        if outcome == "passed":
            before = [
                (a.stop["totalFrames"], route)
                for a, route in runs
                if route and a.rom != last.rom and a.stop["outcome"] == "failed"
            ]
            if before:
                matches = [
                    frames
                    for frames, route in before
                    if frames <= end and route == {f: b for f, b in inputs.items() if f <= frames}
                ]
                result.repeated = f"{len(matches)}/{len(before)} failed runs"
                if matches:
                    result.repeated += f" (longest {max(matches)} frames)"
        return result
