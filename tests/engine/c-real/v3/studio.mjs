import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { buildRom } from "../../../../engine/src/build/build.js";
import { parseNoiDefinitions } from "../../../../engine/src/debug/debug-symbols.js";
import { starter, modify, archive, add } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

const run = promisify(execFile);

function story(scene) {
  scene.script = [
    { id: "initial", command: "EVENT_SET_VALUE", args: { variable: "0", value: { type: "number", value: 7 } } },
    {
      id: "check",
      command: "EVENT_IF",
      args: {
        condition: { type: "eq", valueA: { type: "variable", value: "0" }, valueB: { type: "number", value: 7 } },
      },
      children: {
        true: [
          { id: "increase", command: "EVENT_INC_VALUE", args: { variable: "0" } },
          { id: "wait", command: "EVENT_WAIT", args: { units: "frames", frames: { type: "number", value: 3 } } },
          {
            id: "triple",
            command: "EVENT_VARIABLE_MATH",
            args: { vectorX: "0", operation: "mul", other: "val", value: 3 },
          },
        ],
        false: [{ id: "lost", command: "EVENT_SET_FALSE", args: { variable: "0" } }],
      },
    },
  ];
}

test(
  "the same Studio project runs through both compilers with matching script, sprite and movement",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    await modify(project, "project/scenes/start/scene.gbsres", story);
    await modify(project, "project/variables.gbsres", (source) => {
      source.variables = [{ id: "0", name: "Pears", symbol: "var_pears" }];
    });
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      Object.assign(sheet, { boundsX: 3, boundsY: 0, boundsWidth: 10, boundsHeight: 8 });
      sheet.states[0].animations[0].frames[0].tiles[0].flipX = true;
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
project=StudioProject("assets/source.zip")
assert project.report()["ready"],project.report()
g=project.game()
pears=project.name("variable","0")
g.check("story","-:35",hero={"x":75,"y":72},**{pears:24})
g.build()`,
      await archive(project),
    );
    const native = await buildRom({
      projectRoot: project,
      projectPath: "project.gbsproj",
      captureDebugArtifacts: true,
      toolchainRoot: process.env.GB_STUDIO_TOOLCHAIN_ROOT,
    });
    assert.equal(native.success, true, native.stderr?.slice(-900));
    const defs = parseNoiDefinitions(await readFile(native.debugArtifacts.noiPath, "utf8"));
    const address = defs.get("_script_memory");
    assert.ok(address >= 0xc000 && address < 0xdfff);
    const probe = fileURLToPath(new URL("./studio_compare.py", import.meta.url));
    await run(paths.emulatorPython, ["-B", probe, native.outputPath, String(address), build.rom.path], {
      timeout: 30000,
    });
  },
);
test("prefab overrides, GBVM, by-reference calls and a bound plugin event share fields", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = ["money", "badge", "copy"].map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { id: "init", command: "EVENT_GBVM_SCRIPT", args: { script: "VM_SET_CONST 0, 12" } },
      {
        id: "award",
        command: "EVENT_CALL_CUSTOM_EVENT",
        args: {
          customEventId: "award",
          "$variable[V0]$": { type: "variable", value: "0" },
          "$variable[V1]$": "0",
        },
      },
    ];
  });
  await add(project, "project/scripts/award.gbsres", {
    _resourceType: "script",
    id: "award",
    variables: {
      V0: { id: "V0", passByReference: true },
      V1: { id: "V1", passByReference: false },
    },
    script: [
      { id: "double", command: "EVENT_INC_VALUE", args: { variable: "V0" } },
      { id: "remember", command: "EVENT_SET_VALUE", args: { variable: "2", value: { type: "variable", value: "V1" } } },
    ],
  });
  await add(project, "project/prefabs/checkout.gbsres", {
    _resourceType: "triggerPrefab",
    id: "checkout",
    script: [{ id: "buy", command: "EVENT_BUY", args: { wallet: "0", price: 9 } }],
    leaveScript: [{ id: "badge", command: "EVENT_ADD_FLAGS", args: { variable: "1", flag3: true } }],
  });
  await add(project, "project/scenes/start/triggers/store.gbsres", {
    _resourceType: "trigger",
    id: "store",
    name: "Store",
    x: 11,
    y: 9,
    width: 1,
    height: 1,
    prefabId: "checkout",
    prefabScriptOverrides: { buy: { args: { price: 4 } } },
  });
  await add(project, "plugins/store/events/buy.js", "throw new Error('Never execute source plugins');");
  await compose(
    t,
    `from hermretro import StudioProject
path="assets/source.zip"
unbound=StudioProject(path).report()
assert not unbound["ready"] and "EVENT_BUY" in unbound["unsupported"][0]["reason"],unbound
p=StudioProject(path,extensions={"EVENT_BUY":("local.store:trade",{"cost":"price","cash":"field:wallet"})})
assert p.report()["ready"],p.report()
money,badge,copy=[p.name("variable",str(i)) for i in range(3)]
g=p.game()
g.test("checkout","-:26",sync=True).expect(**{money:13,badge:0,copy:12}).then(
    "right:3 -:20",**{money:9,badge:0}).then("left:3 -:20",**{money:9,badge:4},overflow=0)
g.build()`,
    {
      ...(await archive(project)),
      "assets/plugins/local.store/plugin.json": JSON.stringify({
        id: "local.store",
        api: 1,
        version: "1.0.0",
        events: { trade: ["cash:field", "cost:u8"] },
      }),
      "assets/plugins/local.store/src/plugin.c":
        "void HR(trade)(int16_t *cash, uint8_t cost) BANKED { *cash-=cost; }\n",
    },
  );
});
