import assert from "node:assert/strict";
import test from "node:test";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, skip } from "./fixture.mjs";

test("bare and composed games agree on signed positions at both screen edges", { skip }, async (t) => {
  const init = `
hr_coord_t left = HR_Q4(-32);
hr_coord_t right = HR_Q4(191);
hr_world_t far = HR_Q8(32759);
a127 = HR_PX4(HR_Q4(127));
a128 = HR_PX4(HR_Q4(128));
a159 = HR_PX8(HR_Q8(159));
before = HR_PX4(left);
after = HR_PX4(right);
half = HR_PX4(HR_Q4(0)-8);
wide = HR_PX8(far);`;
  const expected = { a127: 127, a128: 128, a159: 159, before: -32, after: 191, half: -1, wide: 32759 };
  const { call, write } = await cStudio(t, "FarSide", { ...meta, "hermretro/foundation": "bare" });
  await write(
    "src/main.c",
    `#include <gb/gb.h>
#include "coordinates.h"
int16_t ${Object.keys(expected).join(",")};
void main(void) {
${init}
for (;;) vsync();
}`,
  );
  await write("play-routes.json", JSON.stringify({ edges: [["-:12", expected]] }));
  const build = await call("rom_build");
  assert.equal(build.verification, "passed", JSON.stringify(build.routeChecks));
  assert.ok(!build.diagnostics?.some((d) => d.code.startsWith("C_Q8")), JSON.stringify(build.diagnostics));
  const pairs = Object.keys(expected)
    .map((k) => k + "=0")
    .join(",");
  await compose(
    t,
    `from hermretro import Game
g=Game(${pairs})
g.native("""{${init}}""",phase="init")
g.check("bounds","-:8",**${JSON.stringify(expected)})
g.build()`,
  );
});

test(
  "a cached bare build still warns about palette writes and audio setup, then clears after repair",
  { skip },
  async (t) => {
    const { call, write } = await cStudio(t, "Mixer", { ...meta, "hermretro/foundation": "bare" });
    const code = `#include <gb/gb.h>
void main(void) {
  NR52_REG=0;
  NR50_REG=0x77;
  NR52_REG=0x80;
  BCPS_REG=0;
  BCPD_REG=5;
  BCPD_REG=3;
  for (;;) vsync();
}`;
    await write("src/main.c", code);
    for (const fresh of [true, false]) {
      const result = await call("rom_build");
      assert.equal(result.success, true, JSON.stringify(result.diagnostics));
      if (!fresh) assert.equal(result.incremental.compiled, 0);
      const issues = result.diagnostics.filter((d) => d.code.startsWith("C_"));
      assert.deepEqual(
        issues.map((d) => [d.line, d.code]),
        [
          [4, "C_MIXER_POWER"],
          [8, "C_PALETTE_INDEX"],
        ],
      );
    }
    await write("src/main.c", code.replace("NR52_REG=0;", "NR52_REG=0x80;").replace("BCPS_REG=0;", "BCPS_REG=0x80;"));
    const fixed = await call("rom_build");
    assert.equal(fixed.success, true);
    assert.ok(!fixed.diagnostics?.some((d) => d.code.startsWith("C_")));
  },
);
