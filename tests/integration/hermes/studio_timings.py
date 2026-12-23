"""Wall-clock guardrails for disposable studios. Network preflight has its own clock."""

from __future__ import annotations

import math

# Seconds. Alert on a slow run but allow headroom for shared CI runners.
# Setup includes cold downloads, so its failure limit is intentionally wider.
LIMITS = {
    "cold begin": (1, 10),
    "warm begin": (0.2, 3),
    "installer admission": (1, 10),
    "initialized activation": (5, 90),
    "verified repair": (1, 10),
    "profile publication": (10, 90),
    "setup through verification": (30, 600),
    "reopen saved game": (2, 30),
    "tool discovery": (1, 10),
}


def measure(phase: str, seconds: float) -> None:
    target, ceiling = LIMITS[phase]
    if not math.isfinite(seconds) or not 0 <= seconds <= ceiling:
        raise SystemExit(f"FIX: investigate {phase} taking {seconds:.3f}s (limit {ceiling}s)")
    prefix = "::warning::" if seconds > target else ""
    print(f"{prefix}Studio {phase} took {seconds:.3f}s (target {target}s)", flush=True)
