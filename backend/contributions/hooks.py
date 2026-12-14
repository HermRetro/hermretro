from __future__ import annotations

from ..hermes.declare import on_studio_start
from ..library.gateway import game_context
from . import monitor
from .chat import guidance


@on_studio_start
def schedule_monitor() -> None:
    monitor.schedule()


build_context = game_context(guidance)

HOOKS = (("pre_llm_call", build_context, False),)
