"""Putting a game on the Chromatic from the Games page. Its Hermes side is gateway/."""

from . import device_records
from . import flash_rules

__all__ = ["device_records", "flash_rules"]

EVENTS: dict[str, str] = {}
