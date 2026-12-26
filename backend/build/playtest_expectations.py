"""Validate replay criteria before binding any checks to a recording."""

import re

FRAMES = ("match", "ignore")
MAX_VARIABLES = 8
MAX_NAME = 256
AUDIO_CHANNELS = ("pulse1", "pulse2", "wave", "noise")
MAX_AUDIO_FRAMES = 120
C_EXPECT = 'C games have no scenes. Use expect {"variables":{"hp":3}} or expect {"frames":"match"}.'
C_TYPES = {"u8": (0, 255), "i8": (-128, 127), "u16": (0, 65535), "i16": (-32768, 32767)}
C_NAME = r"[a-zA-Z_]\w*"
C_TYPE = r"(?::([ui](?:8|16)))?"
C_GLOBAL = re.compile(rf"({C_NAME}){C_TYPE}", re.ASCII)
C_SELECTOR = re.compile(rf"({C_NAME}(?:\.{C_NAME}|\[\d{{1,5}}\])*){C_TYPE}", re.ASCII)


def _c_variables(variables, problems, compiled_types):
    seen = set()
    pattern = C_SELECTOR if compiled_types else C_GLOBAL
    for name, value in variables.items():
        match = pattern.fullmatch(name.strip())
        if not match or match[1] in seen:
            problems.append(
                "Name each C variable once, e.g. hp, hero.x or actors[2].state."
                if compiled_types
                else "Name each C global once, e.g. hp (u8), speed:i8, score:u16 or x:i16."
            )
            return
        seen.add(match[1])
        if compiled_types and not match[2]:
            # Replay checks the range against the compiled symbol in the ROM being tested.
            continue
        low, high = C_TYPES[match[2] or "u8"]
        if not low <= value <= high:
            problems.append(f"{name} expects {low} to {high}. Specify the C type, e.g. score:u16.")


def _audio(value, problems):
    if not isinstance(value, dict) or set(value) - {"frames", "minFrames", "channel"}:
        problems.append("expect.audio takes frames, optional minFrames and channel.")
        return
    frames, minimum = value.get("frames"), value.get("minFrames", 1)
    if type(frames) is not int or type(minimum) is not int or not 1 <= minimum <= frames <= MAX_AUDIO_FRAMES:
        problems.append(f"Use whole numbers 1 <= minFrames <= frames <= {MAX_AUDIO_FRAMES} for expect.audio.")
    if "channel" in value and value["channel"] not in AUDIO_CHANNELS:
        problems.append(f"expect.audio.channel must be one of {', '.join(AUDIO_CHANNELS)}.")


def checked(expect, problems: list[str], in_c: bool, compiled_types: bool = False) -> dict:
    """``expect`` checked, with ``frames`` filled in: ``match`` unless a state or audio check decides instead."""
    if expect is None:
        expect = {}
    if not isinstance(expect, dict):
        problems.append("expect must be an object with frames, scene, variables or audio.")
        return {}
    if in_c and expect.get("scene") is not None:
        problems.append(C_EXPECT)
        return {}
    problems += [
        f"expect has unknown field {key!r}." for key in sorted(set(expect) - {"frames", "scene", "variables", "audio"})
    ]
    result: dict = {}
    if "audio" in expect:
        _audio(expect["audio"], problems)
        result["audio"] = expect["audio"]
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
                _c_variables(variables, problems, compiled_types)
            result["variables"] = {name.strip(): value for name, value in variables.items()}
        else:
            problems.append(
                f"expect.variables must map 1 to {MAX_VARIABLES} variable names to whole numbers (-32768 to 65535)."
            )
    frames = expect.get("frames", "ignore" if result else "match")
    if frames not in FRAMES:
        problems.append(f"expect.frames must be one of {', '.join(FRAMES)}.")
    elif frames == "ignore" and not result:
        checks = "variables" if in_c else "a scene, variables"
        problems.append(f"expect checks nothing: give {checks} or audio, or leave frames as match.")
    result["frames"] = frames
    return result
