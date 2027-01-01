"""Direct C dispatch and independent translation units for optional systems."""

from textwrap import indent

from ..timeline.states import state_header
from .contract import PHASES
from .flow import SIMULATION
from .plugin_sources import compile_sources, public_api
from .symbols import check_symbols


def module(code):
    return '#pragma bank 255\n#include "art.h"\n\n' + code.strip() + "\n"


def body(code):
    return indent("\n".join(line.rstrip() for line in code.strip().splitlines() if line.strip()), "    ")


def function(name, lines):
    return f"void {name}(void) BANKED {{\n{body(lines)}\n}}\n"


def header(declarations):
    return f"""#ifndef HR_COMPOSED_H
#define HR_COMPOSED_H
#include "core.h"
#include <string.h>

{declarations}

void hr_run(void) BANKED;
#endif
"""


def generate(game, plan, scene, art):
    declarations = []
    fields = [f"extern int16_t {name};" for name in game.fields]
    definitions = [f"int16_t {name} = {start};" for name, start in game.fields.items()]
    if game.flow.edge_count:
        definitions.append(f"uint8_t hr_edges[{game.flow.edge_count}];")
    files = {}
    exports = []
    for package in plan.packages.values():
        sources, api = compile_sources(package)
        files.update(sources)
        if api is not None:
            exports.append((package, api))
        declarations.append(package.declaration())
    for part in (scene, art):
        declarations.append(part.header)
        files.update(part.files)
    plugin_resets = [
        state.reset(package.prefix + name)
        for package in plan.packages.values()
        for name, state in package.state.items()
        if state.restart
    ]
    if game.retry_button and game.actors.player:
        raise ValueError("A player already supports restart. Remove g.retry() and use the player's restart option.")
    restart = game.retry_button or "contact" in plan.packages or plan.hooks["restart"] or game.code["restart"] or plugin_resets
    if restart:
        declarations.append("void hr_restart_fields(void) BANKED;")
    exposed = public_api(exports, files, declarations)
    if game.state_sets:
        declarations.append(state_header(game.state_sets))
    declarations.extend(game.headers)
    files["game_runtime.h"] = header("\n".join(declarations))
    check_symbols("\n".join([files["game_runtime.h"], *scene.public_headers, *exposed]), game.fields)
    files["game_fields.h"] = "#ifndef HR_FIELDS_H\n#define HR_FIELDS_H\n" + "\n".join(fields) + "\n#endif\n"
    files["art.h"] = '#include "game_runtime.h"\n#include "game_fields.h"\n'

    dispatch = game.flow.compile(plan)

    def run(phase):
        return "\n".join(
            filter(
                None,
                [
                    scene.before.get(phase, ""),
                    art.before.get(phase, ""),
                    dispatch[phase],
                    *game.code[phase],
                    scene.after.get(phase, ""),
                    art.after.get(phase, ""),
                ],
            )
        )

    phases = {phase: run(phase) for phase in PHASES}
    init = f"hr_begin({game.seed}u, {game.sprite_height});\n" + phases["init"]
    if game.sgb.enabled:
        init = "hr_sgb_boot();\n" + init
    if not scene.manages_entry:
        init += "\n" + phases["enter"]
    logic = "\n".join(phases[phase] for phase in SIMULATION)
    display = "\n".join(phases[phase] for phase in ("camera", "audio", "render"))
    loop = f"""
{init}
for (;;) {{
{indent(phases["input"], "    ")}
    if (hr_step_allowed()) {{
{indent(logic, "        ")}
        ++updates;
    }}
{indent(display, "    ")}
    hr_frame();
}}
"""
    events = ""
    if restart:
        reset = [f"{name} = {start};" for name, start in game.fields.items()]
        if game.actors.player:
            reset.append("abilities = HR_ABILITIES;")
        if game.flow.edge_count:
            reset.append("memset(hr_edges, 0, sizeof(hr_edges));")
        reset.extend(plugin_resets)
        reset.append(phases["restart"])
        events += function("hr_restart_fields", "\n".join(reset))
    for phase in ("enter", "leave", "save", "load"):
        if scene.manages_entry or phases[phase] or ("save" in plan.packages and phase in ("save", "load")):
            events += function("hr_" + phase, phases[phase])
    files.update(game.helper_files.values())
    helpers = [*game.functions]
    if scene.callbacks:
        # A normal C call into a private helper must execute in its own ROM
        # bank. Keep callbacks with those helpers and leave the page data out.
        callbacks = "\n".join(scene.callbacks)
        if helpers:
            files["game_callbacks.h"] = callbacks
            helpers.append('#include "game_callbacks.h"')
        else:
            files["game_callbacks.c"] = module(callbacks)
    files["art.c"] = module(
        "\n".join(definitions) + "\n" + "\n".join(helpers) + "\n" + events + function("hr_run", loop)
    )
    return files


class Output:
    def __init__(self):
        self.before = {}
        self.after = {}
        self.files = {}
        self.header = ""
        self.manages_entry = False
        self.public_headers = []
        self.snapshots = []
        self.callbacks = []

    def remember(self, size, *symbols):
        """Opt in gameplay data to rewind. No extra storage unless a game selects it."""
        self.snapshots.append((size, symbols))

    def actions(self, game, filename, code):
        """Keep handlers near any private helpers, otherwise let the linker place them independently."""
        if game.functions:
            self.callbacks.append(code)
        else:
            self.files[filename] = module(code)

    def public(self, name, code):
        self.header += f'\n#include "{name}"\n'
        self.files[name] = code + "\n"
        self.public_headers.append(code)


def array(name, values, kind="uint8_t", *, private=False):
    data = list(values) or [0]
    lines = [", ".join(map(str, data[i : i + 24])) for i in range(0, len(data), 24)]
    storage = "static " if private else ""
    return f"{storage}const {kind} {name}[] = {{\n    " + ",\n    ".join(lines) + "\n};\n"
