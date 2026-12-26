"""Real compiler, preview and recorded emulator scenarios for compare_modretro.py."""

import hashlib
from pathlib import Path

from modretro_authoring import fields


def play(call, **inputs):
    build = call("rom_build", **inputs)
    path = build["outputPath"]
    rom = call("rom_inspect", romPath=path)
    if not rom["valid"] or rom["sha256"] != build["rom"]["sha256"]:
        raise ValueError("The inspected cartridge differs from the successful build")
    # A build stamp can change bytes. Compare headers and genuine framebuffer
    # pixels after each hold instead of comparing ROM or encoded PNG bytes.
    trace = {"header": fields(rom, "colorMode", "sizeBytes", "mapper", "declaredRamSizeBytes")}
    run = call("emulator_run", romPath=path)
    if run["romSha256"] != rom["sha256"]:
        raise ValueError("The emulator started a different cartridge")
    trace["boot"] = fields(run, "frame", "cgb", "debugMode")
    for button in ("right", "left", "a", "neutral"):
        buttons = [] if button == "neutral" else [button]
        step = call("emulator_step", buttons=buttons, frames=24)
        if step["romSha256"] != rom["sha256"] or len(step["samples"]) != 4:
            raise ValueError(f"Missing samples from the intended ROM on {button}")
        if any(sample["sampledButtons"] != buttons for sample in step["samples"]):
            raise ValueError(f"Unexpected controller input on {button}")
        trace[button] = samples(step)
    call("emulator_close")
    return trace


def samples(step):
    return [fields(sample, "frame", "rgbaSha256") for sample in step["samples"]]


def blank_movement(call):
    """Compare player movement on native templates even though their artwork differs."""
    build = call("rom_build")
    call("emulator_run", romPath=build["outputPath"])
    route = []
    for button, duration in (("right", 22), ("right", 120), ("right", 8), ("left", 16)):
        step = call("emulator_step", buttons=[button], frames=duration, includeImages=False)
        objects = call("emulator_inspect", view="oam", visibleOnly=True)
        route.append({"frame": step["frame"], "player": [fields(obj, "x", "y") for obj in objects["objects"]]})
    call("emulator_close")
    if (
        not all(pt["player"] for pt in route)
        or route[0]["player"] == route[1]["player"]
        or route[1]["player"] != route[2]["player"]
        or route[2]["player"] == route[3]["player"]
    ):
        raise ValueError("Starting player did not approach a boundary, stop, and turn back")
    return route


def recording(call, game):
    """Verify source symbols and two identical continuations from one neutral checkpoint."""
    path = str(game / "build/game.gbc")
    rom = call("rom_inspect", romPath=path)
    call(
        "emulator_run",
        romPath=path,
        debugMode="source",
        recording={"sampleEveryFrames": 2, "maxBytes": 8 * 1024 * 1024},
    )
    debug = call("emulator_debug", variableIds=[], includeScene=True, referenceLimit=0)
    memory = call("emulator_inspect", view="memory", region="wram", offset=0, length=12)
    status = call("emulator_status")
    observed = call("emulator_observe")
    if (
        status["romSha256"] != rom["sha256"]
        or debug["identity"]["romSha256"] != rom["sha256"]
        or observed["advancedFrames"]
    ):
        raise ValueError("Source debugging lost the original cartridge or observation advanced the game")
    call("emulator_step", buttons=[], frames=4)
    checkpoint = call("emulator_checkpoint", action="save", label="Before moving")
    first = call("emulator_step", buttons=["right"], frames=8)
    restored = call("emulator_checkpoint", action="restore", checkpointId=checkpoint["checkpointId"])
    retried = call("emulator_step", buttons=["right"], frames=8)
    if restored["frame"] != checkpoint["frame"] or samples(first) != samples(retried):
        raise ValueError("Replaying identical inputs after a restore produced different frames")
    stopped = call("emulator_recording", action="stop", outcome="passed")
    call("emulator_close")
    span = first["recordingSpan"]
    selection = fields(span, "sessionId", "branchId", "fromActionIndex", "toActionIndex")
    review = call("emulator_review", recordingPath=stopped["recordingPath"], **selection)
    clip = call(
        "emulator_clip",
        recordingPath=stopped["recordingPath"],
        outputPath="artifacts/clips/test.gif",
        branchId=span["branchId"],
        startFrame=checkpoint["frame"],
        endFrame=first["frame"],
    )
    gif = Path(clip["path"]).read_bytes()
    if not gif.startswith(b"GIF") or hashlib.sha256(gif).hexdigest() != clip["sha256"]:
        raise ValueError("The retained clip differs from the saved GIF")
    return {
        "debugger": {
            "mode": debug["mode"],
            "scene": fields(debug["scene"], "name", "symbol", "sceneId"),
            "memory": memory["hex"],
        },
        "observed": {"session": fields(status, "frame", "paused", "debugMode"), "pixels": samples(observed)},
        "checkpoint": {
            "frame": checkpoint["frame"],
            "continuation": samples(retried),
            "branches": len(stopped["branches"]),
        },
        "review": {
            "interval": fields(review["interval"], "fromFrame", "toFrame", "elapsedFrames"),
            "inputs": [entry["action"] for entry in review["inputs"]],
            "samples": len(review["frames"]),
        },
        "exported clip": fields(
            clip, "width", "height", "frameCount", "startFrame", "endFrame", "durationMs", "sha256"
        ),
    }


def web(call):
    """The server is live. No browser, recorded user state or device may be connected."""
    output = "build/browser-preview"
    empty = call("web_build", outputPath=output, cacheOnly=True, expect_error=True)
    built = call("web_build", outputPath=output)
    opened = call("web_preview", outputPath=output, cacheOnly=True)
    status = call("web_preview", action="status")
    states = call("web_preview", action="list_states")
    no_view = call("web_preview", action="capture_state", expect_error=True)
    closed = call("web_preview_close")
    recovered = call("web_preview", action="recover", outputPath=output)
    updated = call("web_preview", action="status")
    call("web_preview_close")
    if (
        not opened["cached"]
        or not recovered["cached"]
        or status["identity"] != updated["identity"]
        or status["identity"]["romSha256"] != hashlib.sha256(Path(built["romPath"]).read_bytes()).hexdigest()
        or status["preview"]["listenerId"] == updated["preview"]["listenerId"]
        or status["players"]
        or states["states"]
    ):
        raise ValueError("Preview recovery did not reconnect the same verified build in a fresh listener")
    return {
        "empty cache": fields(empty, "success", "cached", "error"),
        "web build": fields(built, "builder", "cached", "success"),
        "preview": fields(status["preview"], "kind", "listening", "closureState"),
        "missing view": no_view["code"],
        "preview close": fields(closed, "closed", "hadActiveListener", "exportRetained"),
        "preview recovery": fields(recovered, "success", "cached"),
    }
