"""Explicit actions on a downloaded project's source."""

from __future__ import annotations

import os

from ... import game
from .. import install_build, install_locks
from ...game import game_card, layout
from ...system import paths
from ...library.gateway import game_workers
from ...publish.gateway import publish_copy
from . import install_steps as steps
from . import install_swap
from .install_steps import InstallError

__all__ = ["build", "review"]


def review(root):
    with game_card.folder_lock(root):
        try:
            return install_build.review(root)
        except ValueError as error:
            raise InstallError("NO_SOURCE", str(error)) from error


@steps.holding_off_reset
def build(root, approval, workers):
    with steps.entered(install_locks.root_lock(game.game_id(root))):
        try:
            result = workers.test_build(root, approval=approval)
        except game_workers.WorkersBusy as error:
            raise InstallError(error.code, error.message) from error
        if not result.get("built"):
            raise InstallError(
                "BUILD_FAILED",
                result.get("error") or "The build did not produce a ROM.",
            )
        return {"ok": True, "id": game.game_id(root), **result}


@steps.holding_off_reset
def remix(root, commit, workers, registry):
    games = paths.games_dir(create=True)
    staging = steps.staging(games)
    try:
        staged = staging / "game"
        with (
            steps.entered(game_workers.reserve(root, workers)),
            game_card.folder_lock(root),
        ):
            record = steps.record_of(root)
            if record.get("commit") != commit or record["mode"] != "game+source":
                raise InstallError("CHANGED", "Check the installed version before creating a remix.")
            problems, _ = publish_copy.snapshot(root, staged)
            if problems or not game.game_project_file(staged):
                raise InstallError("COPY_FAILED", "Could not copy the project.", problems=problems)
            record.pop("buildConsent", None)
            record.pop("testBuild", None)
            layout.write_state(staged, layout.INSTALL_FILE, record)
            title = game_card.load(root)["title"][: game_card.LIMITS["title"][1] - 8].rstrip() + " (remix)"
            install_swap.make_own(staged, title)
        with install_locks.games_lock(games):
            target = steps.guard(lambda: install_locks.fresh_folder(games, title, registry))
            os.rename(staged, target)
            steps.register_copy(target, registry)
        return steps.done(target, "game+source", commit, changed=True)
    finally:
        steps.clean(staging)
