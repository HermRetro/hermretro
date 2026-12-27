// Use the production staging, compiler, linker and cartridge checks on each fixture.
import path from "node:path";
import { buildCGame } from "../../../engine/src/build/c-build.js";

const [, , toolchainRoot, ...roots] = process.argv;
const runtimeVersion = roots[0] === "--v3" ? 3 : 2;
if (runtimeVersion === 3) roots.shift();
for (const projectRoot of roots) {
  const project = { projectRoot, projectPath: path.join(projectRoot, "gbdk.json"), format: "c" };
  const { result } = await buildCGame(project, { toolchainRoot, runtimeVersion });
  if (!result.success) throw new Error(JSON.stringify(result.diagnostics ?? result.stderr));
}
