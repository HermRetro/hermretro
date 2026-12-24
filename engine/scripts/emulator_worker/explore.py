"""Bounded controller search on private copies. Only a fresh uninterrupted replay can return a path."""

from __future__ import annotations

import io
from dataclasses import dataclass

from .protocol import MAX_FRAMES, MAX_STEP_INPUTS, RequestValidationError, bounded_integer
from .watch import StepWatch, create_pyboy

MAX_CANDIDATES = 512
MAX_TICKS = 32000
MAX_FRONTIER = 16


@dataclass
class Node:
    snapshot: bytes
    held: set[str]
    values: list[int]
    path: list[tuple[set[str], int]]
    frames: int
    depth: int
    hits: tuple[int, ...]
    holding: bool


def distance(target, values):
    """Sum gaps to the requested ranges. Zero means all constraints hold on the same frame."""
    return sum(max(low - values[index], values[index] - high, 0) for index, low, high in target)


def validate_targets(targets, probes):
    if not isinstance(targets, list) or not 1 <= len(targets) <= 8:
        raise RequestValidationError("Use one to eight exploration targets")
    for target in targets:
        if not isinstance(target, list) or not 1 <= len(target) <= len(probes):
            raise RequestValidationError("Name at least one global in each target")
        seen = set()
        for term in target:
            if not isinstance(term, list) or len(term) != 3:
                raise RequestValidationError("An exploration target contains probe ranges")
            index, low, high = term
            bounded_integer(index, "target probe", 0, len(probes) - 1)
            if index in seen:
                raise RequestValidationError("Name each target global only once")
            seen.add(index)
            probe = probes[index]
            limit = 1 << (probe["length"] * 8 - int(probe["signed"]))
            bounded_integer(low, "target low", -limit if probe["signed"] else 0, limit - 1)
            bounded_integer(high, "target high", low, limit - 1)


class Goals(StepWatch):
    """Keep target order distinct from the optional final edge and the per-frame exclusion."""

    def __init__(self, plan, options, cgb):
        super().__init__(plan, cgb=cgb)
        self.targets = options.get("targets", [])
        if "targets" in options:
            validate_targets(self.targets, self.probes)
        self.hit = options.get("hit")
        self.protect = options.get("protect")
        self.track = options.get("track", [])
        for key in ("hit", "protect"):
            if key in options:
                bounded_integer(options[key], key + " probe", 0, len(self.probes) - 1)
        if "track" in options:
            if not isinstance(self.track, list) or not 1 <= len(self.track) <= 2:
                raise RequestValidationError("Track one or two pairs of globals")
            for pair in self.track:
                if not isinstance(pair, list) or len(pair) != 2 or pair[0] == pair[1]:
                    raise RequestValidationError("Track distinct globals")
                for index in pair:
                    bounded_integer(index, "track probe", 0, len(self.probes) - 1)
        self.has_until = options.get("hasUntil", True)
        if self.hit is not None and (self.has_until or self.hit == self.protect):
            raise RequestValidationError("Hit replaces until and must differ from protect")
        if not self.has_until and not self.targets and self.hit is None:
            raise RequestValidationError("Missing exploration goal")
        if not isinstance(self.has_until, bool) or len(self.stops) not in (int(self.has_until), int(self.has_until) + 1):
            raise RequestValidationError("Explore needs a goal and optionally one exclusion")
        if any("unless" in stop for stop in self.stops):
            raise RequestValidationError("Explore uses global comparisons only")
        self.avoid = self.stops[-1] if len(self.stops) > int(self.has_until) else None


def validate(options, params, plans, cgb):
    basic = {"progress", "lower", "depth", "ready"}
    optional = {"targets", "hasUntil", "hit", "protect", "track"}
    if not isinstance(options, dict) or not basic <= options.keys() <= basic | optional:
        raise RequestValidationError("Invalid exploration options")
    if ("hasUntil" in options) != ("targets" in options or "hit" in options):
        raise RequestValidationError("Invalid exploration options")
    if params["boot"] != "live" or params["guard"] is not None or any(setup or changes for setup, _, changes in plans):
        raise RequestValidationError("Explore from live play without setup, guard or temporary writes")
    watch = Goals(params["watch"], options, cgb)
    for field in ("progress", "ready"):
        if options[field] is not None:
            bounded_integer(options[field], field + " probe", 0, len(watch.probes) - 1)
    if not isinstance(options["lower"], bool) or (options["lower"] and options["progress"] is None):
        raise RequestValidationError("Use lower with progress")
    bounded_integer(options["depth"], "depth", 1, 32)
    return watch


def save(game):
    data = io.BytesIO()
    game.save_state(data)
    return data.getvalue()


def join(path, buttons, frames):
    if path and path[-1][0] == buttons:
        return [*path[:-1], (buttons, path[-1][1] + frames)]
    return [*path, (buttons, frames)]


def advance(game, node, move, watch, tick, ready=None, *, replay=False):
    """Exclusion wins even on the goal frame. Stop at the exact input frame."""
    held = node.held
    path = node.path
    elapsed = 0
    hits = node.hits
    holding = node.holding
    values = node.values
    for i, (buttons, frames) in enumerate(move):
        for key in sorted(held - buttons):
            game.button_release(key)
        for key in sorted(buttons - held):
            game.button_press(key)
        held = buttons
        wait = ready is not None and i == len(move) - 1
        for count in range(1, frames + 1 + (48 if wait else 0)):
            tick(game)
            elapsed += 1
            previous = values
            values = watch.read(game.memory)
            # Compare with the untouched live snapshot across moves and the independent replay.
            if watch.protect is not None and values[watch.protect] < watch.values[watch.protect]:
                return None, False, elapsed
            if watch.avoid and watch.holds(watch.avoid["terms"], values, previous):
                return None, False, elapsed
            if len(hits) < len(watch.targets) and not distance(watch.targets[len(hits)], values):
                hits = (*hits, node.frames + elapsed)
            reached = len(hits) == len(watch.targets)
            if watch.hit is not None:
                reached = reached and values[watch.hit] < watch.values[watch.hit]
            if watch.has_until:
                goal = watch.holds(watch.stops[0]["terms"], values, previous)
                reached = reached and goal and not holding
                holding = goal
            # Allow an immediate turn at a waypoint, even mid-hold. Replay never cuts a merged hold.
            turn = not replay and ready is None and hits != node.hits
            if reached or turn or (wait and count >= frames and values[ready]):
                break
        if wait and not reached and not values[ready]:
            return None, False, elapsed
        path = join(path, buttons, count)
        if reached or turn:
            break
    child = Node(b"", held, values, path, node.frames + elapsed, node.depth + 1, hits, holding)
    return child, reached, elapsed


def search(game, root, moves, options, watch, tick):
    index = options["progress"]
    direction = -1 if options["lower"] else 1

    def score(node):
        done = len(node.hits)
        gap = distance(watch.targets[done], node.values) if done < len(watch.targets) else 0
        moving = sum(abs(node.values[a] - node.values[b]) for a, b in watch.track)
        return done, -gap, node.values[index] * direction if index is not None else 0, -moving

    frontier = [root]
    seen = set()
    best = root
    stats = {"candidates": 0, "ticks": 0, "excluded": 0}
    while frontier:
        parent = frontier.pop(0)
        for move in moves:
            duration = sum(frames for _, frames in move) + (48 if options["ready"] is not None else 0)
            if parent.frames + duration > MAX_FRAMES:
                continue
            if stats["candidates"] >= MAX_CANDIDATES or stats["ticks"] + duration > MAX_TICKS:
                return best, False, {**stats, "limit": "work"}
            game.load_state(io.BytesIO(parent.snapshot))
            child, reached, elapsed = advance(game, parent, move, watch, tick, options["ready"])
            stats["ticks"] += elapsed
            stats["candidates"] += 1
            if child is None:
                stats["excluded"] += 1
                continue
            if len(child.path) > MAX_STEP_INPUTS:
                continue
            if reached:
                return child, True, stats
            if score(child) > score(best):
                best = child
            if child.depth >= options["depth"]:
                continue
            # Depth keeps waits possible. Extra readouts distinguish states like airborne and grounded.
            key = (child.depth, len(child.hits), child.holding, tuple(child.values), frozenset(child.held))
            if key in seen:
                continue
            seen.add(key)
            if len(frontier) == MAX_FRONTIER and score(child) <= score(frontier[-1]):
                continue
            child.snapshot = save(game)
            frontier.append(child)
            frontier.sort(key=score, reverse=True)
            del frontier[MAX_FRONTIER:]
    return best, False, stats


def explore(worker, snapshot, plans, options, watch, tick):
    moves = [[(item["buttons"], item["frames"]) for item in inputs] for _, inputs, _ in plans]

    def copy():
        return create_pyboy(worker.rom_bytes, worker.cgb, worker.runtime["soundEmulated"])

    game = copy()
    try:
        game.set_emulation_speed(0)
        game.load_state(io.BytesIO(snapshot))
        watch.start(game.memory)
        if watch.avoid and watch.holding[-1]:
            raise RequestValidationError("The avoid condition already holds on this frame")
        holding = watch.has_until and watch.holding[0]
        root = Node(snapshot, set(worker.sampled_buttons), watch.values, [], 0, 0, (), holding)
        best, reached, stats = search(game, root, moves, options, watch, tick)
    finally:
        game.stop(save=False)
    result = {**stats, "before": root.values}
    if best is root:
        return {**result, "status": "no_path"}
    # Search branches are speculative. Replay the complete sequence on an independent copy.
    game = copy()
    try:
        game.set_emulation_speed(0)
        game.load_state(io.BytesIO(snapshot))
        check, matched, elapsed = advance(game, root, best.path, watch, tick, replay=True)
        if (not check or matched != reached or elapsed != best.frames
                or check.values != best.values or check.hits != best.hits):
            return {**result, "status": "diverged"}
    finally:
        game.stop(save=False)
    if watch.targets:
        result["targetFrames"] = list(best.hits)
    sequence = " ".join(("+".join(sorted(buttons)) or "-") + ":" + str(frames) for buttons, frames in best.path)
    return {**result, "status": "found" if reached else "partial", "inputs": sequence,
            "frames": best.frames, "after": best.values}
