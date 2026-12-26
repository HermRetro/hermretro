import { createHash } from "node:crypto";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { readRegularBytes } from "./build-paths.js";
import { sha256Hex } from "../shared/bytes.js";
import { dependencyFiles } from "./c-dependencies.js";
import { compileArguments, debugArguments } from "./c-game-settings.js";

// Worker-local only. Never accept compiled files, dependency lists or a previous
// verdict from a project. Recheck dependencies, relink and check the cartridge
// and memory layout on every build, even if every compilation was reused.
const LIMIT = 24 * 1024 * 1024;
const ENTRY_LIMIT = 2 * 1024 * 1024;
const entries = new Map();
let used = 0;

function remember(key, item) {
  used -= entries.get(key)?.bytes ?? 0;
  entries.delete(key);
  entries.set(key, item);
  used += item.bytes;
  while (used > LIMIT || entries.size > 512) {
    const oldest = entries.keys().next().value;
    used -= entries.get(oldest).bytes;
    entries.delete(oldest);
  }
}

const slashed = (name) => name.split(path.sep).join("/");
const volatile = (text) => /__(?:TIME__|DATE__|TIMESTAMP__|has_include)/.test(text.replace(/\\\r?\n/g, ""));

// A new header can shadow a previous dependency. Include names as well as the
// bytes of the compiler and headers. The linker and libraries run fresh.
async function toolchain(gbdk) {
  const digest = createHash("sha256").update(gbdk);
  let remaining = 64 * 1024 * 1024;
  let count = 0;
  async function visit(dir) {
    const entries = await readdir(path.join(gbdk, dir), { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (++count > 1024) throw new Error("Large toolchain");
      const name = path.join(dir, entry.name);
      if (entry.isDirectory()) await visit(name);
      else {
        const bytes = await readRegularBytes(path.join(gbdk, name), remaining, name);
        if (dir !== "bin" && volatile(bytes.toString("latin1"))) throw new Error("Variable preprocessor input");
        remaining -= bytes.length;
        digest.update(name).update("\0").update(sha256Hex(bytes));
      }
    }
  }
  await visit("bin");
  await visit("include");
  return digest.digest("hex");
}

function objectFiles(object) {
  const stem = object.slice(0, -2);
  return [object, stem + ".asm", stem + ".d"];
}

export async function compilationCache(roots, files, settings) {
  const { staging, gbdk } = roots;
  const byPath = new Map(files.map((file) => [file.path, file.sha256]));
  const reused = new Map();
  const stats = { reused: 0, compiled: 0 };
  let identity;
  try {
    // Adding a generated data bank must not invalidate the runtime. Its
    // translation unit still has its own content hash and is linked afresh.
    // Below we exclude units that could reach another .c through #include.
    const names = [...byPath.keys()].filter((name) => !/^src\/baked\/(?:art|music)_\w+\.c$/.test(name));
    identity = sha256Hex(JSON.stringify([path.dirname(staging), settings, names, await toolchain(gbdk)]));
  } catch {
    // A nonstandard installation must still build normally.
  }
  const keyFor = (source, object) =>
    sha256Hex(
      JSON.stringify([identity, compileArguments(source, object, false, true), debugArguments(source, object, true)]),
    );
  const read = (name) => readRegularBytes(path.join(staging, name), ENTRY_LIMIT, name, { singleLink: true });

  async function restore(source, object) {
    const key = keyFor(source, object);
    const hit = identity && entries.get(key);
    if (!hit || hit.depends.some(([name, sha]) => byPath.get(name) !== sha)) {
      stats.compiled++;
      return false;
    }
    // The builder has just made these directories. Never follow or overwrite
    // something supplied by a caller in place of an object.
    for (const [i, name] of objectFiles(object).entries()) {
      await writeFile(path.join(staging, name), hit.files[i], { flag: "wx" });
    }
    remember(key, hit);
    reused.set(source, hit);
    stats.reused++;
    return { ok: true, exitCode: 0, ...hit.output };
  }

  const stable = new Map();
  async function save(source, object, outcome, analysis) {
    if (!identity || reused.has(source) || !source.endsWith(".c")) return;
    if (!outcome?.ok || outcome.cleanupWarning) return;
    // Keep checked warnings in command order and charge them to each build's
    // output budget. Never replay a path from an earlier staging directory.
    const output = { stdout: outcome.stdout ?? "", stderr: outcome.stderr ?? "" };
    if (Object.values(output).some((text) => text.includes(staging) || volatile(text))) return;
    const files = await Promise.all(objectFiles(object).map(read));
    const [code, assembly, list] = files;
    if (!code.length || !assembly.length || !list.length) return;
    // Assembler imports are not in the preprocessor list.
    if (/\.(?:incbin|include)\b/i.test(assembly.toString("latin1"))) return;
    const depends = new Map();
    for (const file of dependencyFiles(list.toString("utf8"))) {
      const resolved = path.resolve(staging, file);
      // A new bank can shadow a previously included C file, including one
      // from a toolchain. Keep all such cases out of the cache.
      if (/\.c$/i.test(resolved) && resolved !== path.resolve(staging, source)) return;
      if (resolved.startsWith(path.join(gbdk, "include") + path.sep)) continue;
      const name = slashed(path.relative(staging, resolved));
      if (!byPath.has(name)) return;
      if (!stable.has(name)) stable.set(name, !volatile((await read(name)).toString("latin1")));
      if (!stable.get(name)) return;
      depends.set(name, byPath.get(name));
    }
    if (!depends.has(source)) return;
    const item = { files, depends: [...depends], analysis, output };
    const bytes =
      files.reduce((n, buffer) => n + buffer.length, 0) +
      Buffer.byteLength(JSON.stringify([item.depends, analysis, output]));
    if (bytes <= ENTRY_LIMIT) remember(keyFor(source, object), { ...item, bytes });
  }

  async function commit(sources, objects, { outcomes, analysis }) {
    for (const [i, source] of sources.entries()) {
      try {
        await save(source, objects[i], outcomes[i], analysis[i]);
      } catch {
        // Optional. Missing or unusually large artifacts cost a recompile.
      }
    }
  }
  return { restore, commit, stats, analysis: (source) => reused.get(source)?.analysis };
}
