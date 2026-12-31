from __future__ import annotations

import time

from . import chats, removal
from .observations import observe
from ..hermes import host
from ..hermes.declare import hook, on_studio_start
from ..runs import batches, kinds, sessions
from ..system import engines

logger = host.logger


@on_studio_start
def resume_deletions() -> None:
    """Resume even with the flag off, using the chat bindings loaded with this activation."""
    removal.resume(chats.StudioChats(), chats.announce)


@hook("post_tool_call")
def record_tool_call(
    tool_name=None, status=None, duration_ms=None, conversation_id=None, session_id=None, tool_call_id=None, **_kwargs
):
    """Any other chat than a running batch's costs one look at ``active.json``."""
    try:
        run = sessions.session_of([str(conversation_id or ""), str(session_id or "")])
        if run is None or not isinstance(tool_name, str):
            return
        seconds = round(duration_ms / 1000, 3) if isinstance(duration_ms, int | float) else None
        extra = {}
        hermretro = False
        if tool_name in ("write_file", "patch", "tool_call"):
            try:
                hermretro = engines.of(kinds.made_in(batches.record(run.batch), run.folder)).authoring_helpers
            except Exception:
                logger.debug("hermretro: edit classification unavailable", exc_info=True)
        try:
            extra["facts"] = observe(
                tool_name,
                _kwargs.get("args"),
                _kwargs.get("result"),
                status not in (None, "", "ok"),
                hermretro=hermretro,
            )
        except Exception:
            logger.debug("hermretro: benchmark measurements unavailable", exc_info=True)
        batches.append_event(
            run.batch,
            run.folder,
            {
                "at": time.time(),
                "id": str(tool_call_id or "")[:200],
                "tool": tool_name[:200],
                "status": status if isinstance(status, str) and status else "ok",
                "seconds": seconds,
                **extra,
            },
        )
    except Exception:
        logger.debug("hermretro: a benchmark tool call was not recorded", exc_info=True)
