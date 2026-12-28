import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("banked cartridge tables read above 64 KiB, cross pages and restore the caller's bank", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible", first=0, last=0, across=0, safe=0, edge=0)
g.use("local.river")
blocks=b"".join(bytes([k])*8192 for k in range(1,9))
g.data("atlas",blocks+b"abc")
g.native("""
if (pressed & J_A) {
    uint8_t original = CURRENT_BANK;
    uint8_t line[4] = { 0, 0, 0, 77 };
    first = hr_read(&DATA_atlas, 0);
    last = hr_read(&DATA_atlas, DATA_atlas.size - 1);
    if (hr_copy(&DATA_atlas, 65535UL, line, 3))
        across = line[0] == 8 && line[1] == 'a' && line[2] == 'b' && line[3] == 77;
    safe = !hr_copy(&DATA_atlas, 65537UL, line, 3)
        && !hr_copy(&DATA_atlas, 0xffffffffUL, line, 1)
        && hr_read(&DATA_atlas, DATA_atlas.size) == 0
        && line[0] == 8 && line[1] == 'a' && original == CURRENT_BANK;
    edge = hr_copy(&DATA_atlas, DATA_atlas.size, line, 0);
}""")
g.check("pages","a:8",first=1,last=99,across=1,safe=1,edge=1,hrp_local__river_seen=51,overflow=0)
g.build()`,
    {
      "assets/plugins/local.river/plugin.json": JSON.stringify({
        id: "local.river",
        api: 1,
        version: "1.0.0",
        hooks: ["update"],
        data: { wave: "assets/wave.bin", offsets: [0, 2, 1] },
        state: { seen: "u8" },
      }),
      "assets/plugins/local.river/assets/wave.bin": Buffer.from([34, 17, 51]),
      "assets/plugins/local.river/src/plugin.c": `void HR(update)(void) BANKED {
    if (pressed & J_A) HR(seen) = hr_read(&HR(wave), hr_read(&HR(offsets), 1));
}`,
    },
  );
});
