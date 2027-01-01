import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import test from "node:test";
import { compose, paths, skip } from "./fixture.mjs";
import { archive, modify, starter } from "./native-project.mjs";

test("a compatible cartridge boots and collects the same pickup in DMG and CGB mode", { skip }, async (t) => {
  const { root, call, build, attempt, write } = await compose(
    t,
    `from hermretro import Game
g=Game("Causeway",target="compatible",color_cpu=0)
g.room("bridge",["."*20]*6+[".@..*..#............"]+["."*20]*11)
g.player(at="@")
g.pickup("bobbin",at="*")
g.hud("YARN {bobbin}")
g.native("color_cpu = (_cpu == CGB_TYPE);",phase="init")
g.check("collect","right:42 -:12",bobbin=1,overflow=0)
g.build()`,
  );
  const info = await call("project_inspect", { summary: true });
  assert.equal(info.settings.colorMode, "gbc", JSON.stringify(info));
  assert.equal(info.lastConversion.target, "compatible");
  assert.equal(info.lastConversion.title, "Causeway");
  assert.deepEqual(info.lastConversion.actors, ["player", "bobbin"]);
  assert.ok(info.lastConversion.plugins.includes("interface"));
  assert.ok(info.lastConversion.estimates.wram > 0);
  assert.ok(info.lastConversion.mapBytes > 0);
  assert.equal((await readFile(build.rom.path))[0x143], 0x80);
  await promisify(execFile)(
    paths.emulatorPython,
    [
      "-B",
      "-c",
      `
from pathlib import Path
import pyboy
from pyboy import PyBoy
rom=Path('build/game.gbc')
symbols={}
for line in Path('build/game.gbc.debug/game.sym').read_text().splitlines():
    if line.startswith("00:"):
        address, label=line.split()[:2]
        symbols[label]=int(address[3:],16)
for mode in [False, True]:
    # The bundled CGB boot ROM takes precedence over cgb=False on dual cartridges.
    boot=Path(pyboy.__file__).parent/"core"/("bootrom_cgb.bin" if mode else "bootrom_dmg.bin")
    gb=PyBoy(str(rom), bootrom=str(boot), cgb=mode, window="null", sound_emulated=False)
    gb.set_emulation_speed(0)
    try:
        gb.tick(165,True)
        assert gb.memory[symbols['_color_cpu']]==mode,(mode,gb.memory[symbols['_color_cpu']],gb.memory[symbols['_ticks']],gb.memory[0xff4d])
        assert gb.memory[symbols['_bobbin']]==0
        before=gb.screen.image.tobytes()
        gb.button_press("right")
        gb.tick(90,True)
        assert gb.memory[symbols['_bobbin']]==1
        assert gb.memory[symbols['_overflow']]==0
        assert before!=gb.screen.image.tobytes()
    finally:
        gb.stop(save=False)
`,
    ],
    { cwd: root, timeout: 30000 },
  );
  await write("gbdk.json", JSON.stringify({ hermretro: 3, colorMode: "gbc-only", saveKiB: 8 }));
  const mismatch = await attempt("rom_build");
  assert.equal(mismatch.isError, true);
  assert.match(mismatch.content[0].text, /conflicts with the V3 target/);
});

test("a monochrome cartridge keeps SGB, exposes its own symbols and rejects a color descriptor", { skip }, async (t) => {
  const { call, attempt, write, build } = await compose(
    t,
    `from hermretro import Game
g=Game("Ink Works",target="dmg",color=9,advance=9)
g.player(at=(32,40))
g.pickup("stamp",at=(64,40))
g.sgb.detect()
g.native("color=HR_CGB; advance=HR_GBA;",phase="init")
g.check("collect","right:32 -:5",color=0,advance=0,stamp=1,overflow=0,screen=True)
g.build()`,
  );
  assert.match(build.rom.path,/game\.gb$/);
  const rom = await readFile(build.rom.path);
  assert.equal(rom[0x143], 0);
  assert.equal(rom[0x146], 3);
  assert.equal(rom[0x14b], 0x33);
  const info = await call("project_inspect", { summary: true });
  assert.equal(info.settings.colorMode, "dmg");
  assert.equal(info.lastConversion.target, "dmg");
  await call("emulator_run", { romPath: build.rom.path, restart: true, recording: false });
  await call("emulator_step", { buttons: [], frames: 180 });
  const value = await call("emulator_inspect", { view: "memory", symbol: "color", length: 2 });
  assert.equal(value.value, 0);
  await write("gbdk.json", JSON.stringify({ hermretro: 3, colorMode: "gbc", saveKiB: 8 }));
  const mismatch = await attempt("rom_build");
  assert.equal(mismatch.isError, true);
  assert.match(mismatch.content[0].text, /conflicts with the V3 target/);
});

test("mono sources can retain a DMG header while default imports stay dual-mode", { skip }, async (t) => {
  const project=await starter(t);
  await modify(project,"project/settings.gbsres",(settings)=>{
    settings.colorMode="mono";
    settings.sgbEnabled=false;
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
src="assets/source.zip"
assert StudioProject(src).report(limit=1)["target"]=="compatible"
p=StudioProject(src,target="dmg")
assert p.report()["target"]=="dmg",p.report()
blocked=StudioProject(src,target="dmg",overrides={"settings":{"colorMode":"color"}}).report()
assert not blocked["ready"] and "for a color project" in str(blocked["unsupported"]),blocked
g=p.game()
g.state(color=9,first=0,second=0)
g.native("color=HR_CGB;",phase="init")
g.native("first=OBP0_REG;second=OBP1_REG;",phase="events")
g.check("start","-:70",color=0,first=208,second=224,overflow=0)
g.build()`,
    await archive(project),
  );
  const rom = await readFile(build.rom.path);
  assert.equal(rom[0x143], 0);
  assert.equal(rom[0x146], 0);
});
