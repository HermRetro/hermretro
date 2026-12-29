"""Build order for the portable authoring API. Runtime order is the plugin plan."""

import sys
from copy import deepcopy
from dataclasses import dataclass

from ..compat.gbvm import compile_scripts
from ..graphics.scene_banks import compile_banks
from ..resources.catalog import export_catalog

from .emit import Output, generate
from .publish import publish
from .reference import reference
from .report import outline, resources


def compose(game, plan):
    out = Output()
    used = plan.packages
    if "motion" in used and not game.actors.player:
        if "pointer" in used:
            raise ValueError("Pointer rooms need g.pointer() or a player")
        if "race" in used:
            raise ValueError("Add g.race.driver() or your own player")
        raise ValueError("Movement needs a player. Call g.player or set controller on a prefab.")
    if "actors" in used and not game.actors.spawns:
        raise ValueError("Add an actor with g.actor or g.player before using actor plugins.")
    if "world" in used:
        world = used["world"].values
        slots = 1 << (2 * world["changes"] - 1).bit_length() if world["changes"] >= 32 else 0
        out.header += f"\n#define HR_INDEX_SIZE {slots}\n"
        plan.charge("world", "wram", world["changes"] * 4 + world["stack"] * 5 + slots)
        if "motion" in used:
            plan.charge("world", "wram", world["stack"] + 1)
        if not game.world.rooms:
            game.room("start")
    # Inventory and progression can declare fields referenced by contacts.
    if "scoring" in used:
        for key in ("score", "combo", "combo_left"):
            if key not in game.fields:
                game.state(**{key: 0})
    game.timers.compile(out, plan)
    game.inventory.compile(out, plan)
    game.market.compile(out, plan)
    game.cards.compile(out, plan)
    game.battle.compile(out, plan)
    game.progress.compile(out, plan)

    # Resolve markers before compiling map symbols, and pack the world
    # before emitting code that references terrain and actor IDs.
    game.actors.prepare()
    game.world.compile(out, plan)
    if game.world.rooms:
        plan.charge("world", "rom", game.world.size + 8 * len(game.world.rooms) + 4 * len(game.world.records))
    game.machinery.compile(out, plan)
    game.materials.compile(out, plan)
    game.actors.compile(out, plan)
    game.motion.compile(out, plan)
    game.hotspots.compile(out, plan)
    game.zones.compile(out, plan)
    game.puzzle.compile(out, plan)
    game.tactics.compile(out, plan)
    game.combat.compile(out, plan)
    game.shots.compile(out, plan)
    game.town.compile(out, plan)
    game.travel.compile(out, plan)
    game.race.compile(out, plan)

    # Layout reserves window rows. Lighting uses the final palettes.
    game.audio.compile(out, plan)
    game.ui.compile(out, plan)
    game.illustrations.compile(out, plan)
    game.printer.compile(out, plan)
    game.link.compile(out, plan)
    game.sgb.compile(out, plan)
    game.cycles.compile(out, plan)
    game.sky.compile(out, plan)
    game.raster.compile(out, plan)
    game.effects.compile(out, plan)
    # Once terrain, animation and fonts own their shared VRAM slots, a room
    # can fill the remaining space without displacing a common asset.
    compile_banks(game, plan, out)
    game.lighting.compile(out, plan)
    game.sequences.compile(out, plan)
    game.tasks.compile(out, plan)
    compile_scripts(game, out, plan)
    game.replay.compile(out, plan)
    # Persistence and history need the final field and actor layouts.
    game.save.compile(out, plan)
    game.moves.compile(out, plan)
    game.events.compile(out, plan)
    # Native camera calls can live in tasks, dialogue choices and event handlers.
    game.camera.compile(out, plan)
    plan.charge("game fields", "wram", len(game.fields) * 2)
    game.flow.reserve(out, plan)
    game.history.compile(out, plan)
    return out


@dataclass
class Prepared:
    game: object
    plan: object
    files: dict
    checks: dict
    info: dict
    profile: dict


def prepare(recipe, *, capture=False):
    # Composition creates extra fields, messages and hooks. Keep them private
    # to this attempt so edits and retries always start with the author's game.
    game = deepcopy(recipe)
    if capture or game.views:
        game.world.snapshot = {}
    plan = game.validate()
    scene = compose(game, plan)
    art = game.art.compile(plan)
    files = generate(game, plan, scene, art)
    checks = game.compile_checks(plan)
    info = outline(game, plan, checks)
    profile = resources(game, plan)
    return Prepared(game, plan, files, checks, info, profile)


def convert(recipe, upgrade=(), *, dry=False, own=()):
    result = prepare(recipe)
    game, plan, files = result.game, result.plan, result.files
    checks, info, profile = result.checks, result.info, result.profile
    if dry:
        return {"game": info, "profile": profile, "outputs": sorted(files)}
    if sys.argv[1:2] == ["accept"]:
        upgrade = sys.argv[2:]
    index = {**reference(game), "resources": export_catalog(result)}
    publish(files, game.art, plan, info, checks, profile, upgrade, index, own)
    print("Ready:", len(plan.packages), "plugins,", len(checks), "ROM checks.", plan.used)
    for warning in profile["warnings"][:6]:
        print(warning)
    return profile
