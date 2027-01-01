"""Keep the first standalone C build as this chat's game, including its single-file recipe."""

from __future__ import annotations

import json
import os
import time
from pathlib import Path

from ..game import descriptors, game_card, project
from ..system import capture_staging
from . import access, bindings, observe, workspace


def claim(registry, profile: str, conversation: str, sessions, folder: Path, args: dict) -> None:
    """Verify the reservation again under the same lock that binds the game to the chat."""
    root = folder.parent
    identifier = project.game_id(root)
    ids = [conversation, *sessions]
    with registry.locked():
        data = registry.load()
        kind, record = registry.binding_for(profile, ids, snapshot=data)
        if kind is None:
            record = bindings.kept_record(data, profile, set(ids))
        if (
            kind == "game"
            or bindings.standalone_workspace(record) != folder
            or identifier in data["games"]
            or registry._holding(root) is not registry
            or registry.owning_game(str(root), snapshot=data)
        ):
            raise bindings.BindingError("PROJECT_PATH", "This chat no longer owns that source folder.")
        source = workspace.draft_source(folder, args)
        if source is None:
            raise bindings.BindingError(
                "PROJECT_PATH", "Build one regular .c file in this chat's source folder. Omit outputPath."
            )
        recipe = {
            "name": record.get("name") or ("New Game" if source.stem == "main" else source.stem[:120]),
            "standaloneSource": source.relative_to(root).as_posix(),
            "colorMode": args.get("colorMode", "dmg"),
        }
        now = time.time()
        entry = registry._entry_at(None, root, now)
        entry["kind"] = "gbdk"
        data["games"][identifier] = entry
        # A plain chat may have rotated before it started its first broker worker.
        aliases = list(dict.fromkeys([record["storedId"], *bindings.session_aliases(record), *sessions]))
        if not bindings.claim_in(data, identifier, profile, conversation, aliases, "gbdk"):
            raise bindings.BindingError("ENGINE_MISMATCH", "Could not bind the C game to this conversation.")

        # Neither another conversation nor a replaced parent may redirect the descriptor write.
        name = descriptors.C_PROJECT_FILE
        with capture_staging.open_path(root) as directory:
            fd = os.open(name, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=directory)
            with os.fdopen(fd, "w", encoding="utf-8") as stream:
                try:
                    stream.write(json.dumps(recipe, indent=2) + "\n")
                    stream.flush()
                    if not access.compatible(root, entry["engine"]):
                        raise bindings.BindingError("PROJECT_PATH", "The C project folder changed.")
                    registry._update_project(entry, root, now)
                    registry.save(data)
                except BaseException:
                    if os.path.samestat(os.fstat(fd), os.stat(name, dir_fd=directory, follow_symlinks=False)):
                        os.unlink(name, dir_fd=directory)
                    raise
    observe.scaffold(root)
    if "engineRelease" in entry:
        game_card.set_fields(root, {"engineRelease": entry["engineRelease"]})
