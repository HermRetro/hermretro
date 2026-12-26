"""Prepare source pictures for reduction or grid recovery. The engine reads a PNG inside
the game; a generated picture is a file elsewhere on this machine, often a JPEG or a WebP. Such a picture goes to the
engine as its PNG bytes (``sourcePng``), and the engine keeps it in the game beside the output.

Nothing is written here: the engine writes, once the broker has let the call through.
"""

from __future__ import annotations

import base64
import io
from pathlib import Path

from ..system import paths
from ..system.errors import CodedError
from . import host, image_access
from .tool_args import tool_error

TOOLS = ("graphics_reduce", "graphics_grid")
GRID = paths.PLUGIN_ROOT / "skills/pixel-art/assets/keyed-grid-32x32.png"
# The engine's own limits for a PNG (engine/src/graphics/graphics.js).
MAX_BYTES = 24 * 1024 * 1024
MAX_SIDE = 4096
MAX_PIXELS = 4096 * 1024


class Refused(CodedError):
    pass


def _format(head: bytes) -> str | None:
    if head.startswith(b"\x89PNG\r\n\x1a\n"):
        return "PNG"
    if head.startswith(b"\xff\xd8\xff"):
        return "JPEG"
    if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
        return "WEBP"
    return None


def _as_png(picture: Path | io.BytesIO, kind: str, source: str) -> bytes:
    """A JPEG or WebP as a PNG's bytes, turned the way its EXIF orientation shows it."""
    try:
        from PIL import Image, ImageOps
    except ImportError:
        raise Refused(
            "PICTURE_FORMAT",
            f"{source} is a {kind} picture, and this Hermes has no Pillow to read one. Convert it to a PNG with the "
            "terminal, then pass the PNG.",
        ) from None
    try:
        with Image.open(picture, formats=[kind]) as image:
            if max(image.size) > MAX_SIDE or image.width * image.height > MAX_PIXELS:
                raise Refused(
                    "PICTURE_TOO_LARGE",
                    f"{source} is {image.width} x {image.height} pixels: at most {MAX_SIDE} a side and {MAX_PIXELS} "
                    "in all. Pass a smaller one.",
                )
            png = io.BytesIO()
            mode = "RGBA" if "A" in image.getbands() or "transparency" in image.info else "RGB"
            ImageOps.exif_transpose(image).convert(mode).save(png, "PNG")
            return png.getvalue()
    except (OSError, ValueError, Image.DecompressionBombError) as error:
        raise Refused("PICTURE_FORMAT", f"{source} could not be read as a {kind} picture ({error}).") from None


def engine_source(root: str | None, arguments: dict) -> dict:
    """The call's arguments, with a picture the engine cannot read given as ``sourcePng``. A PNG in the game named
    as one, and what the engine refuses itself (no project, a missing argument), stay as they are."""
    source = arguments.get("sourcePath")
    if not root or not isinstance(source, str):
        return arguments
    if source.startswith(("http://", "https://")):
        raise Refused(
            "PICTURE_IS_A_LINK",
            "sourcePath is a link. Download it as hermretro:pixel-art's painted-art page says, then pass that file.",
        )
    game = Path(root).resolve()
    try:
        picture = (game / Path(source).expanduser()).resolve(strict=True)
        size = picture.stat().st_size
        with picture.open("rb") as handle:
            kind = _format(handle.read(12))
    except OSError:
        raise Refused("PICTURE_NOT_FOUND", f"{source} is not a file on this machine.") from None
    if kind == "PNG" and picture.suffix.lower() == ".png" and picture.is_relative_to(game):
        return arguments
    if kind is None:
        raise Refused("PICTURE_FORMAT", f"{source} is not a PNG, JPEG or WebP picture.")
    if size > MAX_BYTES:
        raise Refused("PICTURE_TOO_LARGE", f"{source} is larger than {MAX_BYTES // (1024 * 1024)} MB.")
    png = picture.read_bytes() if kind == "PNG" else _as_png(picture, kind, source)
    rest = {key: value for key, value in arguments.items() if key != "sourcePath"}
    return {**rest, "sourcePng": base64.b64encode(png).decode("ascii")}


def grid_source(root: str | None, args: dict, session: str) -> dict:
    """Pass project PNGs to the worker. Never let a path outside the project reach it."""
    if not root or "sourcePng" in args:
        raise Refused("INVALID_ARGUMENTS", "Select a game and supply a sourcePath or use the blank template.")
    if args.get("action") == "template":
        if "sourcePath" in args:
            raise Refused("INVALID_ARGUMENTS", "Omit sourcePath for the blank grid.")
        png = GRID.read_bytes()
    else:
        source = args.get("sourcePath")
        if not isinstance(source, str) or not source:
            raise Refused("INVALID_ARGUMENTS", "Give a project PNG or this chat's generated image.")
        path = Path(root) / source
        if path.is_relative_to(root) and ".." not in path.parts:
            return args
        png = image_access.read_generated(session, path, MAX_BYTES)
        if png is None:
            raise Refused("PICTURE_NOT_FOUND", "Use this chat's unchanged generated picture, at most 24 MB.")
        kind = _format(png[:12])
        if not kind:
            raise Refused("PICTURE_FORMAT", "Pass a PNG, JPEG or WebP picture.")
        if kind != "PNG":
            png = _as_png(io.BytesIO(png), kind, source)
    rest = {key: value for key, value in args.items() if key != "sourcePath"}
    return {**rest, "sourcePng": base64.b64encode(png).decode("ascii")}


def bringing_in(handler, tool="graphics_reduce"):
    """Pass only engine-readable sources to the handler."""

    def prepare(args: dict, **kwargs) -> object:
        ids = (str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        try:
            args = args if isinstance(args, dict) else {}
            root = host.chat_project(*ids)
            args = grid_source(root, args, ids[1]) if tool == "graphics_grid" else engine_source(root, args)
        except Refused as refused:
            return tool_error(str(refused), refused.code)
        except OSError as error:
            return tool_error(f"The picture could not be read ({error}).", "PICTURE_NOT_FOUND")
        return handler(args, **kwargs)

    return prepare
