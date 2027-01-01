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
        # A configurable length can only preserve an array of the same
        # version, saved name and type. Scalars have length zero in the key.
        arrays = {slot[:3]: slot for slot in old if slot[3]}
        for slot, field in list(new.items()):
            prior = arrays.get(slot[:3])
            if not prior or not slot[3]:
                continue
            count = candidate["state"][field]["count"]
            if not isinstance(count, str) or count in retained:
                continue
            setting = candidate["settings"][count]
            if setting.get("minimum", 1) <= prior[3] <= setting.get("maximum", 32767):
                review.append(field)
                del old[prior], new[slot]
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
