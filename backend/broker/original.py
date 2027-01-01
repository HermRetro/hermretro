"""Launch the unmodified local Chromatic server for a bound Original ModRetro chat."""

import os
from pathlib import Path

from .. import toolchain
from ..system import modretro, paths
from .engine import EngineProcess, sanitized_environment


def start(node: str, workspace: str | None, client: str) -> EngineProcess:
    from .lane import Denied

    try:
        root = toolchain.prepare_original()
    except (OSError, ValueError) as error:
        raise Denied(
            "ORIGINAL_UNAVAILABLE",
            "Original ModRetro requires the verified local Codex Chromatic 1.0.35 installation. "
            "No other engine was started.",
        ) from error
    setup = paths.setup_root()
    env = sanitized_environment(
        {
            "PATH": os.pathsep.join([str(Path(node).parent), os.environ.get("PATH", "")]),
            "GB_STUDIO_SETUP_ROOT": str(setup),
            "GB_STUDIO_TOOLCHAIN_ROOT": str(setup / "toolchain"),
            "PYTHONDONTWRITEBYTECODE": "1",
        }
    )
    env.pop("CHROMATIC_DEVICE_SKINS", None)
    if workspace:
        env["GB_STUDIO_WORKSPACE_ROOT"] = workspace
    engine = EngineProcess(root, node=node, env=env, client_name=client)
    engine.start()
    try:
        live, _ = engine.list_tools()
        if not modretro.matches_original(live):
            raise Denied("ENGINE_PIN_MISMATCH", "Original ModRetro must match the published 1.0.35 tool contract.")
    except Exception:
        engine.close()
        raise
    return engine
