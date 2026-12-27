"""Map a package's private C and header files into project-local translation units."""

import re

from .contract import TYPES, ident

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
    for hook in package.hooks:
        pattern = r"\bHR\(\s*" + hook + r"\s*\)\s*\(\s*void\s*\)\s*BANKED"
        if not re.search(pattern, sources.get("plugin.c", "")):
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
            for field, kind in package.state.items():
                lines.append(f"{TYPES[kind]} {package.prefix}{field};")
        lines.append(f'#line 1 "{folder.as_posix()}/{name}"')
        lines.append(INCLUDE.sub(local_header, code.rstrip()))
        outputs[paths[name]] = "\n".join(lines) + "\n"
    return outputs
