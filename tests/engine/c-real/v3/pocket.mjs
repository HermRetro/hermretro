import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";
import { compose, fixture, paths, skip } from "./fixture.mjs";

const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");

test(
  "a compatible cartridge with a Super Game Boy border builds for both LCD layouts",
  { skip, timeout: 60000 },
  async (t) => {
    const { call, build } = await compose(t, await fixture("supergb"));
    const again = await call("rom_build", { pocket: true });
    assert.equal(again.rom.sha256, build.rom.sha256);
    assert.equal(again.pocket.success, true, JSON.stringify(again.pocket));
    const header = await readFile(again.pocket.path);
    assert.equal(header[0x143], 0x80);
    assert.equal(header[0x146], 3);
  },
);

test(
  "Pocket uses target-specific objects even on warm builds, while only the main ROM runs routes",
  { skip, timeout: 90000 },
  async (t) => {
    const { root, call, attempt, write, build } = await compose(
      t,
      `from hermretro import Game
g=Game("Beacon",lamps=0)
g.controls(a="lamps=1")
g.check("switch","a:4 -:6",lamps=1)
g.build()`,
      {
        "src/panel.c": `
#include <gb/gb.h>
#include <gb/hardware.h>
#ifdef __TARGET_ap
#if LCDCF_BG8000 != 8 || LCDCF_BGON != 128
#error Invalid target register order
#endif
const char banner[] = "POCKET_PANEL";
#else
const char banner[] = "GAMEBOY_PANEL";
#endif
`,
      },
    );
    assert.equal(build.pocket, undefined);
    const pair = await call("rom_build", { pocket: true });
    assert.equal(pair.verification, "passed");
    assert.equal(pair.rom.sha256, build.rom.sha256);
    assert.equal(pair.pocket?.success, true, JSON.stringify(pair.pocket));
    assert.equal(pair.pocket.path, path.join(root, "build/game.pocket"));
    const image = await readFile(pair.pocket.path);
    const main = await readFile(pair.rom.path);
    assert.equal(pair.pocket.sha256, sha(image));
    assert.equal(pair.pocket.checked, "link-and-header");
    assert.equal(pair.pocket.incremental.reused, 0);
    assert.ok(main.includes("GAMEBOY_PANEL"));
    assert.ok(!main.includes("POCKET_PANEL"));
    assert.ok(image.includes("POCKET_PANEL"));
    assert.ok(!image.includes("GAMEBOY_PANEL"));
    assert.equal(sha(image.subarray(0x104, 0x134)), "53e10b50d2cd49866f400195387605c3b611966d87020398f735ac725d3f979f");
    const receipt = JSON.parse(await readFile(pair.pocket.path + ".debug/build.json", "utf8"));
    assert.equal(receipt.primarySha256, sha(main));
    assert.equal(receipt.romSha256, sha(image));
    const warm = await call("rom_build", { pocket: true, detail: "full" });
    assert.equal(warm.pocket.sha256, pair.pocket.sha256);
    assert.equal(warm.rom.sha256, pair.rom.sha256);
    assert.ok(warm.pocket.incremental.reused > 0 && warm.incremental.reused > 0);
    const verify = `from pathlib import Path
from backend.game.freshness import source_digest
from backend.publish.gateway.pocket_export import _paired
import sys
root=Path(sys.argv[1])
paired=_paired(root,sys.argv[2],source_digest(root))
assert bool(paired) == (sys.argv[3]=="yes"), "Wrong pairing of the Pocket companion with the current sources"`;
    const paired = (expected) =>
      promisify(execFile)(paths.emulatorPython, ["-B", "-c", verify, root, sha(main), expected], { timeout: 10000 });
    await paired("yes");
    await write(
      "src/panel.c",
      `#ifdef __TARGET_ap
#error Pocket-specific compile failure
#endif
const char banner[] = "GAMEBOY_PANEL";
`,
    );
    await paired("no");
    const failed = await call("rom_build", { pocket: true });
    assert.ok(failed.success);
    assert.equal(failed.verification, "passed");
    assert.equal(failed.pocket.success, false);
    assert.ok(failed.pocket.diagnostics?.length);
    assert.equal(sha(await readFile(pair.pocket.path)), sha(image));
    assert.deepEqual(JSON.parse(await readFile(pair.pocket.path + ".debug/build.json", "utf8")), receipt);
    for (const args of [{ outputPath: "build/else.gbc" }, { projectPath: "gbdk.json" }, { sourcePath: "src/panel.c" }])
      assert.equal((await attempt("rom_build", { pocket: true, ...args })).isError, true);
    assert.equal((await attempt("rom_build", { pocket: true }, { "hermretro/runtime": 2 })).isError, true);
  },
);
