import { mkdtemp, realpath, rm, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { EmulatorService } from "./emulator.js";

// A separate Python process keeps imports warm between edits. The worker
// reads the ROM into memory and creates a fresh, unrecorded PyBoy on every
// restart. Never put its temporary ROM or recording lease in the game.
export class RoutePlayer {
  #toolchainRoot;
  #workspace;
  #idle;
  #tail = Promise.resolve();
  #closed = false;

  constructor(toolchainRoot) {
    this.#toolchainRoot = toolchainRoot;
  }

  #enqueue(action) {
    const work = this.#tail.then(action);
    this.#tail = work.catch(() => {});
    return work;
  }

  play(bytes, action) {
    if (this.#closed) throw new Error("Route player is closing.");
    return this.#enqueue(async () => {
      clearTimeout(this.#idle);
      if (!this.#workspace) {
        const projectRoot = await mkdtemp(path.join(await realpath(tmpdir()), "hermretro-routes-"));
        try {
          const service = new EmulatorService({ projectRoot, toolchainRoot: this.#toolchainRoot });
          this.#workspace = { projectRoot, service };
        } catch (error) {
          await rm(projectRoot, { recursive: true, force: true });
          throw error;
        }
      }
      const { projectRoot, service } = this.#workspace;
      const file = path.join(projectRoot, "game.gbc");
      try {
        await writeFile(file, bytes, { flag: "wx" });
        const result = await action(service);
        await unlink(file);
        this.#idle = setTimeout(() => this.#enqueue(() => this.#release()), 90_000);
        this.#idle.unref();
        return result;
      } catch (error) {
        await this.#release();
        throw error;
      }
    });
  }

  async #release() {
    clearTimeout(this.#idle);
    const workspace = this.#workspace;
    this.#workspace = undefined;
    if (workspace) {
      try {
        await workspace.service.close();
      } finally {
        await rm(workspace.projectRoot, { recursive: true, force: true });
      }
    }
  }

  close() {
    this.#closed = true;
    return this.#enqueue(() => this.#release());
  }
}
