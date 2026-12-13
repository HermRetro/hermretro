"""Small incremental records survive even when the suite hits its outer deadline."""

from __future__ import annotations

import json
import os
import platform
import statistics
import sys
import threading
import time
from collections import deque
from pathlib import Path

from tests.acceptance.fixture import structured

EVIDENCE = Path(__file__).resolve().parents[2] / "notes/evidence"


def outcome(result):
    if result.get("success") is True:
        return "success"
    codes = {d.get("code") for d in result.get("diagnostics") or [] if isinstance(d, dict)}
    reason = ((result.get("execution") or {}).get("child") or {}).get("stopReason")
    if "BUILD_TIMEOUT" in codes or reason == "timeout":
        return "timeout"
    if result.get("cancelled") or "BUILD_CANCELLED" in codes or reason == "cancelled":
        return "cancelled"
    if "BUILD_OUTPUT_LIMIT" in codes or reason == "output-limit":
        return "output limit"
    exit_code = result.get("exitCode")
    if codes or (type(exit_code) is int and exit_code != 0):
        return "compiler error"
    return "refused or unknown"


def compiled(built: dict) -> dict | None:
    """Count actual compiler inputs before the next build replaces the log."""
    log = built.get("logPath")
    if not log or not Path(log).is_file():
        return None
    lines = [line for line in Path(log).read_text(errors="replace").splitlines() if line.startswith("Compiling: ")]
    game = sum(line.startswith("Compiling: src/data/") for line in lines)
    return {"engine": len(lines) - game, "game": game}


class Progress:
    def __init__(self, folder=EVIDENCE):
        folder.mkdir(parents=True, exist_ok=True)
        self.path = folder / "progress.jsonl"
        self.path.write_text("")
        self.start = time.monotonic()
        self.lock = threading.Lock()
        self.number = 0
        self.samples = deque(maxlen=7)
        self.intel = (
            os.getenv("GITHUB_ACTIONS") == "true" and sys.platform == "darwin" and platform.machine() == "x86_64"
        )
        self.part = "startup"
        self.emit(
            "start",
            cpus=os.cpu_count(),
            intel=self.intel,
            attempt=os.getenv("GITHUB_RUN_ATTEMPT", "local"),
        )

    def emit(self, event, **fields):
        with self.lock:
            record = dict(
                event=event,
                at=round(time.monotonic() - self.start, 2),
                part=self.part,
                **fields,
            )
            if hasattr(os, "getloadavg"):
                record["load1"] = round(os.getloadavg()[0], 1)
            line = json.dumps(record)
            with self.path.open("a") as stream:
                stream.write(line + "\n")
            if os.getenv("GITHUB_ACTIONS") == "true":
                print(line, file=sys.stderr, flush=True)

    def limit(self):
        # Fresh runner, fresh calibration. A hot rebuild is a poor predictor of a cold compile.
        if len(self.samples) < 3:
            return 240_000
        return max(180_000, min(300_000, round(3 * statistics.median(self.samples))))

    def observe(self, call):
        def measured(client, owner, tool, arguments=None, *args, **kwargs):
            preview = tool == "web_preview" and (arguments or {}).get("action", "open") == "open"
            if not preview and tool not in ("rom_build", "web_build"):
                return call(client, owner, tool, arguments, *args, **kwargs)
            options = dict(arguments or {})
            explicit = "timeoutMs" in options
            # The compiler group builds C projects. The standalone C check supplies sourcePath.
            adaptive = self.intel and not explicit and self.part != "compiler" and "sourcePath" not in options
            with self.lock:
                self.number += 1
                number = self.number
                if adaptive:
                    options["timeoutMs"] = self.limit()
            self.emit(
                "compile",
                number=number,
                tool=tool,
                limit_ms=options.get("timeoutMs"),
                explicit=explicit,
            )
            start = time.monotonic()
            try:
                reply = call(client, owner, tool, options, *args, **kwargs)
            except Exception:
                self.emit("interrupted", number=number)
                raise
            built = structured(reply)
            status = outcome(built)
            files = compiled(built) if built.get("success") and built.get("builder") == "gb-studio-cli" else None
            milliseconds = round(1000 * (time.monotonic() - start))
            cold = bool(files and files["engine"]) or (
                (preview or tool == "web_build")
                and built.get("cached") is False
                and built.get("execution", {}).get("status") == "started"
            )
            # A live refresh can do a second, broker-owned export after the native build.
            # Its error and URL belong only in failure diagnostics, never in streamed progress.
            player = reply.get("player")
            if player is not None:
                self.emit(
                    "player",
                    number=number,
                    ready=player.get("ready") is True,
                    stale=player.get("stale") is True,
                    direct=player.get("mode") == "direct",
                )
            if (
                player is None
                and adaptive
                and cold
                and status == "success"
                and os.getenv("GITHUB_RUN_ATTEMPT", "1") == "1"
            ):
                with self.lock:
                    self.samples.append(milliseconds)
            self.emit(
                "result",
                number=number,
                status=status,
                wall_ms=milliseconds,
                files=files,
                cold=cold,
                engine_ms=built.get("durationMs") if type(built.get("durationMs")) is int else None,
                exit_code=built.get("exitCode") if type(built.get("exitCode")) is int else None,
            )
            return reply

        return measured
