"""Launch the unmodified local Chromatic server for a bound Original ModRetro chat."""

import json
import os
from pathlib import Path

from .. import toolchain
from ..system import modretro, paths
from .engine import EngineError, EngineProcess, sanitized_environment


class SourceWorker(EngineProcess):
    """Translate the studio's saved single-file recipe to upstream workspace calls."""

    def call_tool(self, name, arguments=None, timeout=900.0, cancel=None, *, meta=None):
        from .. import game, library

        root = Path(self._env["GB_STUDIO_WORKSPACE_ROOT"])
        descriptor = root / "gbdk.json"
        args = arguments or {}
        if name in ("project_select", "project_inspect", "session_status", "rom_build"):
            if game.game_project_file(root) != descriptor or descriptor.is_symlink():
                raise EngineError("The standalone project changed.")
            recipe = game.project.json_object(descriptor)
            source = recipe.get("standaloneSource")
            mode = recipe.get("colorMode", "dmg")
            if (
                not isinstance(source, str)
                or Path(source).suffix != ".c"
                or Path(source).parent != Path("src")
                or mode not in ("dmg", "gbc", "gbc-only")
                or not library.workspace.allowed(root, self.profile, str(root / source))
            ):
                raise EngineError("Restore the selected game's standalone C source.")
            if name != "rom_build":
                if name == "project_select" and args.get("projectPath") != str(descriptor):
                    raise EngineError("Select this game's descriptor only.")
                status = {
                    "success": True,
                    "selected": True,
                    "projectPath": str(descriptor),
                    "projectRoot": str(root),
                    "standaloneSource": source,
                    "colorMode": mode,
                }
                return {"structuredContent": status, "content": [{"type": "text", "text": json.dumps(status)}]}
            if "sourcePath" not in args:
                args = {**args, "sourcePath": source, "colorMode": mode}
                args.pop("projectPath", None)
        return super().call_tool(name, args, timeout, cancel, meta=meta)


def start(node: str, workspace: str | None, client: str) -> EngineProcess:
    from .lane import Denied

    try:
        root = toolchain.prepare_original()
    except (OSError, ValueError) as error:
        raise Denied(
            "ORIGINAL_UNAVAILABLE",
            "Original ModRetro requires the verified 1.0.35 files from setup, a local package or the Codex cache. "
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
    if workspace and (Path(workspace) / "gbdk.json").is_file():
        from ..system import engines, engine_api

        engine = SourceWorker(root, node=node, env=env, client_name=client)
        engine.profile = engines.imported(engine_api.ORIGINAL.pin(), "gbdk")["engine"]
    else:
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
