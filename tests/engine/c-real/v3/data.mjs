import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("the public tile and palette encoders match cartridge bytes and banked runtime reads", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game, encode_tiles, encode_palette
g=Game(low=0,high=0,green=0)
rows=["01233210"]*8
g.data("ribbon",encode_tiles(rows),check_tiles=rows)
g.data("ink",encode_palette("ff0000 00ff00 0000ff ffffff"))
g.native("low=hr_read(&DATA_ribbon,0); high=hr_read(&DATA_ribbon,1); green=hr_read(&DATA_ink,2);")
g.check("decode","-:12",low=90,high=60,green=224,overflow=0)
g.build()`,
  );
  const symbols = await readFile(build.rom.path + ".debug/game.sym", "utf8");
  const rom = await readFile(build.rom.path);
  function bytes(index, length) {
    const match = symbols.match(new RegExp("^([0-9a-f]+):([0-9a-f]+) _hr_page_" + index + "$", "im"));
    assert.ok(match, "missing table " + index);
    const offset = parseInt(match[1], 16) * 16384 + (parseInt(match[2], 16) % 16384);
    return Array.from(rom.subarray(offset, offset + length));
  }
  assert.deepEqual(bytes(0, 16), Array(8).fill([0x5a, 0x3c]).flat());
  assert.deepEqual(bytes(1, 8), [31, 0, 224, 3, 0, 124, 255, 127]);
});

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

test("queued banked tiles keep both banks and refuse both halves if only one slot remains", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(loaded=0,checked=0,atomic=0,restored=0)
g.data("sky",bytes(8176)+bytes([31])*16+bytes([77])*16)
clear=g.upload("sky",40,2,immediate=True)
pair=g.upload("sky",40,2,offset=8176,bank=1)
pose=g.upload("sky",10,1,offset="8192UL",sprites=True)
g.native(f"""
if (pressed & J_A) {{
    uint8_t bank = CURRENT_BANK;
    loaded = {clear} && {pair} && {pose};
    restored = (CURRENT_BANK == bank && !(VBK_REG & 1));
}}
if (loaded && !uploads && !checked) {{
    uint8_t v[32];
    get_bkg_data(40,2,v);
    checked = v[0]==0 && v[31]==0;
    VBK_REG = 1;
    get_bkg_data(40,2,v);
    if (v[0]==31 && v[15]==31 && v[16]==77 && v[31]==77) checked += 2;
    VBK_REG = 0;
    get_sprite_data(10,1,v);
    if (v[0]==77 && v[15]==77) checked += 4;
}}
if (pressed & J_B) {{
    for (uint8_t i=0;i<3;i++) {pose};
    atomic = !{pair} && uploads==3;
}}
if (pressed & J_RIGHT) {{
    loaded = {pose} && {pose} && {pair} && uploads==4;
}}
if (pressed & J_LEFT) {{
    for (uint8_t i=0;i<3;i++) {pose};
    loaded = {pose} && uploads==4 && {clear};
    atomic = !{pose} && uploads==4;
}}
""")
g.check("readback","a:10",loaded=1,checked=7,restored=1,uploads=0,upload_peak=3,overflow=0)
g.check("no_half","b:8",atomic=1,uploads=0,upload_peak=3,upload_rejected=1,overflow=1)
g.check("exact","right:8",loaded=1,upload_peak=4,uploads=0,upload_rejected=0,overflow=0)
g.check("last","left:8",loaded=1,atomic=1,upload_peak=4,uploads=0,upload_rejected=1,overflow=1)
g.build()`,
  );
});

test("banked maps split a partial row and preserve window attributes on an invalid request", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(rows=0,tail=0,invalid=0,restored=0)
g.data("field",bytes(8185)+bytes(range(1,16)))
tiles=g.upload_map("field",4,5,5,3,offset=8185)
inks=g.upload_map("field",2,1,5,3,offset=8185,window=True,attributes=True)
over=g.upload_map("field",2,1,5,3,offset="8186UL",window=True,attributes=True)
g.native(f"""
if (pressed & J_A) {{
    uint8_t v[15], bank=CURRENT_BANK;
    VBK_REG=1;
    {tiles};
    restored = (VBK_REG & 1) && bank==CURRENT_BANK;
    VBK_REG=0;
    get_bkg_tiles(4,5,5,3,v);
    for (uint8_t i=0;i<15;i++) if (v[i]==i+1) ++rows;
    {inks};
    invalid = !{over};
    restored &= !(VBK_REG & 1) && bank==CURRENT_BANK;
    VBK_REG=1;
    get_win_tiles(2,1,5,3,v);
    for (uint8_t i=0;i<15;i++) if (v[i]==i+1) ++tail;
    VBK_REG=0;
}}
""")
g.check("split","a:15",rows=15,tail=15,restored=1,invalid=1,upload_rejected=1,overflow=1)
g.build()`,
  );
});
