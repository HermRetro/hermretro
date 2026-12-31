import assert from "node:assert/strict";
import test from "node:test";
import { nativeAdvice, nativeAudit } from "../../../engine/src/build/c-native.js";
import { sourceSystem } from "../../../engine/src/build/c-impact.js";

const probe = (text) => nativeAdvice("src/main.c", text);

test("a raw full-screen copy to a tilemap suggests the hardware stride once", () => {
  const messages = probe('/* vram_copy(0x9800, map, 360); */\nvram_copy(0x9800u, map_shadow, 360u);\nvram_copy(0x9800u, attr, 360u);');
  assert.deepEqual(messages.map(m => [m.code, m.line]), [["C_TILEMAP_STRIDE", 2]]);
  assert.match(messages[0].suggestedAction, /32 \* y/);
  assert.equal(probe("memcpy((uint8_t *)0x9C00, ids, 20 * 18);").length, 1);
  assert.deepEqual(probe("memcpy(0x8000, tiles, 360); vram_copy(0x9800u, ids, 20); set_bkg_tiles(0,0,20,18,ids);"), []);
});

test("a long destination does not widen intermediate 16-bit pixel math", () => {
  const warnings = probe(`#define HALF_W 6
#define BASE 104
#define SPAN 32
int32_t nx = 127 * 256;
if (nx > (160 - HALF_W) * 256) nx = 0;
nx = (BASE + SPAN + HALF_W) * 256;
nx = 128 << 8;
nx = 140 * 256L;
nx = 142U * 256;
nx = (int32_t)(160 - HALF_W) * 256;
nx = HR_Q8(159);`);
  assert.deepEqual(
    warnings.map((w) => w.line),
    [5, 6, 7],
  );
  assert.ok(warnings.every((w) => w.code === "C_Q8_OVERFLOW" && w.severity === "warning"));
  assert.match(warnings[0].message, /154 pixels/);
  assert.match(warnings[0].suggestedAction, /int32_t/);
});

test("narrow signed fields and register sequences point at the responsible statements", () => {
  const warnings = probe(`typedef struct { int16_t x_fp; } Drop;
drops[i].x_fp = (int16_t)(((uint16_t)offset + 3) << 8);
NR52_REG = 0; NR11_REG = 0;
NR50_REG = 0x77;
NR51_REG = 0xFF;
NR52_REG = 128;
R_BCPS = (uint8_t)((pal << 3) | (idx << 1));
R_BCPD = (uint8_t)c;
R_BCPD = c >> 8;
OBPI_REG = 2; OBPD_REG = hi; OBPD_REG = lo;`);
  assert.deepEqual(
    warnings.map((w) => [w.line, w.code]),
    [
      [2, "C_Q8_POSITION"],
      [4, "C_MIXER_POWER"],
      [9, "C_PALETTE_INDEX"],
      [10, "C_PALETTE_INDEX"],
    ],
  );
  assert.match(warnings[0].message, /x_fp/);
  assert.match(warnings[2].suggestedAction, /bit 7/);
});

test("correct setup, unsigned storage, unknown macros, strings and comments stay quiet", () => {
  const source = `uint16_t pos; int16_t velocity;
pos = (uint16_t)value << 8;
velocity = (velocity << 8);
int32_t x_fp; x_fp = ((int32_t)n << 8);
NR52_REG=0; NR52_REG=0x80; NR50_REG=0x77; NR51_REG=0xFF;
R_OCPS=0x80; R_OCPD=1; R_OCPD=2;
BCPS_REG=0; BCPD_REG=7; BCPS_REG=1; BCPD_REG=8;
BGPI_REG=0x80|(i<<1); BGPD_REG=7; BGPD_REG=8;
int32_t x = UNKNOWN * 256;
const char *text="160 * 256"; // 200 * 256
/* 160 * 256
   NR52_REG=0; NR50_REG=3; */`;
  assert.deepEqual(probe(source), []);
});

test("native checks inspect staged source only and undo generated plugin line offsets", () => {
  const source = "assets/plugins/demo/src/plugin.c";
  const unit = "src/baked/plugin_hrp_demo_impl.c";
  const audit = nativeAudit([{ name: source }, { name: unit }], [unit]);
  audit.stage("src/unused.c", Buffer.from("int32_t a = 128 * 256;"));
  audit.stage(
    unit,
    Buffer.from('#pragma bank 255\n#line 1 "' + source + '"\nvoid example(void) {\n long x = 160 * 256;\n}'),
  );
  assert.deepEqual(
    audit.report().map((w) => [w.resourcePath, w.line]),
    [[source, 2]],
  );
  const rogue = nativeAudit([{ name: unit }]);
  rogue.stage(unit, Buffer.from('#line 1 "../../outside.c"\nint32_t x = 160 * 256;'));
  assert.equal(rogue.report()[0].resourcePath, unit);
});

test("custom baked headers keep their own paths and native change hints", () => {
  const unit = "src/baked/cable.h";
  const source = "assets/art/switch.h";
  const audit = nativeAudit([{ name: unit }, { name: source }]);
  audit.stage(unit, Buffer.from('#line 1 "' + source + '"\nint32_t x = 160 * 256;'));
  assert.deepEqual(
    audit.report().map((w) => [w.resourcePath, w.line]),
    [[unit, 2]],
  );
  assert.equal(sourceSystem(unit), "native");
  assert.equal(sourceSystem("src/baked/game_runtime.h"), "contract");
});

test("separate low and high tile loops are suspect but interleaved or raw data is legal", () => {
  const source = `def planar8(rows):
    for y in range(8):
        out.append(lo[y])
    for y in range(8):
        out.append(hi[y])`;
  const check = (s) => nativeAdvice("assets/art/custom.py", s);
  assert.deepEqual(
    check(source).map((m) => m.code),
    ["CHECK_TILE_PLANES"],
  );
  assert.deepEqual(check(source.replace("planar8", "raw")), []);
  assert.deepEqual(check(source.replace("lo[y])\n    for y in range(8):", "lo[y])")), []);
});
