"""Compact descriptive data for project inspection. Measurements come separately from a real build."""

from ..timeline.controls import conflicts, pause_button, restart_button
from .budgets import pressure
from .placement_costs import placement_costs


def outline(game, plan, checks):
    pause = pause_button(game, plan)
    info = dict(
        rooms=[r.name for r in game.world.rooms],
        fields=list(game.fields),
        groups={"actors": game.actors.capacity} if game.actors.spawns else {},
        checks=list(checks),
        rules=sum(map(len, game.code.values())),
        native=bool(game.functions) or any(game.code.values()),
        detached=False,
        loop="immediate",
        restart="button" if restart_button(game, plan) and pause != "start" else "manual",
        poses=list(game.art.poses),
        plugins=list(plan.packages),
        title=game.title,
        actors=list(game.actors.types),
    )
    if game.tasks.items:
        info["tasks"] = list(game.tasks.items)
    if game.vm_scripts:
        info["gbvm"] = {key: dict(lines=item.lines, fields=item.fields) for key, item in game.vm_scripts.items()}
    if pause:
        info["pause"] = pause
    if game.helper_files:
        info["helpers"] = list(game.helper_files)
    if game.state_sets:
        info["states"] = {key: group.values for key, group in game.state_sets.items()}
    if game.bindings:
        info["controls"] = game.bindings
    return info


def resources(game, plan):
    rooms, warnings = placement_costs(game)
    return dict(
        target=game.target,
        **({"sgb": True} if game.sgb.enabled else {}),
        saveBytes=plan.used.get("sram", 0),
        save=game.save.layout,
        rewind=game.history.report,
        estimates=plan.used,
        pressure=pressure(plan),
        systems=plan.costs,
        rooms=rooms,
        mapBytes=game.world.size,
        claims=plan.claims,
        levels=game.world.findings,
        artwork=game.art.reports,
        audio=game.audio.report,
        data=plan.data,
        warnings=list(dict.fromkeys(conflicts(game, plan)))
        + game.art.warnings
        + game.audio.warn
        + warnings
        + [f"{item['room']} {item['code']}: {item['message']}" for item in game.world.findings],
    )
