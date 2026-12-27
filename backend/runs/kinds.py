"""What a batch makes its games in, as it recorded it when it started, and what a run's result says its game was
made in. A record from before batches named their kind is GB Studio's. Standard library only (the broker reads a
run's kind)."""

from __future__ import annotations

from ..system import engines
from . import trials, store

__all__ = ["game_engine", "game_kind", "made_in", "workflow"]

KINDS = tuple(engines.ENGINES)


def workflow(batch: dict, folder: str | None = None, *, creating: str | None = None) -> tuple[str, bool]:
    record = batch
    if batch.get("trial"):
        record = next((run for run in batch["runs"] if run["folder"] == folder), None)
        if record is None:
            raise store.unavailable()
    engine = engines.recorded(record)
    if engine is None:
        raise ValueError("Unknown benchmark engine")
    if creating and "engine" in record and "kind" in record:
        engine = engines.for_creation(engine, creating) or engine
    return engine, record.get("condition") != trials.CONTROL


def game_engine(engine: str | None, entry: dict | None) -> str | None:
    """Trust a per-run profile only if its batch allowed that choice at creation."""
    if not entry or "engine" not in entry:
        return engine
    saved = engines.recorded(entry)
    return saved if saved and saved == engines.for_creation(engine, entry.get("kind")) else None


def made_in(batch: dict, folder: str | None = None) -> str:
    return workflow(batch, folder)[0]


def game_kind(result: dict) -> str | None:
    """Null for a run that made no game."""
    if "kind" in result:
        return result["kind"] if result["kind"] in KINDS else None
    game = result.get("game")
    return "gbstudio" if isinstance(game, dict) and game.get("folder") else None
