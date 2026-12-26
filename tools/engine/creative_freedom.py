"""Blind HermRetro V2 creative-freedom trials. Local files only, no model calls."""

from __future__ import annotations

import argparse
import json
import random
import re
from collections import Counter
from pathlib import Path

if __package__:
    from .compare_games import IDENTITY, JUDGES, cartridge, digest, metrics, read, text, write
    from .creative_briefs import CASES
else:
    from compare_games import IDENTITY, JUDGES, cartridge, digest, metrics, read, text, write
    from creative_briefs import CASES

CAUSES = ("engine", "hardware", "time", "author", "other")
FINDINGS = ("met", "partial", "missing", "unverified")
RATINGS = ("originality", "clarity")
COSTS = ("elapsedSeconds", "outputTokens")
BRIEFS = digest(json.dumps(CASES, sort_keys=True).encode())
BUTTONS = {"a", "b", "select", "start", "right", "left", "up", "down"}


def exact(row, keys, label):
    if not isinstance(row, dict) or set(row) != set(keys):
        raise ValueError(f"Expected exactly {', '.join(keys)} in {label}")


def losses(items):
    if not isinstance(items, list):
        raise ValueError("List the compromises, or [] if none")
    for item in items:
        exact(item, ("cause", "detail"), "compromise")
        if item["cause"] not in CAUSES:
            raise ValueError(f"Use one of {CAUSES} for cause")
        text(item, "detail")
    return items


def controls(row):
    value = text(row, "controls")
    if len(value) > 800 or IDENTITY.search(value):
        raise ValueError("Use a short anonymous control card")
    return value


def trial(manifest, arm, games, roms):
    data = read(manifest)
    exact(data, ("model", "effort", "budgetMinutes", "build", "games"), arm)
    if not re.fullmatch(r"[a-f0-9]{64}", text(data, "build")):
        raise ValueError("Give the SHA-256 of the frozen build")
    if type(data["budgetMinutes"]) is not int or data["budgetMinutes"] <= 0:
        raise ValueError("Give the time allowance in whole minutes")
    exact(data["games"], CASES, arm)
    for case, row in data["games"].items():
        exact(row, ("rom", "controls", "compromises"), case)
        rom = cartridge(manifest.parent / text(row, "rom"))
        sha = digest(rom)
        if sha in roms:
            raise ValueError(f"Repeated ROM for {case}")
        roms[sha] = rom
        games.append(
            dict(arm=arm, case=case, sha256=sha, controls=controls(row), compromises=losses(row["compromises"]))
        )
    return {k: text(data, k) for k in ("model", "effort")}, data["budgetMinutes"], data["build"]


def public(game, judge):
    request, criteria = CASES[game["case"]]
    return dict(code=game["codes"][judge], request=request, criteria=criteria, controls=controls(game))


def prepare(manifest: Path, folder: Path, baseline: Path | None = None):
    """Freeze each brief before play. Keep build IDs, maker reports and the mapping out of the players' folders."""
    games, roms = [], {}
    settings, minutes, build = trial(manifest, "candidate", games, roms)
    builds = {"candidate": build}
    if baseline is not None:
        other, budget, builds["baseline"] = trial(baseline, "baseline", games, roms)
        if (other, budget) != (settings, minutes) or build == builds["baseline"]:
            raise ValueError("Match model, effort and time budget across distinct builds")
    rng = random.SystemRandom()
    codes = iter(rng.sample(range(1000, 10000), len(games) * len(JUDGES)))
    rng.shuffle(games)
    for game in games:
        game["codes"] = {j: str(next(codes)) for j in JUDGES}
    folder.mkdir(parents=True, exist_ok=False)
    for j, order in zip(JUDGES, (games, reversed(games)), strict=True):
        path = folder / j
        path.mkdir()
        rows = []
        for game in order:
            row = public(game, j)
            (path / (row["code"] + ".gbc")).write_bytes(roms[game["sha256"]])
            rows.append(row)
        write(path / "order.json", rows)
    write(folder / "key.json", dict(**settings, budgetMinutes=minutes, builds=builds, briefs=BRIEFS, games=games))


def validate_key(key):
    exact(key, ("model", "effort", "budgetMinutes", "builds", "briefs", "games"), "trial")
    builds, games = key["builds"], key["games"]
    if key["briefs"] != BRIEFS or not isinstance(builds, dict) or not isinstance(games, list):
        raise ValueError("Use the frozen briefs and both intact judging packets")
    if set(builds) not in ({"candidate"}, {"candidate", "baseline"}) or len(set(builds.values())) != len(builds):
        raise ValueError("Invalid build list")
    if any(not re.fullmatch(r"[a-f0-9]{64}", text(builds, arm)) for arm in builds):
        raise ValueError("Invalid build digest")
    expected = {(arm, case) for arm in builds for case in CASES}
    codes, hashes = set(), set()
    for game in games:
        exact(game, ("case", "arm", "codes", "sha256", "controls", "compromises"), "game")
        pair = game["arm"], game["case"]
        if pair not in expected or game["sha256"] in hashes:
            raise ValueError("Repeated or unexpected game")
        hashes.add(game["sha256"])
        expected.remove(pair)
        losses(game["compromises"])
        exact(game["codes"], JUDGES, "codes")
        for code in game["codes"].values():
            if not isinstance(code, str) or not re.fullmatch("[0-9]{4}", code) or code in codes:
                raise ValueError("Invalid or repeated blind code")
            codes.add(code)
    if expected:
        raise ValueError("Incomplete trial")


def route(sequence):
    """Require at least one rerunnable controller sequence, including pure observation."""
    if not isinstance(sequence, str) or not sequence.strip():
        raise ValueError("Supply an input sequence from boot")
    for part in sequence.lower().split():
        buttons, _, count = part.partition(":")
        keys = [] if buttons == "-" else buttons.split("+")
        if (
            not re.fullmatch(r"[1-9][0-9]{0,4}", count)
            or not set(keys) <= BUTTONS
            or len(set(keys)) != len(keys)
            or {"left", "right"} <= set(keys)
            or {"up", "down"} <= set(keys)
        ):
            raise ValueError(f"Invalid input {part!r}")


def validate_vote(vote, case):
    exact(vote, ("findings", "inputs", "departures", *RATINGS, "reason"), "vote")
    exact(vote["findings"], CASES[case][1], "findings")
    for key, result in vote["findings"].items():
        exact(result, ("verdict", "evidence"), key)
        if result["verdict"] not in FINDINGS:
            raise ValueError(f"Use one of {FINDINGS} for {key}")
        text(result, "evidence")
    for k in RATINGS:
        if type(vote[k]) is not int or not 1 <= vote[k] <= 5:
            raise ValueError(f"Rate {k} from 1 to 5")
    text(vote, "reason")
    route(vote["inputs"])
    gaps = vote["departures"]
    if not isinstance(gaps, list) or any(not isinstance(g, str) or not g.strip() for g in gaps):
        raise ValueError("Give additional departures as a list of descriptions")


def ballot(folder, judge, games):
    path = folder / judge
    if read(path / "order.json") != [public(game, judge) for game in games]:
        raise ValueError(f"Changed judging packet for {judge}")
    votes = read(path / "ballot.json")
    exact(votes, [game["codes"][judge] for game in games], "ballot")
    for game in games:
        code = game["codes"][judge]
        if digest(cartridge(path / (code + ".gbc"))) != game["sha256"]:
            raise ValueError(f"Changed ROM {code}")
        validate_vote(votes[code], game["case"])
    return votes


def evaluate(game, votes):
    counts = Counter()
    gaps = []
    for judge, vote in votes.items():
        for key, finding in vote["findings"].items():
            verdict = finding["verdict"]
            counts[verdict] += 1
            if verdict != "met":
                gaps.append(f"{judge} {key} {verdict}")
        gaps.extend(f"{judge} {item}" for item in vote["departures"])
    gaps.extend(f"{loss['cause']} {loss['detail']}" for loss in game["compromises"])
    return {
        "sha256": game["sha256"],
        "counts": {k: counts[k] for k in FINDINGS},
        "gaps": gaps,
        "compromises": game["compromises"],
        "votes": votes,
    }


def qualification(arms, measured):
    """No aggregate performance result can compensate for a lost behavior or a paired decline."""
    candidate = arms["candidate"]
    blockers = [f"{case} {gap}" for case, game in candidate.items() for gap in game["gaps"]]
    fidelity = not blockers
    totals = {}
    if "baseline" not in arms:
        blockers.append("No matched baseline")
    else:
        for case, new in candidate.items():
            previous = arms["baseline"][case]
            for judge in JUDGES:
                before, after = previous["votes"][judge], new["votes"][judge]
                for key in RATINGS:
                    if after[key] < before[key]:
                        blockers.append(f"{case} {judge} lower {key}")
        for field in COSTS:
            if not all(field in measured.get(game["sha256"], {}) for games in arms.values() for game in games.values()):
                blockers.append(f"Missing matched {field}")
                continue
            cost = {arm: sum(measured[g["sha256"]][field] for g in games.values()) for arm, games in arms.items()}
            totals[field] = cost
            if cost["candidate"] >= cost["baseline"]:
                blockers.append(f"No saving in {field}")
    return dict(fidelity=fidelity, totals=totals, qualifies=not blockers, blockers=blockers)


def score(folder: Path) -> dict:
    key = read(folder / "key.json")
    validate_key(key)
    games = key["games"]
    ballots = {j: ballot(folder, j, order) for j, order in zip(JUDGES, (games, games[::-1]), strict=True)}
    arms = {arm: {} for arm in key["builds"]}
    for game in games:
        votes = {j: ballots[j][game["codes"][j]] for j in JUDGES}
        arms[game["arm"]][game["case"]] = evaluate(game, votes)
    measured = metrics(folder / "measurements.json", games)
    result = qualification(arms, measured)
    return dict(**result, builds=key["builds"], arms=arms, measurements=measured)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("briefs")
    pack = commands.add_parser("prepare")
    pack.add_argument("manifest", type=Path)
    pack.add_argument("folder", type=Path)
    pack.add_argument("--baseline", type=Path)
    for name in ("score", "gate"):
        commands.add_parser(name).add_argument("folder", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "briefs":
            print(json.dumps({k: dict(request=r, criteria=c) for k, (r, c) in CASES.items()}, indent=2))
        elif args.command == "prepare":
            prepare(args.manifest, args.folder, args.baseline)
        else:
            report = score(args.folder)
            print(json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False))
            if args.command == "gate" and not report["qualifies"]:
                raise SystemExit(1)
    except (ValueError, TypeError, OSError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
