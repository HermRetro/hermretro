// Supply exactly the same project to GB Studio and the V3 importer.
import { cp, writeFile } from "node:fs/promises";
import path from "node:path";
import { archive, modify, nativeBuild } from "../../../tests/engine/c-real/v3/native-project.mjs";

const root = process.argv[2];
const project = path.join(root, "reference");
await cp(new URL("../../../engine/examples/starter/", import.meta.url), project, { recursive: true });
await modify(project, "project/variables.gbsres", (row) => {
  row.variables = ["first", "second", "result1", "unused", "result2", "returned"].map((name, id) => ({
    id: String(id),
    symbol: "var_" + name,
    name,
  }));
});

let next = 0;
function event(key, args = {}, list) {
  return { id: "wire" + next++, command: "EVENT_" + key, args, children: list ? { true: list } : {} };
}
function endpoint(input, role, first, second) {
  return event("SET_INPUT_SCRIPT", { input: [input], override: true }, [
    event("SET_VALUE", { variable: "0", value: { type: "number", value: first } }),
    event("SET_VALUE", { variable: "1", value: { type: "number", value: second } }),
    event("LINK_" + role),
    event("LINK_TRANSFER", { sendVariable: "0", receiveVariable: "2", size: 2 }),
    event("LINK_CLOSE"),
    // Variable 3 is unused. GB Studio allocates 2 and 4 adjacently.
    event("SET_VALUE", { variable: "5", value: { type: "variable", value: "4" } }),
    event("INC_VALUE", { variable: "4" }),
  ]);
}

await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
  scene.script = [endpoint("a", "JOIN", 16952, -471), endpoint("b", "HOST", -385, 100)];
});
await archive(project);
const { rom, defs } = await nativeBuild(project);
await writeFile(path.join(root, "native.json"), JSON.stringify({ rom, memory: defs.get("_script_memory") }));
