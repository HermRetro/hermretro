"""Compact agent-facing hints and search terms for the packaged helpers."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Component:
    description: str
    use: str
    cost: str
    dependencies: tuple[str, ...] = ()
    keywords: str = ""
    topics: str = ""
