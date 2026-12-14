from ...system.events import emit

__all__ = ["build_reported", "game_moved"]


def build_reported(**payload) -> int:
    return emit("library.build_reported", **payload)


def game_moved(**payload) -> int:
    return emit("library.game_moved", **payload)
