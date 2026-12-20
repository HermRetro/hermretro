"""The sandbox's states, one file each: `tools/dev/studio/states/NAME.json`.

    {"shows": "three builds: an art edit and a failed build last",
     "from": "first-build", "saved": true,
     "steps": ["say Make the robot brighter. --timeout 900", "wait A brighter robot"],
     "check": "benchmark",
     "remove": ["profiles/hermretro"], "write": {"hermretro/library/games.json": "{"},
     "scripts": [{"match": "make the robot brighter", "steps": [...]}]}

`shows` is the line `studio status` prints. `from` is the saved state it starts from (without it: a new sandbox).
`steps` are `ui run` lines, text first and options last. A `saved` state is kept as a snapshot; the others are
played each time they are asked for. `check` names a check run before the save. `remove` and `write` change the `from` state's Hermes home before the sandbox starts on it: paths inside that home,
what to take away and the new text of files that are there. `parts` holds named lists of steps that a script's `steps`
may name as strings to reuse them. A step like {"projectArt": ["pond.png"]} after project creation
installs PNGs from states/art using a helper inside that project. `scripts` are what the scripted model answers (their form: script_model.py).

The model answers a message with the first script whose `match` it holds, from any file, so the text a state's
steps send may hold only the `match` of its own scripts (`foreign`, which the commands check each step's text
with): what replays a state is then in its own file, and in its stamp.
"""

from __future__ import annotations

import base64
import copy
import json
import re
from pathlib import Path

FOLDER = Path(__file__).resolve().parent / "states"
NAME = re.compile(r"[a-z0-9][a-z0-9-]{0,40}")
KEYS = {
    "shows": str,
    "from": str,
    "saved": bool,
    "steps": list,
    "check": str,
    "remove": list,
    "write": dict,
    "parts": dict,
    "scripts": list,
}
ART = re.compile(r"\{ART\}/([\w.-]+)")


class StateError(Exception):
    pass


def read(folder: Path = FOLDER) -> dict[str, dict]:
    """Every state by name, checked: a file that is wrong names itself."""
    states = {path.stem: one(path) for path in sorted(folder.glob("*.json"))}
    for name, state in states.items():
        problem = misplaced(states, name) or missing_art(folder, state)
        if problem:
            raise StateError(f"{folder / state['file']}: {problem}")
    return states


def one(path: Path) -> dict:
    try:
        state = json.loads(path.read_text(encoding="utf-8"))
    except ValueError as error:
        raise StateError(f"{path}: {error}") from error
    problem = misshapen(path.stem, state)
    if problem:
        raise StateError(f"{path}: {problem}")
    parts = state.pop("parts", {})
    for script in state.get("scripts", []):
        expanded = []
        for item in script["steps"]:
            for step in parts[item] if isinstance(item, str) else [item]:
                if "projectArt" in step:
                    previous = expanded[-1].get("call", []) if expanded else []
                    if [call.get("tool") for call in previous] != ["chromatic_project_create"]:
                        raise StateError(f"{path}: projectArt must follow project creation")
                    expanded.extend(project_art(path, step["projectArt"]))
                else:
                    expanded.append(copy.deepcopy(step))
        script["steps"] = expanded
    return {"saved": False, "steps": [], "remove": [], "write": {}, "scripts": [], **state, "file": path.name}


def project_art(path: Path, names: list) -> list[dict]:
    """Embed the fixtures in the replay recipe. The offline helper only writes project-relative paths."""
    if not isinstance(names, list) or not names:
        raise StateError(f"{path}: projectArt needs a list of PNG names")
    lines = ["from base64 import b64decode", "from pathlib import Path", ""]
    for name in names:
        if not isinstance(name, str) or not re.fullmatch(r"[\w-]+\.png", name):
            raise StateError(f"{path}: invalid projectArt name {name!r}")
        image = path.parent / "art" / name
        if image.is_symlink() or not image.is_file():
            raise StateError(f"{path}: missing or linked projectArt file {image}")
        data = base64.b64encode(image.read_bytes()).decode("ascii")
        lines.append(f"Path('art/{name}').write_bytes(b64decode('{data}', validate=True))")
    script = "art/demo.py"
    args = {"path": f"{{PROJECT}}/{script}", "content": "\n".join(lines) + "\n"}
    return [
        {"call": [{"tool": "write_file", "args": args}]},
        {"call": [{"tool": "chromatic_project_script", "args": {"script": script}}]},
    ]


def misshapen(name: str, state) -> str | None:
    if not NAME.fullmatch(name):
        return "a state's name is lowercase letters, digits and dashes"
    if not isinstance(state, dict) or not isinstance(state.get("shows"), str):
        return "a state is an object with `shows`, the line that says what it shows"
    for key, value in state.items():
        if not isinstance(value, KEYS.get(key, ())):
            return f"`{key}` is not a key of a state, or holds the wrong kind of value"
    if not all(isinstance(step, str) for step in state.get("steps", [])):
        return "each of `steps` is a `ui run` line"
    parts = state.get("parts", {})
    for part_name, part_steps in parts.items():
        if not (
            isinstance(part_name, str)
            and part_name
            and isinstance(part_steps, list)
            and all(isinstance(step, dict) for step in part_steps)
        ):
            return f"the part {part_name!r} is not a list of steps"
        statuses = [step["status"] for step in part_steps if "status" in step]
        if not all(type(status) is int and 400 <= status <= 599 for status in statuses):
            return f"a `status` of the part {part_name!r} is not an HTTP error's, 400 to 599"
    for script in state.get("scripts", []):
        if not (isinstance(script, dict) and script.get("match") and isinstance(script["match"], str)):
            return "each of `scripts` has `match`, the words that start it"
        if not (
            isinstance(script.get("steps"), list) and all(isinstance(step, (dict, str)) for step in script["steps"])
        ):
            return f"the script {script['match']!r} has no `steps`"
        for step in script["steps"]:
            if isinstance(step, str) and step not in parts:
                return f"the script {script['match']!r} names unknown part {step!r}"
        statuses = [step["status"] for step in script["steps"] if isinstance(step, dict) and "status" in step]
        if not all(type(status) is int and 400 <= status <= 599 for status in statuses):
            return f"a `status` of the script {script['match']!r} is not an HTTP error's, 400 to 599"
    if not state.get("saved") and "from" not in state:
        return "a state that is not saved starts `from` one that is"
    paths = [*state.get("remove", []), *state.get("write", {})]
    if paths and "from" not in state:
        return "`remove` and `write` change the home of the state it starts `from`"
    for path in paths:
        if not isinstance(path, str) or not inside(path):
            return f"{path!r} is not a path inside the Hermes home: relative and plain, as `profiles/hermretro` is"
    if not all(isinstance(text, str) for text in state.get("write", {}).values()):
        return "each of `write` is a path and the text to write there"
    return None


def inside(path: str) -> bool:
    """One spelling for one place: no `.`, `..`, doubled or trailing slash, so two paths never name one file."""
    parts = path.split("/")
    return not {"", ".", ".."} & set(parts) and "\\" not in path


def misplaced(states: dict[str, dict], name: str) -> str | None:
    seen = [name]
    while "from" in states[seen[-1]]:
        parent = states[seen[-1]]["from"]
        if not states.get(parent, {}).get("saved"):
            return f"`from` names {parent!r}, which is not a saved state"
        if parent in seen:
            return f"its `from` chain comes back to itself ({' from '.join([*seen, parent])})"
        seen.append(parent)
    return None


def foreign(states: dict[str, dict], name: str, sent: str) -> str | None:
    """Whether text the state ``name`` sends would be answered by another state's script, as the model matches."""
    for other, state in states.items():
        for script in state["scripts"]:
            if other != name and script["match"].lower() in sent.lower():
                return f"{sent!r} holds {script['match']!r}, the match of a script in {state['file']}: a state's steps reach only its own scripts"
    return None


def art(state: dict) -> list[str]:
    return sorted(set(ART.findall(json.dumps(state["scripts"]))))


def missing_art(folder: Path, state: dict) -> str | None:
    gone = [name for name in art(state) if not (folder / "art" / name).is_file()]
    return f"its scripts name art that is not in {folder / 'art'}: {', '.join(gone)}" if gone else None


def recipe(states: dict[str, dict], name: str, folder: Path = FOLDER) -> bytes:
    """What replaying a state depends on in its own file: not `shows`, and of the art only what its scripts name."""
    state = states[name]
    replayed = [
        state.get("from"),
        state["steps"],
        state.get("check"),
        state["remove"],
        state["write"],
        state["scripts"],
    ]
    told = json.dumps(replayed, sort_keys=True)
    return told.encode() + b"".join(file.encode() + b"\0" + (folder / "art" / file).read_bytes() for file in art(state))


def scripts(states: dict[str, dict]) -> list[dict]:
    return [{**script, "file": state["file"]} for state in states.values() for script in state["scripts"]]
