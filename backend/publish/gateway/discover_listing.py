"""Stage only selected screenshots. A submission reads its metadata back at the published commit."""

import base64
import contextvars
import hashlib
import json
import re
import struct
import zlib
from collections import deque
from concurrent.futures import ThreadPoolExecutor

from ...game import PNG_MAGIC, file_sha256, game_cover, game_id, layout, thumbnails
from ...install import discover as catalogue
from ...library.gateway import JobError
from ...player import screenshot_bytes
from .. import github_repository, publish_github
from . import discover_local, publish_scan

LISTING = "discover/listing.json"
GENRES = ("Action", "Adventure", "Arcade", "Platformer", "Puzzle", "Racing", "RPG", "Sports", "Strategy", "Other")
SHOTS = ("discover/01.png", "discover/02.png", "discover/03.png")
SAVED_SHOTS = 9


def require(condition, message="Check the published Discover listing and try again."):
    if not condition:
        raise JobError("DISCOVER", message)


def _metadata(draft, changes):
    result = {}
    for field, limit in (("title", 64), ("description", 500)):
        value = draft.get(field)
        require(
            isinstance(value, str)
            and 1 <= len(value.strip()) <= limit
            and (value if field == "title" else value.replace("\n", " ")).isprintable(),
            f"Enter a {field} of 1–{limit} characters.",
        )
        result[field] = value.strip()
    require(draft.get("genre") in GENRES, "Choose a Discover genre.")
    require(isinstance(changes, str) and len(changes) <= 1000 and changes.isprintable())
    metadata = {**result, "genre": draft["genre"], "changelog": changes}
    # JSON escapes a newline as a backslash and "n", hiding a token's leading word boundary.
    for field, text in metadata.items():
        for number, line in enumerate(text.splitlines(), 1):
            findings = publish_scan.line_findings(field, number, line)
            if findings:
                raise JobError(findings[0]["code"], findings[0]["message"])
    return metadata


def check_rights(draft):
    require(isinstance(draft, dict) and draft.get("rights") is True, "Confirm your rights to share this game.")


def _chunk(kind, body):
    return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))


def _rgb(data, compressed, error, keyed):
    depth, colour = data[24:26]
    channels = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}.get(colour)
    require(channels and (depth == 8 or colour in (0, 3) and depth in (1, 2, 4)), error)
    stride = 1 + 160 * channels * depth // 8
    size = 144 * stride
    stream = zlib.decompressobj()
    raw = bytearray(stream.decompress(compressed, size + 1))
    require(len(raw) == size and stream.eof and not stream.unused_data, error)
    # Probe and published images are unfiltered. Chrome captures can use Up on every row.
    filters = raw[::stride]
    if not keyed and colour in (2, 6) and filters in (bytes(144), b"\x02" * 144):
        del raw[::stride]
        if filters[0] == 2:
            # Up adds each byte to the one above, modulo 256. Sum a row at once.
            # Each 16-bit slot holds up to 144 * 255 without carrying into its neighbour.
            row_size = stride - 1
            padded = bytearray(2 * row_size)
            total = 0
            for start in range(0, len(raw), row_size):
                padded[::2] = raw[start : start + row_size]
                total += int.from_bytes(padded, "little")
                raw[start : start + row_size] = total.to_bytes(len(padded), "little")[::2]
        if colour == 6:
            require(raw[3::4] == b"\xff" * (160 * 144), error)
            del raw[3::4]
        return raw
    width, height, pixels = game_cover.decode_png(data)
    require((width, height) == (160, 144) and all(pixel[3] == 255 for pixel in pixels), error)
    return bytes(channel for pixel in pixels for channel in pixel[:3])


def _screenshot(encoded):
    error = "Choose an opaque 160×144 PNG screenshot."
    try:
        data = thumbnails.decode_png(encoded, game_cover.MAX_COVER_BYTES)
    except ValueError:
        raise JobError("DISCOVER", error)
    return _normalize(data, error)


def _normalize(data, error):
    """Re-encode only the visible pixels, dropping metadata and any trailing payload."""
    try:
        require(data.startswith(PNG_MAGIC) and 33 <= len(data) <= game_cover.MAX_COVER_BYTES, error)
        header = struct.pack(">II", 160, 144)
        require(data[12:24] == b"IHDR" + header and data[26:29] == bytes(3), error)
        compressed = bytearray()
        keyed = False
        palette = 0
        started = False
        ended = False
        colour = data[25]
        pos = 8
        while pos + 12 <= len(data):
            length, kind = struct.unpack_from(">I4s", data, pos)
            end = pos + 8 + length
            require(
                end + 4 <= len(data) and zlib.crc32(data[pos + 4 : end]) == struct.unpack_from(">I", data, end)[0],
                error,
            )
            require(kind != b"IHDR" or (pos == 8 and length == 13 and data[24] in (1, 2, 4, 8)), error)
            if kind == b"PLTE":
                require(not palette and not keyed and not started and colour in (2, 3, 6), error)
                require(0 < length <= 3 << data[24] and length % 3 == 0, error)
                palette = length // 3
            if kind == b"tRNS":
                require(not keyed and not started, error)
                require((colour == 3 and 0 < length <= palette) or length == {0: 2, 2: 6}.get(colour), error)
                keyed = True  # The full decoder checks pixels against the transparency key.
            if kind == b"IDAT":
                require(not ended and (colour != 3 or palette), error)
                started = True
                compressed.extend(data[pos + 8 : end])
            elif started:
                ended = True
            require(kind in (b"IHDR", b"PLTE", b"IDAT", b"IEND") or kind[0] & 32, error)
            pos = end + 4
            if kind == b"IEND":
                require(length == 0, error)
                break
        else:
            raise ValueError
        rgb = _rgb(data, compressed, error, keyed)
    except (ValueError, zlib.error):
        raise JobError("DISCOVER", error)
    rows = b"".join(b"\0" + rgb[i : i + 480] for i in range(0, len(rgb), 480))
    return (
        PNG_MAGIC
        + _chunk(b"IHDR", header + bytes((8, 2, 0, 0, 0)))
        + _chunk(b"IDAT", zlib.compress(rows))
        + _chunk(b"IEND", b"")
    )


def stage_cover(copy):
    """Normalize the publication snapshot only. The local baseline keeps the creator's original."""
    path = copy / game_cover.COVER_FILE
    clean = _normalize(path.read_bytes(), "Choose an opaque 160×144 PNG cover.")
    path.write_bytes(clean)
    return hashlib.sha256(clean).hexdigest()


def picker_image(encoded):
    """Give identical published RGB and local RGBA frames one key in the picker."""
    return base64.b64encode(_screenshot(encoded)).decode("ascii")


def saved_screenshots(root):
    """The newest screenshots of the game that a listing can show, each picture once."""
    found = {}
    # Invalid files and alternate encodings don't count toward the picture limit.
    recent = deque(maxlen=SAVED_SHOTS)
    for data in screenshot_bytes(root, game_id(root), max_bytes=game_cover.MAX_COVER_BYTES):
        # Keep room for a 90 KiB RGBA frame plus PNG overhead, without retaining large metadata.
        if len(data) <= 96 * 1024:
            if data in recent:
                continue
            recent.append(data)
        try:
            image = _normalize(data, "")
        except JobError:
            continue
        found[base64.b64encode(image).decode("ascii")] = None
        if len(found) == SAVED_SHOTS:
            break
    return list(found)


def check_license(copy):
    path = copy / "LICENSE"
    require(
        path.stat().st_size <= catalogue.MAX_LICENSE and catalogue.valid_license(path.read_bytes()),
        "Use a nonempty UTF-8 LICENSE up to 64 KiB for Discover.",
    )


def _grant(repo, version, hashes):
    return {"purpose": "discover-delivery-v1", "repository": repo.lower(), "version": version, "files": hashes}


def _encoded(metadata):
    return (json.dumps(metadata, ensure_ascii=False, indent=2) + "\n").encode("utf-8")


def stage(root, copy, rom, draft, changes, *, repo=None, version=None):
    check_rights(draft)
    require(draft.keys() - {"mirror"} == {"title", "description", "genre", "screenshots", "rights"})
    require(type(draft.get("mirror", False)) is bool)
    metadata = _metadata(draft, changes)
    shots = draft.get("screenshots")
    require(isinstance(shots, list) and 1 <= len(shots) <= len(SHOTS), "Choose one to three screenshots.")
    require(rom in layout.GAME_ROMS, "Build the game before sharing on Discover.")
    # Validate the whole selection before launching a probe or writing any listing files.
    require(all(isinstance(shot, str) for shot in shots), "Choose an opaque 160×144 PNG screenshot.")
    images = {shot: _screenshot(shot) for shot in dict.fromkeys(shots)}
    report = discover_local.inspect(root)
    require(report.get("ok"), report.get("error") or "Run the Discover checks again.")
    for check in report["checks"]:
        require(check["status"] != "failed", check["message"])
    staged = copy / rom
    try:
        digest = file_sha256(staged, regular=staged.lstat(), memo=False)
    except OSError:
        raise JobError("DISCOVER", "The game changed. Run the Discover checks again.")
    require(report["romSha256"] == digest, "The game changed. Run the Discover checks again.")
    (copy / "discover").mkdir()
    paths = SHOTS[: len(shots)]
    for path, shot in zip(paths, shots, strict=True):
        (copy / path).write_bytes(images[shot])
    if draft.get("mirror"):
        require(publish_github.valid_repo(repo) and version)
        hashes = {name: file_sha256(copy / name) for name in [rom, game_cover.COVER_FILE, *paths, "LICENSE"]}
        metadata["mirror"] = _grant(repo, version, hashes)
    (copy / LISTING).write_bytes(_encoded(metadata))
    return [LISTING, *paths]


def preview(copy, files):
    """Return the exact stills in the reviewed manifest, including for animated inputs."""

    def encoded(path):
        return base64.b64encode((copy / path).read_bytes()).decode("ascii")

    return {"cover": encoded(game_cover.COVER_FILE), "screenshots": [encoded(path) for path in SHOTS if path in files]}


def changed(record, manifest, copy=None):
    previous = record.get("files") or {}
    current = {item["path"]: item["sha256"] for item in manifest}
    if copy and LISTING in current:
        metadata = json.loads((copy / LISTING).read_bytes())
        if "mirror" in metadata:
            # A proposed version bump alone is not a listing edit.
            metadata["mirror"]["version"] = record["version"]
            current[LISTING] = hashlib.sha256(_encoded(metadata)).hexdigest()
    return any(previous.get(path) != current.get(path) for path in (game_cover.COVER_FILE, LISTING, *SHOTS))


def check_owner(account, record):
    repo, number = record.get("repo"), record.get("repoId")
    require(publish_github.valid_repo(repo) and type(number) is int and 0 < number < 10**20)
    require(repo.split("/")[0].lower() == account.login.lower(), "Choose the account that owns this game.")


def verify_owner(account, record):
    check_owner(account, record)
    repo, number = record["repo"], record["repoId"]
    found = github_repository.read(account, repo, expected_id=number)
    require(
        found.get("state") == "found"
        and found["public"]
        and found["canPush"]
        and found["id"] == number
        and found["ownerType"] == "User"
        and found["owner"].lower() == account.login.lower(),
        "Check that this account still owns the public game repository.",
    )
    if found["fullName"].lower() != repo.lower():
        raise JobError("REPO_RENAMED", f"GitHub knows {repo} as {found['fullName']}.")


def published(account, record, *, editing=False):
    files = record.get("files")
    require(isinstance(files, dict) and LISTING in files, "Publish the game with Discover selected first.")
    commit, version = record.get("commit"), record.get("version")
    require(
        publish_github.valid_repo(record.get("repo"))
        and isinstance(commit, str)
        and re.fullmatch("[a-f0-9]{40}", commit)
    )
    require(isinstance(version, str) and version.isascii() and layout.VERSION_PATTERN.fullmatch(version))
    repo = record["repo"]
    listing = publish_github.request(account, f"repos/{repo}/contents/{LISTING}?ref={commit}")
    require(isinstance(listing, dict) and listing.get("type") == "file" and listing.get("encoding") == "base64")
    try:
        raw = base64.b64decode(listing["content"].replace("\n", ""), validate=True)
        require(len(raw) <= 16384 and hashlib.sha256(raw).hexdigest() == files[LISTING])
        data = json.loads(raw)
    except (ValueError, KeyError, TypeError, AttributeError, RecursionError):
        raise JobError("DISCOVER", "Check the published Discover listing.")
    require(isinstance(data, dict))

    def asset(path):
        digest = files.get(path)
        require(isinstance(digest, str) and re.fullmatch("[a-f0-9]{64}", digest))
        return {"path": path, "sha256": digest}

    roms = [name for name in layout.GAME_ROMS if name in files]
    shots = [name for name in SHOTS if name in files]
    require(len(roms) == 1 and shots and tuple(shots) == SHOTS[: len(shots)])
    if "mirror" in data:
        hashes = {name: asset(name)["sha256"] for name in [*roms, game_cover.COVER_FILE, *shots, "LICENSE"]}
        grant = data.pop("mirror")
        require(editing or grant == _grant(repo, version, hashes))
    require(data == _metadata(data, data.get("changelog")))
    return {
        "id": str(record["repoId"]),
        "repository": repo,
        "commit": commit,
        "version": version,
        **data,
        "rom": asset(roms[0]),
        "cover": asset(game_cover.COVER_FILE),
        "screenshots": [asset(path) for path in shots],
    }


def newest(record):
    """The newest release with a listing, with only the files a listing names, or None."""
    files = (record or {}).get("files") or {}
    if LISTING not in files:
        return (record or {}).get("listed")
    names = (*layout.GAME_ROMS, game_cover.COVER_FILE, "LICENSE", LISTING, *SHOTS)
    return {
        "commit": record["commit"],
        "version": record["version"],
        "files": {name: files[name] for name in names if name in files},
    }


def gallery(account, record):
    """Read the newest published selection in order. Never mix captures with a partial gallery."""
    entry = published(account, {**record, **(newest(record) or {})}, editing=True)

    def read(shot):
        path = f"repos/{entry['repository']}/contents/{shot['path']}?ref={entry['commit']}"
        item = publish_github.request(account, path)
        require(isinstance(item, dict) and item.get("type") == "file" and item.get("encoding") == "base64")
        encoded = item["content"].replace("\n", "")
        raw = base64.b64decode(encoded, validate=True)
        require(len(raw) <= game_cover.MAX_COVER_BYTES and hashlib.sha256(raw).hexdigest() == shot["sha256"])
        return picker_image(encoded)

    # At most three independent files. Each read keeps its profile.
    with ThreadPoolExecutor(max_workers=len(SHOTS)) as pool:
        pending = [pool.submit(contextvars.copy_context().run, read, shot) for shot in entry["screenshots"]]
        screenshots = [item.result() for item in pending]
    return {
        "ok": True,
        "commit": record["commit"],
        "listing": {key: entry[key] for key in ("title", "description", "genre")},
        "screenshots": screenshots,
    }
