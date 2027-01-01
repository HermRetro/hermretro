import { coordinateChecks } from "./c-coordinates.js";
import { registerChecks, splitPlaneChecks } from "./c-hardware.js";
import { customBakedUnit } from "./c-units.js";

const C_FILE = /\.(?:h|c)$/;
const SOURCE = /^#line 1 "(assets\/(?:plugins|art)\/[^"]+\.[ch])"$/;
const WRAPPER = /^src\/baked\/(?:plugin_\w+|game_helper_\d+|art|game_callbacks)\.[ch]$/;

// Strip comments and quoted literals without changing line numbers. Keep
// each regular expression local to a single bounded source line.
function codeLines(lines, inspect) {
  let block = false;
  for (const [i, line] of lines.entries()) {
    let quote = "";
    let code = "";
    for (let at = 0; at < line.length; ++at) {
      const c = line[at],
        next = line[at + 1];
      if (block) {
        if (c === "*" && next === "/") {
          block = false;
          ++at;
        }
      } else if (quote) {
        if (c === "\\") ++at;
        else if (c === quote) quote = "";
      } else if (c === "'" || c === '"') {
        quote = c;
        code += " ";
      } else if (c === "/" && next === "/") break;
      else if (c === "/" && next === "*") {
        block = true;
        ++at;
        code += " ";
      } else if (code.length < 1024) code += c;
    }
    inspect(code, i + 1);
  }
}

// Recognize the atlas exporter by its two arrays and the matching map load.
// Bare C can use any other layout or name. Never infer exports from a filename.
function atlasTables(resourcePath, atlasExports) {
  const arrays = new Set();
  let drawing;
  return (text) => {
    const array = /^const unsigned char ([A-Za-z_]\w{0,95}_(?:ids|attrs))\[\] = \{/.exec(text);
    if (array) arrays.add(array[1]);
    if (text.startsWith("void draw_")) drawing = /^void draw_(\w+)\(void\) \{$/.exec(text)?.[1];
    if (text.startsWith("}")) drawing = undefined;
    if (!drawing) return;
    const load = /^\s*set_bkg_tiles\(0, 0, (\d{1,2}), (\d{1,2}), (\w+)_ids\);/.exec(text);
    if (!load || load[3] !== drawing) return;
    const [, width, height, name] = load;
    if (!arrays.has(name + "_ids") || !arrays.has(name + "_attrs")) return;
    atlasExports.set(name, atlasExports.has(name) ? null : { resourcePath, width, height });
  };
}

export function nativeAdvice(resourcePath, source, atlasExports) {
  const warnings = [];
  function warn(line, code, problem, suggestedAction) {
    if (warnings.length >= 8) return;
    warnings.push({
      severity: "warning",
      code,
      resourcePath,
      line,
      message: resourcePath + ":" + line + ": " + problem,
      suggestedAction,
    });
  }
  const lines = source.split(/\r?\n/);
  if (resourcePath.endsWith(".py")) splitPlaneChecks(lines, warn);
  else {
    const coordinates = coordinateChecks(warn);
    const registers = registerChecks(warn);
    const atlas = atlasExports && source.includes("set_bkg_tiles(") && atlasTables(resourcePath, atlasExports);
    codeLines(lines, (text, line) => {
      coordinates(text, line);
      registers(text, line);
      if (atlas) atlas(text);
    });
  }
  return warnings;
}

function candidate(name, units) {
  if (name.startsWith("assets/art/")) return name.endsWith(".py") && !name.startsWith("assets/art/hermretro/");
  if (!name.startsWith("src/") || !C_FILE.test(name)) return false;
  if (units && name.endsWith(".c") && !units.has(name)) return false;
  return !name.startsWith("src/baked/") || customBakedUnit(name) || WRAPPER.test(name);
}

// Inspect the bytes already being staged, including cached units. Translate
// #line from generated wrappers only to known source paths. Never open it.
export function nativeAudit(listed, selected) {
  const paths = new Set(listed.map((file) => file.name));
  const units = Array.isArray(selected) ? new Set(selected) : undefined;
  const messages = new Map();
  const atlasExports = new Map();
  return {
    atlasExports,
    stage(name, bytes) {
      if (bytes.length > 1024 * 1024 || !candidate(name, units)) return;
      let text = bytes.toString("utf8");
      let source = name;
      if (WRAPPER.test(name)) {
        const lines = text.split(/\r?\n/, 32);
        const i = lines.findIndex((line) => SOURCE.test(line));
        if (i >= 0) {
          const original = SOURCE.exec(lines[i])[1];
          if (paths.has(original)) {
            text = text
              .split(/\r?\n/)
              .slice(i + 1)
              .join("\n");
            source = original;
          }
        }
      }
      const warnings = nativeAdvice(source, text, atlasExports);
      if (warnings.length) messages.set(name, warnings);
    },
    report() {
      return [...messages.keys()]
        .sort()
        .flatMap((name) => messages.get(name))
        .slice(0, 16);
    },
  };
}
