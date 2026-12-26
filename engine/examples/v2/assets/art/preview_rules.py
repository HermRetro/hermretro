"""An input-only preview. A hit here is a suggestion for a fresh run on the cartridge."""

import re

from expressions import BUTTONS

MASKS = {k.lower(): v for k, v in BUTTONS.items()}
MAX_PARTS = 64
MAX_FRAMES = 3600


def sequence(text):
    if not isinstance(text, str) or len(text) > 1500 or not 1 <= len(text.split()) <= MAX_PARTS:
        raise ValueError("Use 1–64 buttons:frames inputs, up to 1500 characters")
    parts = []
    for part in text.split():
        found = re.fullmatch(r"(-|[a-z]+(?:\+[a-z]+)*):([1-9][0-9]{0,3})", part)
        if not found:
            raise ValueError(f"Expected a:2, -:6 or right+b:20, got {part!r}")
        keys = [] if found[1] == "-" else found[1].split("+")
        if len(keys) != len(set(keys)) or not set(keys) <= MASKS.keys():
            raise ValueError(f"Use distinct Game Boy buttons in {part!r}")
        if {"left", "right"} <= set(keys) or {"up", "down"} <= set(keys):
            raise ValueError(f"Cannot hold opposite directions in {part!r}")
        parts.append((found[1], sum(MASKS[k] for k in keys), int(found[2])))
    if sum(n for _, _, n in parts) > MAX_FRAMES:
        raise ValueError(f"Use up to {MAX_FRAMES} frames per check")
    return parts


def boot(game):
    if game.custom:
        raise ValueError("Play native rules on the ROM")
    state = dict(held=0, _started=False)
    game.enter(state, 0, True)
    return state


def tick(game, state, held):
    state["hr_released"] = state["held"] & ~held
    state["pressed"] = held & ~state["held"]
    state["held"] = held
    state["dx"] = (held & 1) - ((held >> 1) & 1)
    state["dy"] = ((held >> 3) & 1) - ((held >> 2) & 1)
    if game.start == "input" and not state["_started"] and not held:
        return
    state["_started"] = True
    if game.restart == "button" and (state["won"] or state["lost"]):
        if state["pressed"] & (BUTTONS["A"] | BUTTONS["Start"]):
            game.enter(state, 0 if state["won"] else state["stage"], state["won"])
            state["_started"] = False
        return
    state["age"] = (state["age"] + 1) & 32767
    for rule in game.rules:
        if rule.run(state):
            break


def play(game, inputs):
    state = boot(game)
    for _, held, frames in sequence(inputs):
        for _ in range(frames):
            tick(game, state, held)
    return {k: state[k] for k in ("age", "stage", "won", "lost", *game.initial, *game.pools)}


def branch(game, state):
    copy = state.copy()
    for k in game.pools:
        copy[k] = [row.copy() for row in state[k]]
    return copy


def extend(path, keys, count):
    if path and path[-1][0] == keys:
        count += path.pop()[1]
    path.append((keys, count))


def candidate(game, state, held, count, target):
    # If the goal persists, keep one more frame of this same requested
    # hold. This lets a late store finish on the console. A transient goal
    # still gets its first matching frame. Never pad a fixed check.
    for n in range(1, count + 1):
        tick(game, state, held)
        distance = sum(abs(state[k] - v) for k, v in target.items())
        if not distance:
            if n < count:
                tick(game, state, held)
                n += int(all(state[k] == v for k, v in target.items()))
            return n, 0
    return count, distance


def suggest(game, goal, moves, setup):
    # Fixed work and memory bounds even for large groups.
    cost = sum(game.pools[r.each].size if r.each else 1 for r in game.rules)
    budget = min(12000, 150000 // max(1, cost))
    start = boot(game)
    for _, held, count in setup:
        budget -= count
        if budget <= 0:
            return None
        for _ in range(count):
            tick(game, start, held)
    frontier = [(0, 0, 0, [], start)]
    for _ in range(goal["depth"]):
        candidates = []
        for _, _, elapsed, prefix, parent in frontier:
            for move in moves:
                if not budget:
                    return None
                path, frames, s = prefix.copy(), elapsed, branch(game, parent)
                for keys, held, count in move:
                    if frames + count > MAX_FRAMES or (len(path) == MAX_PARTS and path[-1][0] != keys):
                        break
                    n, distance = candidate(game, s, held, min(count, budget), goal["expect"])
                    extend(path, keys, n)
                    if not distance:
                        result = " ".join(f"{buttons}:{ticks}" for buttons, ticks in path)
                        return result if len(result) <= 1500 else None
                    budget -= n
                    if not budget:
                        return None
                    frames += count
                else:
                    # On an uninformative score (e.g. won=1), retain straight
                    # runs in multiple directions before mixtures of short taps.
                    candidates.append((distance, len(path), frames, path, s))
        frontier = sorted(candidates, key=lambda item: item[:3])[:8]
    return None


def prepare(game, custom_loop):
    tests = {}
    frames = 0
    for key, check in game.checks.items():
        spec = check.copy()
        if "steps" in spec:
            for step in spec["steps"]:
                frames += sum(n for _, _, n in sequence(step["inputs"]))
        else:
            setup = sequence(spec["setup"]) if "setup" in spec else ()
            frames += MAX_FRAMES + sum(n for _, _, n in setup)
            moves = [sequence(move) for move in spec["moves"]]
            if sum(n for move in moves for _, _, n in move) > 12000:
                raise ValueError(f"Use up to 12000 frames across {key} moves")
            if not custom_loop and not game.custom:
                candidate = suggest(game, spec, moves, setup)
                if candidate:
                    spec["inputs"] = candidate
        if frames > 4 * MAX_FRAMES:
            raise ValueError("Use up to 14400 total frames. Reserve 3600 plus setup for each goal.")
        tests[key] = spec
    return tests
