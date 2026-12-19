"""Benchmark storage and chat policy shared by the broker, gateway and page."""

from . import batches, deletions, kinds, sessions, store
from .sessions import (
    EMULATOR_ONLY,
    destination,
    hardware_refusal,
    in_benchmark,
    made_in,
    workflow,
    project_refusal,
    registry_dir,
    selection_refusal,
    session_of,
)
from .store import StoreError

__all__ = [
    "EMULATOR_ONLY",
    "StoreError",
    "batches",
    "deletions",
    "kinds",
    "sessions",
    "store",
    "in_benchmark",
    "registry_dir",
    "destination",
    "hardware_refusal",
    "made_in",
    "workflow",
    "project_refusal",
    "selection_refusal",
    "session_of",
]

EVENTS: dict[str, str] = {}
