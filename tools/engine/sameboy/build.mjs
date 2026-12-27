// Use the production staging, compiler, linker and cartridge checks on each fixture.
import path from "node:path";
import { buildCGame } from "../../../engine/src/build/c-build.js";

const [, , toolchainRoot, ...roots] = process.argv;
for (const projectRoot of roots) {
  const project = { projectRoot, projectPath: path.join(projectRoot, "gbdk.json"), format: "c" };
  const { result } = await buildCGame(project, { toolchainRoot, runtimeVersion: 2 });
  if (!result.success) throw new Error(JSON.stringify(result.diagnostics ?? result.stderr));
}
