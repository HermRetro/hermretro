"""Compare saved plugin fields with the identities actually written by the cartridge."""

from .plugin_contract import state_bytes, tree_hash


def retained_settings(previous, candidate, compiled):
    """Only unchanged declarations give a known value before reconversion."""
    before = previous.get("settings", {})
    return {key: compiled[key] for key, spec in candidate.get("settings", {}).items() if before.get(key) == spec}


def save_changes(previous, candidate, compiled):
    old, new = {}, {}
    state_bytes(previous, compiled, saved=old)
    retained = retained_settings(previous, candidate, compiled) if compiled is not None else None
    state_bytes(candidate, retained, saved=new)
    review = []
    if retained is not None:
        # A changed count setting may still be overridden in the game.
        # Match the save identity before classifying a resized or renamed array.
        uncertain = set()
        for slot, field in new.items():
            spec = candidate["state"][field]
            count = spec.get("count") if isinstance(spec, dict) else None
            if isinstance(count, str) and count not in retained:
                uncertain.add(slot[:2])
                review.append(field)
        old = {slot: field for slot, field in old.items() if slot[:2] not in uncertain}
        new = {slot: field for slot, field in new.items() if slot[:2] not in uncertain}
    shared = old.keys() & new.keys()
    kept = sorted(old[slot] for slot in shared if old[slot] == new[slot])
    renamed = {old[slot]: new[slot] for slot in sorted(shared) if old[slot] != new[slot]}
    lost = sorted(old[slot] for slot in old.keys() - shared)
    fresh = sorted(new[slot] for slot in new.keys() - shared)
    return {
        k: v
        for k, v in {
            "kept": kept,
            "renamed": renamed,
            "initial": fresh,
            "removed": lost,
            "review": sorted(review),
        }.items()
        if v
    }


def impact(previous, selected, locked, incoming):
    saves, settings = {}, []
    accept, restored = [], []
    for name, old in sorted(previous.items()):
        new = selected[name]
        record = locked.get(name)
        if name in locked:
            # The graph planner already checked the incoming or previous
            # package against the lock, including its concrete array sizes.
            if record["sha256"] == tree_hash(incoming[name]):
                restored.append(name)
                continue
            accept.append(name)
        if old.get("settings") != new.get("settings"):
            settings.append(name)
        compiled = record["settings"] if name in locked else None
        if change := save_changes(old, new, compiled):
            saves[name] = change
    result = {}
    if accept:
        result["afterReview"] = ["accept", *accept]
    if restored:
        result["restored"] = restored
    if settings:
        result["reviewSettings"] = settings
    if saves:
        result["saveChanges"] = saves
    return result
