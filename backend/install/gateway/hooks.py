"""Sweep existing reviews without loading the install and update handlers."""

from ...hermes.declare import on_studio_start
from .. import install_stage


@on_studio_start
def start_install_review_cleanup() -> None:
    install_stage.start_cleanup()
