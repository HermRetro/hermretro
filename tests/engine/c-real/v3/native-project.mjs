/** Supply the same distributed GB Studio project to the native build and the V3 converter. */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { temporaryFolder } from "../../c-game-fixture.mjs";
import { fileURLToPath } from "node:url";
import { buildRom } from "../../../../engine/src/build/build.js";
import { parseNoiDefinitions } from "../../../../engine/src/debug/debug-symbols.js";
import { paths } from "./fixture.mjs";

export async function starter(t) {
  const project = path.join(await temporaryFolder(t, "v3-studio-"), "native");
  await cp(new URL("../../../../engine/examples/starter/", import.meta.url), project, { recursive: true });
  return project;
}

export async function modify(project, file, change) {
  const target = path.join(project, file);
  const source = JSON.parse(await readFile(target, "utf8"));
  change(source);
  await writeFile(target, JSON.stringify(source));
}

export async function add(project, file, data) {
  const target = path.join(project, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, typeof data === "string" || ArrayBuffer.isView(data) ? data : JSON.stringify(data));
}

export async function archive(project) {
  const destination = path.join(path.dirname(project), "source.zip");
  const names = ["project.gbsproj", "project", "assets", "plugins"];
  await promisify(execFile)(paths.emulatorPython, ["-B", "-m", "zipfile", "-c", destination, ...names], {
    cwd: project,
    timeout: 30000,
  });
  return { "assets/source.zip": await readFile(destination) };
}

export const samplePosition = `g.state(samplex=0,sampley=0)
g.native("samplex=hero.x*32+hero.xs*2+gs_half_x;sampley=hero.y*32+hero.ys*2+gs_half_y;",phase="after_collision")`;

export async function controller(t, style, values, setup) {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.type = style;
    if (style === "PLATFORM") scene.collisions = "00c8+0fa0+";
    setup?.(scene);
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues = Object.entries(values).map(([id, value]) => ({ id, value }));
  });
  return project;
}

/** A visible test actor with optional distinct frames and named script variables. */
export async function bell(t, fields, placement, frames = 1) {
  const project = await starter(t);
  let spriteSheetId;
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = fields.map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
  });
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    spriteSheetId = sheet.id;
    if (frames > 1) {
      const idle = sheet.states[0].animations[0];
      const tile = idle.frames[0].tiles[0];
      idle.frames = Array.from({ length: frames }, (_, i) => ({
        id: "step" + i,
        tiles: [{ ...tile, id: "piece" + i, x: 2 * i }],
      }));
    }
  });
  await add(project, "project/scenes/start/actors/bell.gbsres", {
    _resourceType: "actor",
    _index: 0,
    name: "Bell",
    id: "bell",
    symbol: "actor_bell",
    spriteSheetId,
    x: 9,
    y: 10,
    direction: "down",
    animSpeed: 15,
    moveSpeed: 1,
    ...placement,
  });
  return { project, spriteSheetId };
}

export async function nativeBuild(project) {
  const native = await buildRom({
    projectRoot: project,
    projectPath: "project.gbsproj",
    captureDebugArtifacts: true,
    toolchainRoot: process.env.GB_STUDIO_TOOLCHAIN_ROOT,
  });
  assert.equal(native.success, true, native.stderr?.slice(-900));
  const defs = parseNoiDefinitions(await readFile(native.debugArtifacts.noiPath, "utf8"));
  return { rom: native.outputPath, defs };
}

/** Sample completed input updates on both builds, independently of vblank timing. */
export async function compareInputs(project, build, mode) {
  const { rom, defs } = await nativeBuild(project);
  function ram(field) {
    const value = defs.get(field);
    assert.ok(value >= 0xc000 && value < 0xe000, field);
    return value;
  }
  // In Studio 4.3.2 the player is actors[0]. Its flags byte precedes pos.x and pos.y.
  const addresses = [ram("_actors") + 1, ram("_actors") + 3];
  if (!["shooter", "pointer", "grid", "path"].includes(mode) && !mode.endsWith("-jump") && !mode.endsWith("-dash")) {
    if (mode.startsWith("adventure")) addresses.push(ram("_adv_vel_x"), ram("_adv_vel_y"));
    else if (mode.startsWith("air-")) addresses.push(ram("_plat_vel_x"), ram("_plat_vel_y"));
    else addresses.push(ram("_plat_vel_x"), ram("_plat_run_stage"));
  }
  const probe = fileURLToPath(new URL("./studio_steering.py", import.meta.url));
  const entry = defs.get("_input_update");
  assert.ok(entry > 0 && entry < 0x4000);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", probe, mode, rom, build.rom.path, ...[...addresses, entry, ram("_frame_joy")].map(String)],
    {
      timeout: 30000,
    },
  );
}

export async function compare(project, build, ...fields) {
  const { rom, defs } = await nativeBuild(project);
  const address = defs.get("_script_memory");
  assert.ok(address >= 0xc000 && address < 0xdfff);
  const probe = fileURLToPath(new URL("./studio_compare.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, String(address), build.rom.path, ...fields], {
    timeout: 30000,
  });
}
