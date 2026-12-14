from __future__ import annotations

from ...hermes.declare import on_studio_start
from ...catalog import start_cleanup


@on_studio_start
def start_install_review_cleanup() -> None:
    start_cleanup()
