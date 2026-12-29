import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";
import { offlinePlayer } from "./web-player.mjs";

test(
  "a standalone web cartridge moves offline, saves and restores without a server",
  { skip, timeout: 60000 },
  async (t) => {
    const { root, build } = await compose(
      t,
      `from hermretro import Game
g=Game("Lane")
g.room("beach")
g.sprite("runner",["33333333"]*8)
g.player(sprite="runner",at=(16,64),speed=1)
g.save.enable(slots=1,autoload=True)
g.controls(a="hr_store(0)")
g.reboot("recall","right:18 -:6 a:7 -:46",expect={"hero":{"x":34}})
g.build()`,
    );
    const destination = path.join(root, "index.html");
    const render = fileURLToPath(new URL("./web-export.py", import.meta.url));
    await promisify(execFile)(paths.emulatorPython, ["-B", render, build.rom.path, destination], { timeout: 30000 });
    const page = await readFile(destination, "utf8");
    const player = await offlinePlayer(t, page);
    const first = player.tick(150);
    assert.ok(player.frames.length > 120);
    const walked = player.press("ArrowRight", 18);
    assert.notEqual(walked, first);
    player.press("z");
    const saved = player.battery();
    assert.equal(JSON.parse(saved.data).length, 8192);
    const reopened = await offlinePlayer(t, page, { saved });
    assert.equal(reopened.tick(150), walked);
    const newer = JSON.stringify(new Array(8192).fill(255));
    reopened.externalWrite(newer);
    reopened.press("ArrowRight", 8);
    reopened.press("z");
    assert.equal(reopened.battery().data, newer);
    for (const data of ["corrupt", "[1]", JSON.stringify(new Array(8192).fill(-1))]) {
      const broken = await offlinePlayer(t, page, { saved: { ...saved, data } });
      assert.equal(broken.tick(150), first);
      broken.press("z");
      assert.equal(broken.battery().data, data);
    }
    const restricted = await offlinePlayer(t, page, { url: "file:///offline/index.html", denyStorage: true });
    assert.equal(restricted.tick(150), first);
    assert.equal(restricted.press("ArrowRight", 18), walked);
    assert.equal(restricted.press("z"), walked);
  },
);
