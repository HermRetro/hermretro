"""Preflight resource limits. These estimates complement the linker and emulator measurements."""

TIPS = {
    "sprites": "Share effects or reduce the number visible together. Use background tiles for fixed pieces.",
    "scanline": "Stagger sprites vertically or move a stationary piece to the background.",
    "sprite_tiles": "Select the sheet frames in use. Try g.art.swap for color variants.",
    "tiles": "Reuse 8x8 patterns. Turn off dithering for flat backgrounds or use an illustration.",
    "palettes": "Give matching terrain a shared palette or reduce slots in g.background.",
    "sprite_palettes": "Use g.palette to share colors across sprites.",
    "wram": "Check actor pool size, change history and replay length. Reuse slots between rooms.",
    "rom": "Share regions and patterns. Check the largest samples and illustrations.",
    "transfers": "Share animated tiles with the same timing and frames.",
    "audio_channels": "Reserve channels for effects and reuse them between cues.",
    "sram": "Keep persistent fields small. Check the number and size of save slots.",
}


def largest(costs, resource):
    owner = max(costs, key=lambda name: costs[name].get(resource, 0), default=None)
    return owner, costs[owner].get(resource, 0) if owner else 0


def excess(name, resource, value, used, limit, costs):
    owner, count = largest(costs, resource)
    prior = f" {owner} already uses {count}." if count else ""
    return f"{name}.{resource} adds {value} to {used}, above {limit}.{prior} " + TIPS.get(
        resource, "Reduce the requested capacity."
    )


def pressure(plan):
    """Only flag resources with little headroom. Save storage reserves the cartridge by design."""
    result = []
    for key, used in plan.used.items():
        limit = plan.limit[key]
        if key in ("sram", "audio_channels") or not limit or used * 5 < limit * 4:
            continue
        owner, cost = largest(plan.costs, key)
        result.append(dict(resource=key, used=used, limit=limit, owner=owner, cost=cost, hint=TIPS[key]))
    return sorted(result, key=lambda row: -row["used"] / row["limit"])
