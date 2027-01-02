"""Stage reviewed test workers under .dev, outside the plugin and the user's studio."""

import argparse
import hashlib
import os
from pathlib import Path
import sys
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from backend.system import engine_api, engine_check, official_engines, paths, safe_io


def check_contract(worker: Path, pins: Path) -> None:
    """Reject contract drift even when the package itself has a valid release digest."""
    for name in ("manifest.json", "tools.json"):
        if (worker / "contract" / name).read_bytes() != (pins / name).read_bytes():
            raise ValueError(f"Reviewed {name} does not match the released worker")


def prepare(archive=None, *, both=False, home=None):
    cache = ROOT / ".dev" / "engine-tests"
    os.environ["HERMRETRO_HOME"] = str(home or cache)
    for release in official_engines.catalog().values():
        upstream = release.release == engine_api.ORIGINAL
        if upstream and not both:
            continue
        cached = cache / (release.repository + ".hre")
        local = archive if archive and not upstream else cached
        data = local.read_bytes() if local.is_file() else None
        refresh = local == cached and (data is None or hashlib.sha256(data).hexdigest() != release.archive)
        if refresh:
            with urlopen(release.url, timeout=60) as response:
                data = response.read(release.size + 1)
        if data is None or official_engines.identify(data) != release:
            raise ValueError(f"Expected the reviewed {release.title} archive")
        if refresh or local != cached:
            safe_io.atomic_write_bytes(cached, data)
        official_engines.install(data)
        if not upstream:
            check_contract(release.folder, paths.ENGINE_PINS)
            if not engine_check.check_installed_engine()["verified"]:
                raise ValueError("Unable to prepare the verified test worker")
        print("Verified", release.title, release.release.version)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", nargs="?", type=Path)
    parser.add_argument("--both", action="store_true", help="include the Original ModRetro integration fixture")
    args = parser.parse_args()
    prepare(args.archive, both=args.both)
