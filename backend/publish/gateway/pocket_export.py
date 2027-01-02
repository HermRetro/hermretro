"""Stage only a matched Analogue Pocket companion from a reviewed HermRetro Engine build."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from . import package, publish_scan


IMAGE = "build/game.pocket"
RECEIPT = f"{IMAGE}.debug/build.json"
# GBDK's -msm83:ap header marker. This format must never enter the Chromatic path.
MARKER = "53e10b50d2cd49866f400195387605c3b611966d87020398f735ac725d3f979f"


def _valid(image: bytes) -> bool:
    return (
        32768 <= len(image) <= 8 * 1024 * 1024
        and len(image) == 32768 << image[0x148]
        and hashlib.sha256(image[0x104:0x134]).hexdigest() == MARKER
        and image[0x14D] == (-25 - sum(image[0x134:0x14D])) & 255
        and int.from_bytes(image[0x14E:0x150], "big") == (sum(image[:0x14E]) + sum(image[0x150:])) & 65535
    )


def _paired(root: Path, primary: str, sources: str) -> bytes | None:
    try:
        data, _ = publish_scan.read(root, RECEIPT)
        receipt = json.loads(data) if data else None
        if not (
            isinstance(receipt, dict)
            and receipt.get("runtime") == 3
            and receipt.get("target") == "pocket"
            and receipt.get("primarySha256") == primary
            and sources
            and receipt.get("sourcesDigest") == sources
        ):
            return None
        image, _ = publish_scan.read(root, IMAGE)
        if image and receipt.get("romSha256") == hashlib.sha256(image).hexdigest() and _valid(image):
            return image
    except (OSError, ValueError, RecursionError):
        pass
    return None


def stage(root: Path, copy: Path, ready: dict) -> None:
    files = {row["path"]: row for row in ready["manifest"]}
    ready["manifest"] = []
    if ready["problems"]:
        return
    image = _paired(root, files[ready["rom"]]["sha256"], ready["sources"])
    ready["rom"] = None
    if image is None:
        ready["problems"].append(
            package.finding(
                "POCKET_OLD",
                IMAGE,
                'Build both targets with chromatic_rom_build {"pocket":true} and check pocket.success.',
            )
        )
        return
    with (copy / "game.pocket").open("xb") as stream:
        stream.write(image)
    ready["rom"] = "game.pocket"
    names = ["game.pocket"]
    if "LICENSE" in files:
        names.append("LICENSE")
    ready["manifest"] = package.manifest(copy, names)
