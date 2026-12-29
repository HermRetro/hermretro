"""Normalize old Studio actions after reading their original IDs and overrides."""

from dataclasses import replace

from .catalog import string

ALIASES = {
    "EVENT_ACTOR_SET_FRAME_TO_VALUE": "EVENT_ACTOR_SET_FRAME",
    "EVENT_ACTOR_SET_POSITION_TO_VALUE": "EVENT_ACTOR_SET_POSITION",
    "EVENT_WEAPON_ATTACK": "EVENT_LAUNCH_PROJECTILE",
}
LABELS = {"EVENT_DEFINE_LABEL": "label", "EVENT_GOTO_LABEL": "jump"}


def variable(args, key):
    value = args.get(key)
    if type(value) is not int:
        string(value, key)
    return {"type": "variable", "value": value}


def normalize(cmd, args):
    if cmd == "EVENT_ACTOR_SET_FRAME_TO_VALUE":
        args = dict(args, frame=variable(args, "variable"))
    elif cmd == "EVENT_ACTOR_SET_POSITION_TO_VALUE":
        args = dict(args, x=variable(args, "vectorX"), y=variable(args, "vectorY"), units="tiles")
        del args["vectorX"], args["vectorY"]
    elif cmd == "EVENT_WEAPON_ATTACK":
        # Studio replaced this with a stationary, short-lived projectile
        # placed in front of the actor, using its current facing.
        offset = args.get("offset")
        args = dict(
            args,
            initialOffset=10 if offset in (None, "") else offset,
            x=0,
            y=0,
            speed=0,
            lifeTime=0.2,
            animSpeed=15,
            # The subsequent 3.1 r2 migration sets both flags.
            loopAnim=True,
            destroyOnHit=True,
            directionType="actor",
            otherActorId=args.get("actorId", "$self$"),
        )
    return ALIASES.get(cmd, cmd), args


def label(site, cmd, args):
    # Inlined copies of the same custom script have independent destinations.
    name = string(args.get("label"), "jump label")
    if not name.strip():
        raise ValueError("Give a nonempty jump label")
    return [(LABELS[cmd], site.scope + ": " + name)]


def invoke(scripts, site, args):
    target = site.actor(args.get("actorId", "$self$"))
    if target.player:
        raise ValueError("Invoke needs a scene actor with an interaction script")
    uid = target.row["id"]
    key = ("actor", uid)
    if key in site.stack:
        raise ValueError(f"Recursive actor interaction {uid}")
    if target.row.get("collisionGroup"):
        raise ValueError(f"Actor {uid} handles collisions. Call a shared script instead of invoking a hit.")
    path = scripts.catalog.paths["actor", uid]
    child = site.child(" -> " + path + ".script")
    child = replace(
        child,
        owner=uid,
        trigger=None,
        bindings={},
        actors={},
        stack=site.stack + (key,),
        scope=child.path,
    )
    scripts.diag.note("Legacy Invoke calls the named actor's interaction with its own locals. Verify the target.")
    return scripts.block(child, target.row.get("script", []))
