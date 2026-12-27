"""Prepare two blind play orders and score matched, local game-making trials. No model calls."""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import random
import re
import statistics
from pathlib import Path

ENGINES = ("modretro", "hermretro", "hermretro_v2")
RUNTIME_PAIR = ("hermretro_v2", "hermretro_v3")
CATEGORIES = ("looks", "motion", "play", "content", "clarity", "sound", "solidity", "originality")
MEASURES = ("outputTokens", "elapsedSeconds", "firstPlayableSeconds", "verifiedChallenges")
# Supplementary measurements appear only when supplied. Source tokens are
# counts from files, separate from the model's actual input and output.
EXTRA = (
    "inputTokens",
    "sourceTokens",
    "nativeFileBytes",
    "buildAttempts",
    "buildFailures",
    "checkFailures",
    "editSeconds",
)
SECONDS = {"elapsedSeconds", "firstPlayableSeconds", "editSeconds"}
ALLOW_ZERO = {"verifiedChallenges", "nativeFileBytes", "buildFailures", "checkFailures"}
JUDGES = ("one", "two")
IDENTITY = re.compile(r"hermretro|modretro|\bgpt[- ]?[0-9]|\bcodex\b", re.I)


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def read(path: Path):
    def unique(items):
        data = dict(items)
        if len(data) != len(items):
            raise ValueError(f"Repeated key in {path}")
        return data

    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)


def write(path: Path, data) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False) + "\n", encoding="utf-8")


def text(row: dict, field: str) -> str:
    value = row.get(field)
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Missing {field}")
    return value.strip()


def cartridge(path: Path) -> bytes:
    size = path.stat().st_size
    if not 32768 <= size <= 8 * 1024 * 1024 or size % 16384:
        raise ValueError(f"Invalid ROM size in {path}")
    data = path.read_bytes()
    if data[0x143] not in (0x80, 0xC0) or (sum(data[0x134:0x14E]) + 25) & 255:
        raise ValueError(f"Invalid CGB header or checksum in {path}")
    if IDENTITY.search(data[0x134:0x143].decode("ascii", "replace")):
        raise ValueError(f"Identifying cartridge title in {path}")
    return data


def brief(name: str, *, change: bool = False) -> str:
    library = read(Path(__file__).with_name("authoring_briefs.json"))
    if name not in library:
        raise ValueError(f"Choose a brief from {', '.join(library)}")
    return text(library[name], "change" if change else "request")


def prepare(manifest: Path, folder: Path) -> None:
    """Hold the request, model and effort constant within a group. Swap both group and game order."""
    groups = read(manifest)
    if not isinstance(groups, list) or not 1 <= len(groups) <= 100:
        raise ValueError("Provide 1–100 matched requests")
    rng = random.SystemRandom()
    engines = RUNTIME_PAIR if set(groups[0].get("games", {})) == set(RUNTIME_PAIR) else ENGINES
    codes = iter(rng.sample(range(1000, 10000), 2 * len(groups) * len(engines)))
    records = []
    seen = set()
    for number, group in enumerate(groups, 1):
        request = text(group, "request")
        if IDENTITY.search(request):
            raise ValueError(f"Identifying text in request {number}")
        if set(group.get("games", {})) != set(engines):
            raise ValueError(f"Request {number} needs one entry for each of {', '.join(engines)}")
        order = list(engines)
        rng.shuffle(order)
        for engine in order:
            game = group["games"][engine]
            rom = manifest.parent / text(game, "rom")
            sha = digest(cartridge(rom))
            if sha in seen:
                raise ValueError(f"Repeated ROM in request {number}")
            seen.add(sha)
            controls = text(game, "controls")
            if IDENTITY.search(controls):
                raise ValueError(f"Identifying controls in request {number}")
            record = dict(
                group=number,
                model=text(group, "model"),
                effort=text(group, "effort"),
                engine=engine,
                sha256=sha,
                codes={judge: str(next(codes)) for judge in JUDGES},
            )
            records.append((record, request, controls, rom))
    folder.mkdir(parents=True, exist_ok=False)
    index = {"games": [record for record, *_ in records], "orders": {}}
    for judge in JUDGES:
        target = folder / judge
        target.mkdir()
        order = []
        for record, request, controls, rom in records if judge == JUDGES[0] else reversed(records):
            code = record["codes"][judge]
            data = cartridge(rom)
            if digest(data) != record["sha256"]:
                raise ValueError("ROM changed during preparation")
            (target / f"{code}.gbc").write_bytes(data)
            order.append(dict(code=code, request=request, controls=controls))
        write(target / "order.json", order)
        index["orders"][judge] = digest((target / "order.json").read_bytes())
    write(folder / "key.json", index)


def ballot(folder: Path, judge: str, index: dict) -> dict:
    target = folder / judge
    if digest((target / "order.json").read_bytes()) != index["orders"][judge]:
        raise ValueError(f"Changed order or controls for judge {judge}")
    rows = read(target / "ballot.json")
    expected = {g["codes"][judge] for g in index["games"]}
    if not isinstance(rows, dict) or set(rows) != expected:
        raise ValueError(f"Missing or extra votes for judge {judge}")
    for game in index["games"]:
        code = game["codes"][judge]
        if digest(cartridge(target / f"{code}.gbc")) != game["sha256"]:
            raise ValueError(f"Changed ROM {code}")
        row = rows[code]
        for name in ("seen", "best", "weakest"):
            text(row, name)
        if set(row.get("scores", {})) != set(CATEGORIES):
            raise ValueError(f"Missing or extra categories for {code}")
        for field in CATEGORIES:
            score = row["scores"][field]
            if type(score) is not int or not 1 <= score <= 10:
                raise ValueError(f"Expected 1–10 for {field} on {code}")
        score = row.get("overall")
        if type(score) is not int or not 0 <= score <= 100:
            raise ValueError(f"Expected an overall score of 0–100 for {code}")
    return rows


def metrics(path: Path, games: list[dict]) -> dict:
    """Optional measured values by ROM digest. Missing evidence stays unknown."""
    observed = read(path) if path.exists() else {}
    if not isinstance(observed, dict) or not set(observed).issubset({game["sha256"] for game in games}):
        raise ValueError("Unmatched measurements")
    for sha, row in observed.items():
        if not isinstance(row, dict) or not set(row).issubset(MEASURES + EXTRA):
            raise ValueError(f"Unknown measurement for {sha}")
        for name, value in row.items():
            if (
                type(value) not in (int, float)
                or not math.isfinite(value)
                or value < 0
                or (name not in SECONDS and type(value) is not int)
                or (name not in ALLOW_ZERO and value == 0)
            ):
                raise ValueError(f"Invalid {name} for {sha}")
        failures = row.get("buildFailures", 0) + row.get("checkFailures", 0)
        if failures > row.get("buildAttempts", math.inf):
            raise ValueError(f"More failed builds than attempts for {sha}")
        if row.get("firstPlayableSeconds", 0) > row.get("elapsedSeconds", math.inf):
            raise ValueError(f"First play after completion for {sha}")
    return observed


def score(folder: Path) -> dict:
    index = read(folder / "key.json")
    ballots = {j: ballot(folder, j, index) for j in JUDGES}
    measured = metrics(folder / "measurements.json", index["games"])
    games = []
    for game in index["games"]:
        votes = [ballots[j][game["codes"][j]] for j in JUDGES]
        overalls = [vote["overall"] for vote in votes]
        means = {k: statistics.mean(v["scores"][k] for v in votes) for k in CATEGORIES}
        games.append(
            {
                **game,
                "votes": overalls,
                "overall": statistics.mean(overalls),
                "scores": means,
                **measured.get(game["sha256"], {}),
            }
        )
    summary = {}
    # Keep the denominator identical for all arms, even if one metric is missing on a single game.
    fields = [*MEASURES, *(k for k in EXTRA if any(k in g for g in games))]
    complete = [k for k in fields if all(k in g for g in games)]
    for engine in dict.fromkeys(g["engine"] for g in games):
        entries = [g for g in games if g["engine"] == engine]
        summary[engine] = {k: statistics.mean(g[k] for g in entries) for k in ("overall", *complete)}
    return dict(games=games, means=summary, incomplete=[k for k in fields if k not in complete])


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    request = commands.add_parser("brief", help="Print the initial request or its withheld edit")
    request.add_argument("name")
    request.add_argument("--change", action="store_true")
    pack = commands.add_parser("prepare")
    pack.add_argument("manifest", type=Path)
    pack.add_argument("folder", type=Path)
    commands.add_parser("score").add_argument("folder", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "brief":
            print(brief(args.name, change=args.change))
        elif args.command == "prepare":
            prepare(args.manifest, args.folder)
        else:
            print(json.dumps(score(args.folder), indent=2, ensure_ascii=False))
    except (ValueError, KeyError, TypeError, AttributeError, OSError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
