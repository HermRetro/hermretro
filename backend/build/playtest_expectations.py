"""Validate replay criteria before binding any checks to a recording."""

import re

FRAMES = ("match", "ignore")
MAX_VARIABLES = 8
MAX_NAME = 256
C_EXPECT = 'C games have no scenes. Use expect {"variables":{"hp":3}} or expect {"frames":"match"}.'
C_TYPES = {"u8": (0, 255), "i8": (-128, 127), "u16": (0, 65535), "i16": (-32768, 32767)}


def _c_variables(variables, problems):
    seen = set()
    for name, value in variables.items():
        match = re.fullmatch(r"([a-zA-Z_][a-zA-Z0-9_]*)(?::([ui](?:8|16)))?", name.strip())
        if not match or match[1] in seen:
            problems.append("Name each C global once, e.g. hp (u8), speed:i8, score:u16 or x:i16.")
            return
        seen.add(match[1])
        low, high = C_TYPES[match[2] or "u8"]
        if not low <= value <= high:
            problems.append(f"{name} expects {low} to {high}. Specify the C type, e.g. score:u16.")


def checked(expect, problems: list[str], in_c: bool) -> dict:
    """``expect`` checked, with ``frames`` filled in: ``match`` unless a scene or variables decide instead."""
    if expect is None:
        expect = {}
    if not isinstance(expect, dict):
        problems.append("expect must be an object with frames, scene or variables.")
        return {}
    if in_c and expect.get("scene") is not None:
        problems.append(C_EXPECT)
        return {}
    problems += [f"expect has unknown field {key!r}." for key in sorted(set(expect) - {"frames", "scene", "variables"})]
    result: dict = {}
    scene = expect.get("scene")
    if scene is not None:
        if isinstance(scene, str) and 0 < len(scene.strip()) <= MAX_NAME:
            result["scene"] = scene.strip()
        else:
            problems.append(
                f"expect.scene must be a scene symbol or a unique name (1 to {MAX_NAME} characters). "
                "Symbols take priority."
            )
    variables = expect.get("variables")
    if variables is not None:
        if (
            isinstance(variables, dict)
            and 0 < len(variables) <= MAX_VARIABLES
            and all(isinstance(name, str) and 0 < len(name.strip()) <= MAX_NAME for name in variables)
            and all(type(value) is int and -32768 <= value <= 65535 for value in variables.values())
        ):
            if in_c:
                _c_variables(variables, problems)
            result["variables"] = {name.strip(): value for name, value in variables.items()}
        else:
            problems.append(
                f"expect.variables must map 1 to {MAX_VARIABLES} variable names to whole numbers (-32768 to 65535)."
            )
    frames = expect.get("frames", "ignore" if scene is not None or variables is not None else "match")
    if frames not in FRAMES:
        problems.append(f"expect.frames must be one of {', '.join(FRAMES)}.")
    elif frames == "ignore" and scene is None and variables is None:
        problems.append("expect checks nothing: give a scene or variables, or leave frames as match.")
    result["frames"] = frames
    return result
