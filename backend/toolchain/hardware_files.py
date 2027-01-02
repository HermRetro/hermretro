"""Host-owned device metadata and resolver. No game engine or device executable required."""

import hashlib
from pathlib import Path

from ..system import safe_io

ROOT = Path(__file__).with_name("hardware")
DIGESTS = {
    "NOTICE.md": "b36d5bcafacb1d4d5a147e64aa87a04c1160c684fe266c25582166537188a893",
    "PROVENANCE.json": "f691ae561c92ee18029fe196ee9508be4b1b04e4bc061376271a1a907b3cfd43",
    "SBOM.json": "2eb5aa0dccd244ad32b1653ad4b7e39a2254b3b529aa94a1e581fd4fcb8a5ed0",
    "recorder.json": "f7d40ecde94e87c605319cf5b713f64e077369e7ea0c87ffcd7b7bcb33d2a45c",
    "chromatic-runtime.mjs": "f61ed6a5f8e90935bd061859d71a348bbbfd2a8a43b69101d49f4547e0a0589c",
}


def read(name: str) -> bytes:
    expected = DIGESTS[name]
    data, _ = safe_io.read_nofollow(ROOT / name, max_bytes=256 * 1024)
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError(f"Device metadata changed: {name}")
    return data
