/** Supply the same distributed GB Studio project to the native build and the V3 converter. */
import { execFile } from "node:child_process";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { temporaryFolder } from "../../c-game-fixture.mjs";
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
  await writeFile(target, typeof data === "string" ? data : JSON.stringify(data));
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
