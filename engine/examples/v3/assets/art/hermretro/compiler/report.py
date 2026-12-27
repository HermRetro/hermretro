"""Compact descriptive data for project inspection. Measurements come separately from a real build."""

from .budgets import pressure
from .placement_costs import placement_costs


def outline(game, plan, checks):
    return dict(
        rooms=[r.name for r in game.world.rooms],
        fields=list(game.fields),
        groups={"actors": game.actors.capacity} if game.actors.spawns else {},
        checks=list(checks),
        rules=sum(map(len, game.code.values())),
        native=any(game.code.values()),
        detached=False,
        loop="immediate",
        restart="manual",
        poses=list(game.art.poses),
        plugins=list(plan.packages),
        title=game.title,
        actors=list(game.actors.types),
    )


def resources(game, plan):
    rooms, warnings = placement_costs(game)
    return dict(
        target=game.target,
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
        warnings=game.art.warnings
        + game.audio.warn
        + warnings
        + [f"{item['room']} {item['code']}: {item['message']}" for item in game.world.findings],
    )
