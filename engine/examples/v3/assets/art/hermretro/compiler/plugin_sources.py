"""Map a package's private C and header files into project-local translation units."""

import re

from ..events.signature import check_implementations
from .contract import HOOK, ident
from .symbols import public_names

INCLUDE = re.compile(r'^(\s*#\s*include\s+)"([A-Za-z0-9_]+\.h)"', re.MULTILINE)


def compile_sources(package):
    folder = package.folder / "src"
    sources = {}
    paths = {}
    for path in sorted(folder.glob("*")):
        if path.is_dir() or path.suffix not in (".c", ".h"):
            raise ValueError(f"{path}: use flat .c and .h files inside src, with data in assets")
        suffix = "impl" if path.name == "plugin.c" else "part_" + ident(path.stem)
        paths[path.name] = f"plugin_{package.prefix}{suffix}{path.suffix}"
        sources[path.name] = path.read_text(encoding="utf8")
    if package.state and "plugin.c" not in sources:
        sources["plugin.c"] = ""
        paths["plugin.c"] = f"plugin_{package.prefix}impl.c"
    implemented = set(HOOK.findall(sources.get("plugin.c", "")))
    check_implementations(package.events, sources.get("plugin.c", ""))
    for hook in package.hooks:
        if hook not in implemented:
            raise ValueError(f"{folder}/plugin.c: implement void HR({hook})(void) BANKED")

    def local_header(match):
        name = match.group(2)
        return f'{match.group(1)}"{paths.get(name, name)}"'

    outputs = {}
    for name, code in sources.items():
        lines = []
        if name.endswith(".c"):
            lines = [
                "#pragma bank 255",
                '#include "game_runtime.h"',
                f"#define HR(name) {package.prefix}##name",
            ]
        if name == "plugin.c":
            for field, state in package.state.items():
                lines.append(state.declaration(package.prefix + field))
        lines.append(f'#line 1 "{folder.as_posix()}/{name}"')
        lines.append(INCLUDE.sub(local_header, code.rstrip()))
        outputs[paths[name]] = "\n".join(lines) + "\n"
    api = package.meta.get("exports")
    if "exports" not in package.meta:
        return outputs, None
    if not isinstance(api, str) or api not in paths or not api.endswith(".h"):
        raise ValueError(f"{package.name}: exports must name a header in src, for example api.h")
    return outputs, paths[api]


def public_api(exports, files, declarations):
    """Expose opted-in header declarations to games and dependent packages."""
    owners = {}
    sources = []
    # The compiler emits one declaration per runtime function. Do not
    # silently coalesce two components that picked the same global name.
    generated = {}
    for name, kind in public_names("\n".join(declarations)):
        if kind == generated.get(name) == "function" and name.startswith("hr_"):
            raise ValueError(f"Two runtime components declare {name}. Give each function a distinct name.")
        generated[name] = kind
    for package, api in exports:
        # Match the HR macro when checking the names of public functions.
        header = re.sub(r"\bHR\(\s*(\w+)\s*\)", package.prefix + r"\1", files[api])
        for name, kind in public_names(header):
            if kind == generated.get(name) == "function" and name.startswith("hr_"):
                raise ValueError(
                    f"{package.name} exports runtime function {name}. Use HR({name[3:]}) for a package function."
                )
            if kind == generated.get(name) == "macro":
                raise ValueError(f"{package.name} redefines generated macro {name}. Use a distinct public name.")
            if owners.setdefault(name, package.name) != package.name:
                raise ValueError(
                    f"{owners[name]} and {package.name} both export {name}. Use HR(name) for package names."
                )
        sources.append(header)
        declarations.append(f'#define HR(name) {package.prefix}##name\n#include "{api}"\n#undef HR')
    return sources
