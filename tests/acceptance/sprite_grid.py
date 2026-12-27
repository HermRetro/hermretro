"""Exercise the generated-picture handoff with a local deterministic grid, without a provider."""

from pathlib import Path

from backend.hermes import host
from backend.system import paths
from tests.acceptance.studio import step
from tests.support import encode_png

GRID = "chromatic_graphics_grid"


def chart(x, y):
    """Sixteen squares per axis with four-pixel guides and a small two-tone diamond."""
    col, u = divmod(x - 16, 16)
    row, v = divmod(y - 16, 16)
    if min(x, y) < 14 or max(x, y) >= 274:
        return 255, 255, 255, 255
    if min(u, v, 15 - u, 15 - v) < 2:
        return 0, 0, 0, 255
    radius = abs(col - 7) + abs(row - 7)
    if radius > 6:
        return 255, 0, 255, 255
    return (34, 48, 58, 255) if radius == 6 else (134, 192, 108, 255)


@step("NK9", "A ModRetro chat stages its generated grid, measures every cell and imports the recovered static sprite.")
def recover_sprite(check, studio):
    blank = studio.engine(GRID, {"action": "template", "outputPath": "art/blank.png"})
    source = host.profile_home() / "cache/generated/images/diamond.png"
    source.parent.mkdir(parents=True, exist_ok=True)
    source.write_bytes(encode_png(288, 288, chart))
    studio.ctx.hooks["post_tool_call"](
        tool_name="image_generate",
        args={},
        result={"image": str(source)},
        tool_call_id="generated-chart",
        status="ok",
        **studio.chat,
    )
    staged = studio.engine(GRID, {"action": "stage", "sourcePath": str(source), "outputPath": "art/chart.png"})
    review = studio.engine(
        GRID,
        {
            "sourcePath": "art/chart.png",
            "outputPath": "art/review/diamond.png",
            "cells": 16,
            "grid": "16,16,16,16",
            "guide": "black",
            "palette": "transparent=#ff00ff,ink=#22303a,green=#86c06c,cream=#e0f8cf",
            "spritePalette": ["#071821", "#86c06c", "#e0f8cf"],
        },
    )
    strict = review.get("strict", {})
    if strict.get("status") != "pass-grid-fidelity" or not review.get("spritePath"):
        check(False, error=review.get("error"), status=strict.get("status"), staged=staged.get("error"))
        return
    imported = studio.engine(
        "chromatic_asset_import",
        {
            "assetPath": "assets/sprites/diamond.png",
            "sourcePath": review["spritePath"],
            "kind": "sprite",
            "sprite": {"profile": "static"},
        },
    )
    check(
        not blank.get("isError")
        and Path(blank["outputPath"]).read_bytes()
        == (paths.PLUGIN_ROOT / "skills/pixel-art/assets/keyed-grid-32x32.png").read_bytes()
        and Path(staged["outputPath"]).read_bytes() == source.read_bytes()
        and strict["acquiredCells"] == 256
        and Path(review["reportPath"]).is_file()
        and Path(review["images"]["strict-overlay"]).is_file()
        and imported.get("profile") == "static",
        acquired=strict["acquiredCells"],
        error=imported.get("error") or blank.get("error"),
    )
