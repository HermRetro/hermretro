"""The studio profile is prepared in a private directory, with its initial settings and SOUL in
place, before Hermes or the user can see it. Existing profiles keep their own turn limit and SOUL
edits. Only Hermes config commands and its own key writer write the studio's config.
"""

from __future__ import annotations

import hashlib
import json
import os
import stat
import subprocess
import tempfile
import threading
import time
from collections.abc import Callable
from pathlib import Path

from ...hermes import api as hermes_api
from ...system import file_identity, paths, safe_io
from ...system.errors import CodedError
from ...system.profiles import STUDIO_PROFILE, is_studio, profile_name  # noqa: F401 - is_studio: callers read it here
from ...toolchain import first_run_store
from . import profile_publication, studio_settings
from .studio_settings import COMPACT_AT_TOKENS, DISABLED_TOOLSETS, MARKER

DESCRIPTION = "hermretro: Game Boy Color development for the ModRetro Chromatic"
SOUL_FILE = paths.PLUGIN_ROOT / "profile" / "SOUL.md"
# SHA-256 of every SOUL.md this plugin has shipped, the current one last: a change to profile/SOUL.md adds its hash at
# the end (tests/backend/setup/test_studio_soul.py fails until it does), so the one before it stays listed.
SHIPPED_SOULS = (
    "4a5f6954d64a86470419d70d67340d0e0d551aaae10a21bfd24a8d6a241ad1c5",
    "27585f72bfd4de1c745b0ba4df21b891577fb3a7eeb3c3faf5ca84314056e385",
    "5f6b61c41f1be0c5c691243dbd176dd5ff13da82fdf6be432c37ddde3ac67cb3",
    "0d723cea8a6bb62e7819d0a371a802a4481895b1c9de751f8e32ff859ce01218",
    "fc761b6efa1d664e24b9e444be7732b7a42a4b6e985f9b43a48984e25d494749",
    "6d377ff6cab65ce8e963c86054fba870633afc4bf6f3e8464559741c6438adea",
    "2684e265efd7adfa7318ec61cacca44277de39ccbed2ea0dea2d61eb38ded4e6",
)
# Every one before the current. A profile whose SOUL is still exactly one of these was never edited by the user, so it
# is updated (refresh_soul).
OLDER_SOULS = frozenset(SHIPPED_SOULS) - {SHIPPED_SOULS[-1]}
# The profile's own empty working folder: new chats in the profile start here (terminal.cwd).
WORKSPACE = "workspace"


def refresh_soul(profile_home: Path) -> bool:
    """Never one the user has edited, nor a link, so the studio profile gets each release's SOUL however the plugin
    was updated: through the page, with ``hermes plugins update`` or as a linked checkout. A failed write raises
    OSError."""
    soul = profile_home / "SOUL.md"
    return _replace_soul(soul, _shipped_before)


def _read_soul(soul: str | Path, directory: int | None = None) -> bytes | None:
    """Read a plain SOUL file without following a link or waiting on a pipe."""
    try:
        handle = os.open(soul, os.O_RDONLY | os.O_NONBLOCK | os.O_NOFOLLOW, dir_fd=directory)
    except OSError:
        return None
    with os.fdopen(handle, "rb") as reader:
        try:
            if stat.S_ISREG(os.fstat(reader.fileno()).st_mode):
                return reader.read()
        except OSError:
            pass
    return None


def _shipped_before(soul: Path) -> bool:
    data = _read_soul(soul)
    return data is not None and hashlib.sha256(data).hexdigest() in OLDER_SOULS


class _SoulChanged(Exception):
    pass


def _replace_soul(soul: Path, can_replace: Callable[[Path], bool]) -> bool:
    """Replace a matching SOUL atomically, keeping its mode and rechecking before the swap."""
    if not can_replace(soul):
        return False
    try:
        mode = stat.S_IMODE(soul.stat().st_mode)
    except OSError:
        mode = 0o644  # a new file, readable as one written the usual way

    def recheck():
        if not can_replace(soul):
            raise _SoulChanged

    try:
        safe_io.atomic_write_bytes(
            soul,
            SOUL_FILE.read_bytes(),
            create_parent=False,
            mode=mode,
            prefix=".SOUL.md.",
            suffix=".tmp",
            before_replace=recheck,
        )
    except _SoulChanged:
        return False
    return True


class StudioProfileError(CodedError):
    pass


def installed_in(root: Path | None = None) -> dict:
    """Where this copy of the plugin is installed: ``{"profile": name, "linked": False}`` for a copy Hermes installed
    into ``<home>/plugins/`` (the profile that updates it), ``{"profile": None, "linked": True}`` for a checkout linked
    in from elsewhere (Hermes does not update those). The studio profile only links that copy, so the path is resolved."""
    linked = {"profile": None, "linked": True}
    root = (root or paths.PLUGIN_ROOT).resolve()
    if root.parent.name != "plugins":
        return linked
    base = hermes_api.default_hermes_root()
    if base is None or not base.is_absolute():
        return linked
    home = root.parent.parent
    if home == base.resolve():
        return {"profile": "default", "linked": False}
    # The shared profiles directory can itself be relocated. A bare plugins/ folder in
    # an unrelated checkout must never authorize an update or a reset in another home.
    if home.parent != (base / "profiles").resolve() or home.name == "default":
        return linked
    try:
        candidate = hermes_api.profile_dir(home.name)
    except (ImportError, ValueError):
        return linked
    if candidate.resolve() != home or hermes_api.profile_is_deleted(candidate):
        return linked
    return {"profile": home.name, "linked": False}


def studio_dir(*, inspect_leaf: bool = False) -> Path:
    return hermes_api.profile_dir(STUDIO_PROFILE, inspect_leaf=inspect_leaf)


def _exists(target: Path) -> bool:
    return not target.is_symlink() and target.is_dir() and hermes_api.profile_has_identity(target)


def _ours(target: Path) -> bool:
    if (target / MARKER).is_file():
        return True
    try:
        text = (target / "profile.yaml").read_text(encoding="utf-8")
    except OSError:
        return False
    return DESCRIPTION in text


def studio_is_ours() -> bool:
    """Whether the profile named ``hermretro`` is the one this plugin made (never a profile of the user's own that
    happens to have the name)."""
    target = studio_dir()
    return _exists(target) and not hermes_api.profile_is_deleted(target) and _ours(target)


def _has_plugin(target: Path) -> bool:
    return (target / "plugins" / paths.PLUGIN_ID / "plugin.yaml").is_file()


def is_finished(target: Path) -> bool:
    """Finished, not merely linked: the marker is written last, after every command succeeded."""
    return _has_plugin(target) and (target / MARKER).is_file()


def _can_resume(target: Path) -> bool:
    try:
        with profile_publication.profiles_directory(target) as (target, profiles):
            entry = profile_publication.profile_entry(target, profiles)
            return (
                entry is not None
                and stat.S_ISDIR(entry.st_mode)
                and is_finished(target)
                and profile_publication.Tombstone(target, profiles).matches_receipt(entry)
            )
    except OSError:
        return False


def describe(home: Path, target: Path | None = None) -> dict:
    name = profile_name(home)
    if name == STUDIO_PROFILE:
        return {
            "name": name,
            "is_studio": True,
            "studio": {
                "name": STUDIO_PROFILE,
                "exists": True,
                "installed": True,
                "ours": True,
            },
        }
    target = target or studio_dir(inspect_leaf=True)
    exists = _exists(target)
    deleted = exists and hermes_api.profile_is_deleted(target)
    resumable = deleted and _can_resume(target)
    ours = resumable or (exists and not deleted and _ours(target))
    return {
        "name": name,
        "is_studio": False,
        "studio": {
            "name": STUDIO_PROFILE,
            "exists": exists,
            "installed": exists and not deleted and is_finished(target),
            "ours": ours,
            # Someone else's profile has the name: finishing it would be refused (NAME_TAKEN), so the page says so
            # before it downloads anything.
            "conflict": target.is_symlink()
            or (exists and not resumable and (deleted or (not ours and not _has_plugin(target)))),
        },
    }


def _link(source: Path, destination: Path) -> str:
    source = source.resolve()
    try:
        if destination.is_symlink() and _target_is_gone(destination):
            # A link to a copy that is gone (the profile it was in was deleted): only the link is removed.
            destination.unlink()
        if destination.is_symlink() or destination.exists():
            if destination.resolve() == source:
                return "linked"
            if (destination / "plugin.yaml").is_file():
                return "own copy"  # installed there for real; leave it
            raise StudioProfileError("LINK_BLOCKED", f"{destination} exists and is not this plugin.")
        destination.parent.mkdir(parents=True, exist_ok=True)
        os.symlink(source, destination, target_is_directory=True)
    except OSError as error:
        raise StudioProfileError(
            "LINK_FAILED",
            f"Hermes could not link the plugin into the new profile on this system ({error.strerror or error}).",
        ) from error
    return "linked"


def _target_is_gone(link: Path) -> bool:
    """One that cannot be read just now (no permission, a drive that answers with an error) is still there: that
    error is the caller's to report."""
    try:
        link.stat()
    except FileNotFoundError:
        return True
    return False


def run_hermes(target: Path, *arguments: str) -> None:
    try:
        done = hermes_api.run_profile_command(target, *arguments)
    except (OSError, subprocess.TimeoutExpired) as error:
        raise StudioProfileError(
            "HERMES_COMMAND_FAILED",
            f"`hermes {' '.join(arguments[:2])}` could not be run in the new profile ({type(error).__name__}).",
        ) from error
    if done.returncode != 0:
        tail = (done.stderr or done.stdout or "").strip().splitlines()[-3:]
        raise StudioProfileError(
            "HERMES_COMMAND_FAILED", f"`hermes {' '.join(arguments[:2])}` failed in the new profile: " + " ".join(tail)
        )


# One finish at a time in this process: the install, Setup's button, Build's Repair and the in-app update can all
# ask at once, and the hermes config commands must never run concurrently on one profile. A call made while
# another runs waits for it and shares its answer (or its error) instead of running every command again.
_finishing = threading.Lock()
_flight: dict = {}


def finish(home: Path, **options) -> dict:
    """Concurrent calls in this process share the result."""
    with _finishing:
        flight = _flight.get("current")
        leader = flight is None
        if leader:
            flight = _flight["current"] = {"done": threading.Event()}
    if not leader:
        flight["done"].wait()
        if "error" in flight:
            raise flight["error"]
        return {**flight["answer"], "shared": True}
    try:
        flight["answer"] = _finish(home, **options)
        return flight["answer"]
    except BaseException as error:
        flight["error"] = error
        raise
    finally:
        with _finishing:
            _flight.pop("current", None)
        flight["done"].set()


def _finish(home: Path, *, target: Path | None = None, run=run_hermes, create: bool = False) -> dict:
    if profile_name(home) == STUDIO_PROFILE:
        return {"ok": True, "profile": STUDIO_PROFILE, "already": True}
    target = target or studio_dir(inspect_leaf=True)
    if target.is_symlink():
        raise _name_taken()
    if create:
        target.parent.mkdir(parents=True, exist_ok=True)
    elif not target.parent.is_dir():
        raise _not_created()
    try:
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            expected = profile_publication.profile_entry(pinned, profiles) if not create else None
            profile_publication.lock_profiles(profiles)
            if not create:
                profile_publication.require_entry(pinned, profiles, expected)

            return _finish_locked(home, pinned, commands_in_profile(target.parent, profiles, run), create, profiles)
    except FileExistsError:
        raise _name_taken() from None


def commands_in_profile(parent, profiles, run):
    def run_in_profile(directory, *args):
        # Hermes uses the lexical profiles/ parent to find the shared Hermes root.
        profile_publication.require_profiles_directory(parent, profiles, follow_symlinks=True)
        run(parent / directory.name, *args)

    return run_in_profile


def _finish_locked(home: Path, target: Path, run, create: bool, profiles: int, *, serving=False) -> dict:
    expected = profile_publication.profile_entry(target, profiles)
    deleted = profile_publication.Tombstone(target, profiles)
    if expected is not None and not stat.S_ISDIR(expected.st_mode):
        raise _name_taken()
    # An older Desktop can still call studio_profile while another window runs the new installer.
    record = first_run_store.read()
    marker = studio_settings.read_marker(target) if expected else None
    if (
        record
        and record["profile_path"] == str(target)
        and first_run_store.names(record, target, deleted.marker)
        and record["provider_decision"] != "legacy"
        and (marker or {}).get("setup_session") != record["session"]
    ):
        raise StudioProfileError(
            "SETUP_CHANGED",
            "Continue first-time setup in the current HermRetro page.",
        )
    if expected and not file_identity.same(
        (marker or {}).get("incarnation", file_identity.inode(expected)), file_identity.inode(expected)
    ):
        raise _name_taken()
    exists = expected is not None and hermes_api.profile_has_identity(target)
    profile_publication.require_entry(target, profiles, expected)
    if not exists:
        if not create:
            raise _not_created()
        return _create(home, target, run, profiles, deleted)

    ready = is_finished(target)
    if deleted.identity is not None:
        if not ready or not deleted.matches_receipt(expected):
            raise _name_taken()
        deleted.clear(expected)
        return {"ok": True, "profile": STUDIO_PROFILE, "already": True}

    with profile_publication.open_profile(target, profiles, expected) as directory:

        def check():
            profile_publication.require_entry(target, profiles, expected)
            deleted.check()
            if not hermes_api.profile_has_identity(target) or not (_ours(target) or _has_plugin(target)):
                raise _name_taken()

        check()
        if serving and ready and _current_studio(target, marker):
            check()
            return {"ok": True, "profile": STUDIO_PROFILE, "already": True}
        if create and ready:
            return {"ok": True, "profile": STUDIO_PROFILE, "already": True}
        soul = target / "SOUL.md"
        keep_missing = not os.path.lexists(soul)
        try:
            return _configure(
                home,
                target,
                run,
                workspace=(target / WORKSPACE).resolve(),
                staged=False,
                check=check,
            )
        finally:
            # Every CLI subprocess can seed Hermes's own SOUL while initializing its home.
            if keep_missing:
                profile_publication.discard_generated_file(
                    soul, directory, lambda path, parent: hermes_api.is_default_soul(_read_soul(path, parent))
                )


def _current_studio(target: Path, marker: dict | None) -> bool:
    """Prove a no-op repair. Any uncertainty keeps the full activation and repair path."""
    workspace = target / WORKSPACE
    link = target / "plugins" / paths.PLUGIN_ID
    package = paths.PLUGIN_ROOT / "skills"
    try:
        if not (
            marker
            and marker.get("made_by") == paths.PLUGIN_ID
            and marker.get("version") == paths.PLUGIN_VERSION
            and file_identity.same(marker.get("incarnation"), file_identity.inode(target.stat()))
            and marker.get("workspace") == str(workspace)
            and marker.get("disabled_toolsets") == list(DISABLED_TOOLSETS)
            and workspace.is_dir()
            and not workspace.is_symlink()
            and link.is_symlink()
            and link.resolve(strict=True) == package.resolve(strict=True)
            and not _shipped_before(target / "SOUL.md")
            and hermes_api.serving_plugin_enabled(target, paths.PLUGIN_ID, paths.studio_package_version())
        ):
            return False
        hermes_api.verify_profile_skills(target)
        config = hermes_api.read_profile_config(target)
        selection = config.get("plugins")
        if (
            not isinstance(selection, dict)
            or selection.get("enabled") != [paths.PLUGIN_ID]
            or selection.get("disabled") != []
        ):
            return False
        if studio_settings.turn_limit_due(config) or studio_settings.compaction_cap_due(config.get("compression")):
            return False
        studio_settings.verify_defaults(target, studio_settings.first_defaults(config, workspace), config=config)
        return True
    except (OSError, ValueError, TypeError, RuntimeError, ImportError):
        return False


def _not_created() -> StudioProfileError:
    return StudioProfileError("NOT_CREATED", "The hermretro profile has not been created yet.")


def _name_taken() -> StudioProfileError:
    return StudioProfileError(
        "NAME_TAKEN",
        f"A profile named {STUDIO_PROFILE} already exists and was not made by Chromatic "
        "Studio. Rename or remove it, then try again.",
    )


def _create(
    home: Path,
    target: Path,
    run,
    profiles: int,
    deleted: profile_publication.Tombstone,
    *,
    session=None,
    publish=None,
) -> dict:
    # A leftover can have its own workspace link. Start fresh chat in the new profile itself.
    workspace = target / WORKSPACE
    expected = profile_publication.creation_candidate(target, profiles, deleted)
    # Hermes ignores dot-prefixed directories. Publish the preferences and finish marker
    # together so a retry can tell a cleared setting from an unseeded one.
    with tempfile.TemporaryDirectory(dir=target.parent, prefix=f".{target.name}-") as directory:
        staging = Path(directory)
        hermes_api.prepare_profile(
            staging,
            description=DESCRIPTION,
            soul=SOUL_FILE.read_text(encoding="utf-8"),
        )

        def check_staging():
            config = staging / "config.yaml"
            if config.is_symlink() or (config.exists() and not config.is_file()):
                raise ValueError("Expected a private studio configuration.")

        answer = _configure(home, staging, run, workspace=workspace, staged=True, session=session, check=check_staging)
        check_staging()
        deleted.record(staging)
        (publish or profile_publication.publish)(staging, target, expected, profiles, deleted)
    return {**answer, "soul_written": True}


def _configure(
    home: Path,
    target: Path,
    run,
    *,
    workspace: Path,
    staged: bool,
    check,
    session=None,
) -> dict:
    def configure(*args):
        check()
        run(target, *args)

    check()
    plugin = _link(paths.PLUGIN_ROOT / "skills", target / "plugins" / paths.PLUGIN_ID)
    finished = studio_settings.read_marker(target)
    # Only an unpublished profile can use the grouped writer.
    session = session or (finished or {}).get("setup_session")
    configure("plugins", "enable", paths.PLUGIN_ID)
    # A finished profile keeps its own toolset and workspace choices during repair.
    check()
    config = hermes_api.read_profile_config(target)
    set_toolsets = studio_settings.toolsets_are_the_plugins(config, finished)
    grouped = False
    if staged:
        defaults = studio_settings.first_defaults(config, workspace)
        # Snapshot before either writer runs. Only missing memory keys belong to setup.
        expected = defaults | dict.fromkeys(studio_settings.memory_keys_due(config), False)
        if not finished:
            check()
            (target / WORKSPACE).mkdir(parents=True, exist_ok=True)
            grouped = hermes_api.seed_profile_config(target, expected)
    if set_toolsets and not grouped:
        configure(
            "config",
            "set",
            "agent.disabled_toolsets",
            json.dumps(list(DISABLED_TOOLSETS)),
        )
    check()
    if not grouped or studio_settings.turn_limit_due(config):
        studio_settings.refresh_turn_limit(target)
    try:
        # The grouped write already includes missing memory settings. verify_defaults
        # reads them back together with the rest of the new profile below.
        if not grouped:
            studio_settings.refresh_memory(target)
    except hermes_api.ConfigWriterUnavailable:
        if not staged:
            raise
        # Only unpublished profiles have a CLI fallback and mandatory read-back.
        check()
        for key in studio_settings.memory_keys_due(hermes_api.read_profile_config(target)):
            configure("config", "set", key, "false")
    if grouped:
        set_cwd = True
    else:
        # No Hermes default skills, only the essential hermes-agent one (Hermes always keeps it) and the
        # plugin's own. The profile is created with no_skills; this keeps `hermes update` from seeding
        # them later even when the profile was made some other way. Nothing on disk is deleted.
        if not staged:
            configure("skills", "opt-out")
        # No automatic post-turn self-improvement review: it would write its own skills and memories next
        # to the plugin's (`/refine` still works on request).
        configure("config", "set", "auxiliary.background_review.enabled", "false")
        configure("config", "set", "curator.enabled", "false")  # nor the weekly skill curator
        if studio_settings.compaction_cap_due(hermes_api.read_profile_config(target).get("compression")):
            configure("config", "set", "compression.threshold_tokens", str(COMPACT_AT_TOKENS))
        # Every chat in the profile opens in its own workspace folder (an absolute, existing directory is
        # what Hermes accepts as terminal.cwd). Games themselves still go in the plugin's games folder.
        check()
        (target / WORKSPACE).mkdir(parents=True, exist_ok=True)
        set_cwd = studio_settings.cwd_is_the_plugins(hermes_api.read_profile_config(target), finished, workspace)
        if set_cwd:
            configure("config", "set", "terminal.cwd", str(workspace))

    check()
    if staged:
        try:
            hermes_api.verify_profile_skills(target)
            studio_settings.verify_defaults(target, expected)
        except ValueError as error:
            raise StudioProfileError("HERMES_COMMAND_FAILED", str(error)) from error
    write_soul = refresh_soul(target)
    check()
    # What the plugin gave: this release's, or what the marker held while the user's own was kept.
    given = {
        "disabled_toolsets": list(DISABLED_TOOLSETS) if set_toolsets else finished.get("disabled_toolsets"),
        "workspace": str(workspace) if set_cwd else finished.get("workspace"),
    }
    marker = target / MARKER
    marker.parent.mkdir(parents=True, exist_ok=True)
    directory_stat = target.stat()
    paths.write_json_atomic(
        marker,
        {
            "made_by": paths.PLUGIN_ID,
            "incarnation": file_identity.inode(directory_stat),
            "version": paths.PLUGIN_VERSION,
            "from_profile": STUDIO_PROFILE if session else (finished or {}).get("from_profile") or profile_name(home),
            **({"setup_session": session} if session else {}),
            "at": int(time.time()),
            **{name: value for name, value in given.items() if value is not None},
        },
        indent=None,
    )
    return {
        "ok": True,
        "profile": STUDIO_PROFILE,
        "plugin": plugin,
        "disabled_toolsets": list(DISABLED_TOOLSETS),
        "soul_written": write_soul,
        "workspace": str(workspace),
    }
