"""The staging directory is private until commit."""

from __future__ import annotations

import json
import os
import secrets
import stat
from contextlib import ExitStack, suppress
from pathlib import Path

from ...system import file_identity
from ...system.profiles import STUDIO_PROFILE
from ...toolchain import first_run_store as store
from . import profile_publication as publication, studio_profile, studio_settings

_DIRECTORY = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


def marker_at(target: Path) -> dict:
    """Read the marker inside this profile. Staging, symlinks or special files cannot redirect the read."""
    with ExitStack() as opened:
        directory = os.open(target, _DIRECTORY)
        opened.callback(os.close, directory)
        return marker_in(opened, marker_folder(opened, directory))


def marker_folder(opened: ExitStack, profile: int) -> int:
    """The marker's folder inside the profile open at ``profile``, reached without following a link."""
    directory = profile
    for name in studio_settings.MARKER.parts[:-1]:
        directory = os.open(name, _DIRECTORY, dir_fd=directory)
        opened.callback(os.close, directory)
    return directory


def marker_in(opened: ExitStack, folder: int) -> dict:
    fd = os.open(studio_settings.MARKER.name, os.O_RDONLY | os.O_NONBLOCK | os.O_NOFOLLOW, dir_fd=folder)
    reader = opened.enter_context(os.fdopen(fd, "rb"))
    info = os.fstat(fd)
    if not stat.S_ISREG(info.st_mode) or info.st_size > 128 * 1024:
        raise ValueError("Invalid studio marker")
    marker = json.loads(reader.read(128 * 1024 + 1))
    return marker if isinstance(marker, dict) else {}


def _bound(target, record):
    try:
        marker = marker_at(target)
    except FileNotFoundError:
        return False
    return (
        not target.is_symlink()
        and marker.get("setup_session") == record["session"]
        and file_identity.same(marker.get("incarnation"), store.incarnation(target))
        and studio_profile.is_finished(target)
    )


def _bind(record, target):
    record.update(
        profile=store.incarnation(target),
        deletion=store.deletion_stamp(Path(record["deletion_path"])),
    )
    store.save(record)


def create(target: Path, session: str, *, run=None):
    parent = target.parent
    initial = store.required(session)
    if initial["profile_path"] != str(parent.resolve() / target.name) or initial["completed"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
    target.parent.mkdir(parents=True, exist_ok=True)
    with publication.profiles_directory(target) as (target, profiles):
        publication.lock_profiles(profiles)
        deleted = publication.Tombstone(target, profiles)
        with store.locked():
            record = store.required(session)
            if record["completed"]:
                raise store.FirstRunError("SETUP_CHANGED", "Setup has already finished.")
            if _bound(target, record):
                # Recover a publication that finished before its reply or final record write.
                if deleted.identity is not None:
                    entry = publication.profile_entry(target, profiles)
                    if not deleted.matches_receipt(entry):
                        raise store.FirstRunError("SETUP_CHANGED", "The studio was deleted.")
                    deleted.clear(entry)
                _bind(record, target)
                restored = True
            else:
                _check_destination(record, target)
                restored = False
        if restored:
            return

        def publish(staging, destination, expected, parent, tombstone):
            with store.locked():
                current = store.required(session)
                _check_destination(current, destination)
                publication.publish(staging, destination, expected, parent, tombstone)
                _bind(current, destination)

        # Session-based setup always starts a self-contained studio, regardless of who opened setup.
        studio_profile._create(
            STUDIO_PROFILE,
            target,
            studio_profile.commands_in_profile(parent, profiles, run or studio_profile.run_hermes),
            profiles,
            deleted,
            session=session,
            publish=publish,
        )


def _check_destination(record, target):
    if not store.names(record, target) or record["completed"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")


def proof(record, profile) -> str | None:
    marker = profile.get("marker")
    if not record or not marker:
        return None
    incarnation = marker["incarnation"]
    folder = profile["profile"]
    if file_identity.same(record["profile"], folder):
        proven = file_identity.same(incarnation, record.get("adopted_from"))
    elif file_identity.same(incarnation, folder):
        proven = profile["state"] == "owned" and record["completed"] and marker["setup_session"] == record["session"]
    else:
        proven = file_identity.same(incarnation, record["profile"]) or _replaced_again(record, marker)
    if not proven:
        return None
    return store.fingerprint([incarnation, marker["setup_session"], record["session"], record["profile"]])


def _replaced_again(record, marker) -> bool:
    """Whether the marker is the one an adoption of this record began from, in a folder replaced once more since,
    with the session setup takes from it afterwards (``studio_profile._finish_locked``)."""
    began, incarnation = record.get("adopted_from"), marker["incarnation"]
    return (
        file_identity.is_inode(began)
        and file_identity.is_inode(incarnation)
        and file_identity.same(incarnation, began)
        and (record["provider_decision"] == "legacy" or marker["setup_session"] == record["session"])
    )


def adopt(target, profiles, profile, record, params) -> None:
    shown = params.get("adoptable")
    if (
        params.get("snapshot") != profile["snapshot"]
        or params.get("session") != (record or {}).get("session")
        or shown is None
        or shown != proof(record, profile)
    ):
        raise _changed()
    incarnation = profile["marker"]["incarnation"]
    if not file_identity.same(record["profile"], profile["profile"]):
        if not file_identity.same(incarnation, profile["profile"]):
            record["adopted_from"] = incarnation
        record.update(profile=profile["profile"], deletion=profile["deletion"])
        store.save(record)
    if not file_identity.same(incarnation, profile["profile"]):
        _write_incarnation(target, profiles, profile["profile"])


def _write_incarnation(target, profiles, incarnation) -> None:
    expected = publication.profile_entry(target, profiles)
    if expected is None or file_identity.inode(expected) != incarnation:
        raise _changed()
    try:
        with publication.open_profile(target, profiles, expected) as directory, ExitStack() as opened:
            folder = marker_folder(opened, directory)
            marker = marker_in(opened, folder)
            _replace(
                folder,
                {**marker, "incarnation": incarnation},
                lambda: publication.require_entry(target, profiles, expected),
            )
    except FileExistsError:
        raise _changed() from None


def _replace(folder, marker, check) -> None:
    """Replace the marker inside its pinned folder, after ``check`` confirms the profile is still the one pinned."""
    temporary = f".{studio_settings.MARKER.name}.{secrets.token_hex(16)}.tmp"
    handle = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o644, dir_fd=folder)
    try:
        with os.fdopen(handle, "w", encoding="utf-8") as writer:
            writer.write(json.dumps(marker) + "\n")
        check()
        os.replace(temporary, studio_settings.MARKER.name, src_dir_fd=folder, dst_dir_fd=folder)
    finally:
        with suppress(FileNotFoundError):
            os.unlink(temporary, dir_fd=folder)


def _changed() -> store.FirstRunError:
    return store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
