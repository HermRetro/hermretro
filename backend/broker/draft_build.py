"""Build Guided numeric alternatives in one private worker. Never select a draft in the game's lane."""

from __future__ import annotations

import base64
import hashlib
import tempfile
import threading
from pathlib import Path

from .. import game, install, library
from ..build import pipeline, plan_stages, tuning
from ..system import engines
from .dispatch import worker_options
from .engine import EngineError
from .lane import DEFAULT_CALL_TIMEOUT, Denied, canonical_hash, confirmed_selection, take_build_meta

_CAPACITY = threading.BoundedSemaphore(2)


def _bound(broker, request):
    profile, stored = request.get("profile"), request.get("stored")
    if not isinstance(stored, str) or not stored or not isinstance(profile, str):
        raise ValueError("Choose a Guided conversation.")
    bound = library.bindings.plan_in(profile, ids=[stored])(broker.games.load())
    plan = plan_stages.own(bound, profile)
    if (
        not plan
        or not plan["guided"]
        or plan["held"]
        or plan["closed"]
        or plan["finish"]
        or type(request.get("review")) is not int
        or plan["review"] != request.get("review")
        or not (plan.get("live") or "brief" in plan["approved"])
        or not bound.get("projectRoot")
        or (bound.get("session") or {}).get("storedId") != stored
    ):
        raise ValueError("The Guided conversation changed.")
    root = Path(bound["projectRoot"])
    engine = engines.recorded(bound)
    if not engine or not library.compatible_engine(root, engine) or not install.install_build.allowed(root):
        raise ValueError("The current game cannot be built.")
    build = bound.get("lastBuild")
    rom = pipeline.rom_state(root, build)
    if rom["problem"] or rom["sha256"] != request.get("rom") or not build or not build.get("sources"):
        raise ValueError("Build the current game before previewing settings.")
    return root, engine, build["sources"]


def _copy(root, work, sources):
    files = game.freshness.source_files(root)
    if not files:
        raise ValueError("The game's sources are unavailable.")
    total = 0
    for path in files:
        relative = path.relative_to(root)
        data = library.read_source(path, 20 << 20)
        total += len(data)
        if total > 128 << 20:
            raise ValueError("Use an existing play route for this large game.")
        destination = work / relative
        destination.parent.mkdir(exist_ok=True, parents=True)
        with destination.open("xb") as handle:
            handle.write(data)
    if game.freshness.source_digest(work) != sources:
        raise ValueError("The game's sources changed during the copy.")


def _run(broker, worker, work, engine, path, candidates):
    live, _pages = worker.list_tools()
    if canonical_hash(live) != broker.pinned_hash:
        raise Denied("ENGINE_PIN_MISMATCH", "Live engine contracts differ from the pinned baseline.")
    descriptor = str(game.game_project_file(work))
    access = library.Access(engine, work)
    args, meta = worker_options(access, broker.tools, "project_select", {"projectPath": descriptor})
    selected = worker.call_tool("project_select", args, timeout=120, meta=meta)
    if not confirmed_selection(selected, str(work), descriptor):
        raise ValueError("Could not open the draft project.")
    output = work / game.project.canonical_rom(work)
    roms = []
    previous = library.read_source(work / path)
    for candidate in candidates:
        library.write_source(work / path, candidate, hashlib.sha256(previous).digest())
        previous = candidate
        args, meta = worker_options(access, broker.tools, "rom_build", {"outputPath": str(output)})
        result = worker.call_tool("rom_build", args, timeout=DEFAULT_CALL_TIMEOUT, meta=meta)
        structured = result.get("structuredContent") or {}
        if result.get("isError") or structured.get("success") is False or structured.get("outputPath") != str(output):
            raise ValueError("A setting failed to compile. Check its range and the source.")
        _, compiled = take_build_meta(result)
        if compiled and compiled != game.freshness.source_digest(work):
            raise ValueError("The build used different sources.")
        rom = library.read_source(output, game.cartridge.MAX_ROM_BYTES)
        expected = (structured.get("rom") or {}).get("sha256")
        if expected != hashlib.sha256(rom).hexdigest() or not game.cartridge.check_bytes(rom)["ok"]:
            raise ValueError("The draft build made no usable game.")
        roms.append(base64.b64encode(rom).decode("ascii"))
    return roms


def variants(broker, request):
    try:
        path = tuning.source(request.get("file"))
        rows = request.get("settings")
        if not isinstance(rows, list) or not 1 <= len(rows) <= 3:
            raise ValueError("Give one to three variants.")
        with _CAPACITY, tempfile.TemporaryDirectory(prefix="hermretro-guided-") as folder:
            work = Path(folder).resolve()
            root, engine, sources = _bound(broker, request)
            if not library.workspace.allowed(root, engine, str(root / path), write=True):
                raise ValueError("Choose a setting from an editable source file.")
            _copy(root, work, sources)
            data = library.read_source(work / path)
            if hashlib.sha256(data).hexdigest() != request.get("original"):
                raise ValueError("The game's settings changed.")
            candidates = [tuning.adjust(data, row) for row in rows]
            worker = broker.lanes.new_engine("chromatic-guided", workspace=str(work))
            try:
                roms = _run(broker, worker, work, engine, path, candidates)
            finally:
                worker.close()
            if _bound(broker, request) != (root, engine, sources):
                raise ValueError("The game changed during the preview.")
            return {"ok": True, "roms": roms}
    except (OSError, ValueError, EngineError) as error:
        raise Denied("PREVIEW_UNAVAILABLE", str(error)) from error
