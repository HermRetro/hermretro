"""A broker response as a Hermes tool result, without losing what the engine said. When the model route accepts images
inside tool results, the image bytes are attached so the model sees the real pixels; otherwise the saved paths let it
look with a vision tool."""

from __future__ import annotations

import base64
import hashlib
import json
import os
import threading
import time
from pathlib import Path
from uuid import uuid4

from . import authoring, chat_state, image_access
from ..system import engines
from ..system.locks import file_lock
from ..toolchain import recorder


# Where the chat stands after a context compaction (``chat_state``), carried by the next result.
CONTEXT_KEY = "hermretroContext"
ADAPTER_ERROR_NEXT_STEP = (
    "This is a fault in hermretro, not in the game. Tell the user what failed; do not retry the same call blindly, "
    "and do not work around it outside the chromatic tools."
)


# Bounded disk retention for content-addressed saved tool frames (per profile).
FRAMES_MAX_BYTES = 512 * 1024 * 1024
FRAMES_MAX_FILES = 5000
_FRAMES_PRUNE_MIN_INTERVAL = 300.0


def prune_frames(
    directory: Path,
    *,
    max_bytes: int = FRAMES_MAX_BYTES,
    max_files: int = FRAMES_MAX_FILES,
    protected: frozenset[str] = frozenset(),
) -> int:
    """Evict the oldest saved frame files when ``directory`` exceeds its byte or file budget."""
    entries: list[tuple[int, int, str]] = []
    total_bytes = 0
    try:
        with os.scandir(directory) as buckets:
            for bucket in buckets:
                if not bucket.is_dir(follow_symlinks=False):
                    continue
                try:
                    with os.scandir(bucket.path) as files:
                        for entry in files:
                            if entry.name.startswith("."):
                                continue
                            try:
                                info = entry.stat(follow_symlinks=False)
                            except OSError:
                                continue
                            total_bytes += info.st_size
                            entries.append((info.st_mtime_ns, info.st_size, entry.path))
                except OSError:
                    continue
    except OSError:
        return 0
    if total_bytes <= max_bytes and len(entries) <= max_files:
        return 0
    entries.sort(key=lambda item: item[0])
    removed = 0
    remaining = len(entries)
    for _mtime, size, file_path in entries:
        if total_bytes <= max_bytes and remaining <= max_files:
            break
        if file_path in protected:
            continue
        try:
            os.unlink(file_path)
            total_bytes -= size
            remaining -= 1
            removed += 1
        except OSError:
            continue
    return removed


def save_images(result: dict, directory: Path) -> list[dict]:
    """Serialize publication, recency and eviction across isolated turns of the same profile."""
    images = [b for b in result.get("content") or [] if b.get("type") == "image" and b.get("data")]
    if not images:
        return []
    with file_lock(directory / ".prune") as marker:
        records = _publish_images(images, directory)
        info = os.fstat(marker)
        if not info.st_size or not 0 <= time.time() - info.st_mtime < _FRAMES_PRUNE_MIN_INTERVAL:
            prune_frames(
                directory,
                max_bytes=FRAMES_MAX_BYTES,
                max_files=FRAMES_MAX_FILES,
                protected=frozenset(record["path"] for record in records),
            )
            os.write(marker, b"1")
        image_access.frames(records)
        return records


def _publish_images(images: list[dict], directory: Path) -> list[dict]:
    records = []
    for block in images:
        data = base64.b64decode(block["data"])
        digest = hashlib.sha256(data).hexdigest()
        mime = block.get("mimeType") or "image/png"
        suffix = {"image/png": ".png", "image/gif": ".gif", "image/jpeg": ".jpg", "image/webp": ".webp"}.get(
            mime, ".bin"
        )
        path = directory / digest[:2] / f"{digest}{suffix}"
        if not path.exists():
            path.parent.mkdir(parents=True, exist_ok=True)
            # Its own temporary name: two chats can save the same picture at the same moment.
            temporary = path.with_name(f".{path.name}.{os.getpid()}.{threading.get_ident()}.tmp")
            temporary.write_bytes(data)
            temporary.replace(path)
        else:
            path.touch(exist_ok=True)
        records.append(
            {"path": str(path), "sha256": digest, "mimeType": mime, "bytes": len(data), "_data": block["data"]}
        )
    return records


def unknown_outcome(response: dict, tool: str) -> str:
    step = "The operation may have run. Inspect current state before deciding what to do; do not simply repeat it."
    if tool == "chromatic_device":
        step = "Do not repeat discovery. If list_devices used a requestId, check operation_status with the original requestId."
    elif tool in {"chromatic_flash", "chromatic_setup", "chromatic_play"}:
        step = "Do not retry. Check chromatic_device operation_status with the original requestId."
    return json.dumps(
        {
            "error": response.get("error") or "The engine did not answer.",
            "code": "OUTCOME_UNKNOWN",
            "dispatched": True if response.get("dispatched") is True else None,
            "nextStep": step,
        }
    )


def restore_images(tool: str, value: str):
    """The SDK serializes tool dictionaries. Give Hermes the image blocks created by encode."""
    try:
        envelope = json.loads(value)
    except (ValueError, RecursionError):
        return value
    if not isinstance(envelope, dict) or envelope.get("_multimodal") is not True:
        return value
    blocks = envelope.get("content")
    summary = envelope.get("text_summary")
    if (
        not isinstance(blocks, list)
        or len(blocks) < 2
        or envelope.get("meta") != {"tool": tool, "images": len(blocks) - 1}
        or not isinstance(summary, str)
        or blocks[0] != {"type": "text", "text": summary}
    ):
        return value
    for block in blocks[1:]:
        image = block.get("image_url") if isinstance(block, dict) else None
        url = image.get("url") if isinstance(image, dict) else None
        if not isinstance(url, str) or block.get("type") != "image_url" or not url.startswith("data:image/png;base64,"):
            return value
    return envelope


def encode(
    response: dict,
    tool: str,
    image_dir: Path | None,
    attach_images: bool,
    context: str | None = None,
    extra: dict | None = None,
):
    """Return a JSON string, or the Hermes multimodal envelope when images are attached. ``context`` (where the chat
    stands, after a compaction) follows any build reference as ``hermretroContext``; ``extra`` holds
    hermretro's own fields about the result (a build's ``testPlan``), after the build reference."""
    if response.get("denied"):
        denied = response["denied"]
        return json.dumps(
            {
                "error": denied["message"],
                "code": denied["code"],
                "dispatched": False,
                "nextStep": "Nothing ran. Do what the error says; do not repeat the same call unchanged.",
            }
        )
    if not response.get("ok"):
        if response.get("dispatched") is not False:
            return unknown_outcome(response, tool)
        return json.dumps(
            {
                "error": response.get("error") or "hermretro is unavailable.",
                "code": "UNAVAILABLE",
                "dispatched": False,
                "nextStep": "Nothing ran. Try once more; if it fails again, tell the user what it said. Do not build, "
                "play or edit the game outside the chromatic tools.",
            }
        )

    result = response["result"]
    texts = [block.get("text", "") for block in result.get("content") or [] if block.get("type") == "text"]
    other = [block.get("type") for block in result.get("content") or [] if block.get("type") not in ("text", "image")]
    payload: dict = {CONTEXT_KEY: context} if context else {}
    text = "\n".join(t for t in texts if t)
    structured = result.get("structuredContent")
    if tool == "chromatic_session_status" and isinstance(structured, dict) and not recorder.available():
        # The broker still needs the original flag for idle retirement.
        structured = {key: value for key, value in structured.items() if key != "deviceCaptureActive"}
    if isinstance(structured, dict):
        if tool == "chromatic_emulator_step" and structured.get("guidedPlaytest"):
            structured = dict(structured)
            payload["guidedPlaytest"] = structured.pop("guidedPlaytest")
            payload["nextStep"] = "Playtest opened. End your turn and wait."
        chosen = authoring.of(response.get("engine"))
        structured, text = chosen.reply(tool, structured, text, result.get("isError"))
    if result.get("isError"):
        payload["isError"] = True
        payload["error"] = (structured or {}).get("error") if isinstance(structured, dict) else None
        payload["error"] = payload["error"] or text or "The engine reported an error."
        if isinstance(structured, dict) and structured.get("code"):
            payload["code"] = structured["code"]
    if tool == "chromatic_rom_build":
        # Failed attempts also need a role so a probe retry cannot hide the game's outcome.
        role = {"gameBuild": response["gameBuild"]} if "gameBuild" in response else {}
        if isinstance(structured, dict) and structured.get("success") is True and not result.get("isError"):
            # Keep both fields together in the prefix of a stored result or spill preview.
            payload = {"buildRef": uuid4().hex, **role, **payload}
        else:
            payload.update(role)
    payload.update(extra or {})
    if text and not (result.get("isError") and structured):
        payload["result"] = text
    if structured is not None:
        payload["structuredContent"] = structured
    if result.get("_meta"):
        payload["_meta"] = result["_meta"]
    if other:
        payload["unrenderedContentTypes"] = other
    if response.get("notice"):
        payload["notice"] = response["notice"]
    player = response.get("player")
    if isinstance(player, dict) and player.get("ready"):
        payload["player"] = {
            "ready": True,
            "showsThisBuild": "after chromatic_present_game, or when the user "
            "loads it in an emulator that is already open",
        }
        if player.get("mode") == "direct":
            payload["player"]["mode"] = "direct"
    elif isinstance(player, dict):
        payload["player"] = {"ready": False, "error": player.get("error")}
        if player.get("stale"):
            payload["player"]["showsThisBuild"] = False
            payload["nextStep"] = (
                "The build succeeded, but the engine's preview could NOT be updated and still belongs to an older "
                "build, so \"Install on Chromatic\" from it would be refused. Do not claim the new build is in a "
                "player. To recover, call chromatic_web_preview_close followed by chromatic_web_preview, then carry on. "
                "If closing fails again, say so and stop; a new chat starts a fresh player."
            )

    # A diagnostic frame is optional and never changes the requested samples or inline image count.
    if image_dir is not None and response.get("spriteDelivery") and (picture := response.get("spriteFrame")):
        try:
            block = {"type": "image", "mimeType": "image/png", "data": picture["data"]}
            saved = save_images({"content": [block]}, image_dir)
            payload["spriteFrame"] = {"frame": picture["frame"], "file": "MEDIA:" + saved[0]["path"]}
        except (ValueError, OSError, TypeError, KeyError, IndexError):
            pass
    images = save_images(result, image_dir) if image_dir is not None else []
    if images:
        # Each file is named by its SHA-256 and its extension is its type: the result repeats neither.
        payload["images"] = [{"file": "MEDIA:" + image["path"]} for image in images]
        payload["imageDelivery"] = (
            "Attached when first delivered; where a transcript shows a placeholder, open the file."
            if attach_images
            else "saved to the listed files; open them with a vision tool to see them"
        )
        if (
            not attach_images
            and engines.of(response.get("engine")).game_plugins
            and tool in ("chromatic_emulator_run", "chromatic_emulator_step", "chromatic_emulator_observe")
        ):
            payload["imageDelivery"] = (
                "Saved outside the game. Use chromatic_emulator_inspect view:screen for the current frame in text."
            )
    text_result = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    if "spriteFrame" in payload and response.get("spriteDelivery"):
        chat_state.picture_delivered(*response["spriteDelivery"])
    if not images or not attach_images:
        return text_result
    content: list[dict] = [{"type": "text", "text": text_result}]
    content.extend(
        {"type": "image_url", "image_url": {"url": f"data:{image['mimeType']};base64,{image['_data']}"}}
        for image in images
    )
    return {
        "_multimodal": True,
        "content": content,
        "text_summary": text_result,
        "meta": {"tool": tool, "images": len(images)},
    }
