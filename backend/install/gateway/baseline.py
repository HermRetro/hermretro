"""The exact normalized sources at install, private to this copy and its rollback slot."""

import hashlib
import zipfile

from ... import catalog
from .. import install_archive, install_check, install_git, install_github, install_source
from ...catalog import layout, release
from ...system.safe_io import FileTooLarge, read_nofollow
from ...library.gateway import JobError
from ...publish.gateway import publish_git, publish_scan

__all__ = ["blobs", "checkout", "content", "current", "difference", "names", "original"]

BASE = layout.BASE_ARCHIVE


def names(root):
    return [
        p
        for p in release.files(root, source=True)
        if ("/" in p or catalog.descriptors.is_project_name(p) or p == "cover.png")
        and not p.startswith("build/")
        and not p.lower().endswith((".sav", ".gb", ".gbc", ".srm", ".state", ".ram"))
    ]


def content(root, name):
    install_archive.parts(name)
    raw, _ = publish_scan.read(root, name)
    if raw is None:
        raise JobError("TOO_BIG", "A source file exceeds the sharing limit.")
    return raw


def capture(root):
    path = root / layout.STATE_DIR / BASE
    with zipfile.ZipFile(path, "x", compression=zipfile.ZIP_DEFLATED, compresslevel=1) as archive:
        for name in names(root):
            archive.writestr("source/" + name, content(root, name))
    return catalog.file_sha256(path)


def original(root, record, folder, login=None):
    expected = record.get("baseArchive")
    if expected:
        path = root / layout.STATE_DIR / BASE
        try:
            raw, _ = read_nofollow(path, max_bytes=install_archive.MAX_ARCHIVE)
        except FileTooLarge:
            raise JobError(
                "CHANGED", "The original source archive changed. Restore the download before sharing."
            ) from None
        if hashlib.sha256(raw).hexdigest() != expected:
            raise JobError("CHANGED", "The original source archive changed. Restore the download before sharing.")
        install_archive.unpack(raw, folder, github=True)
    else:
        checkout(record, folder, record["commit"], login)
    return {p: content(folder, p) for p in names(folder)}


def checkout(record, folder, commit, login=None):
    source = install_source.from_record(record["source"])
    if not source.url.startswith(install_source.GITHUB) or not install_git.is_commit(commit):
        raise JobError("NO_BASE", "No GitHub revision for this project. Import the original source again.")
    if login:
        with install_github.account(login):
            install_github.download(source, commit, folder)
    else:
        install_github.download(source, commit, folder)


def blobs(files):
    return {name: publish_git.blob_id(value) for name, value in files.items()}


def current(root):
    found = {}
    total = 0
    for name in names(root):
        value = content(root, name)
        total += len(value)
        if total > install_check.MAX_TOTAL_BYTES or len(found) >= install_check.MAX_FILES:
            raise JobError("TOO_BIG", "The project exceeds the sharing limits.")
        found[name] = value
    return found


def difference(base, live):
    return sorted(p for p in base.keys() | live.keys() if base.get(p) != live.get(p))
