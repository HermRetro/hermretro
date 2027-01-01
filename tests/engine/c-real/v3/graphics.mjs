import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, fixture, skip } from "./fixture.mjs";

test("player motion selects independent tracks and restores the base clip", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.state(outfit=0,turned=0,finished=0)
g.sprite("bare","111")
g.sprite("plume","222")
g.sprite("crown","333")
p=g.player(at=(40,40),sprite="bare")
p.animation("idle","bare")
p.animation("idle",{"left":"bare plume crown","right":"plume crown"},speed=2,when="outfit>=1",events={1:"turned=1"})
p.animation("idle","crown",when="outfit==2",events={0:"finished=1"})
g.controls(a="++outfit",b="outfit=0")
g.test("wardrobe","-:10").expect(hero={"clip":1},turned=0,finished=0).then(
    "a:2 -:10",hero={"clip":3},turned=1,finished=0
).then("left:3 -:12",hero={"clip":2}).then(
    "a:2 -:10",hero={"clip":4},finished=1
).then("b:2 -:10",hero={"clip":1},outfit=0)
g.build()`,
  );
});

test(
  "a CGB illustration displays 288 distinct colors, then restores the map, sprites and input",
  { skip },
  async (t) => {
    const { images, build } = await compose(t, await fixture("illustration"));
    assert.ok(!build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"), JSON.stringify(build.diagnostics));
    const [sheet, room] = images.map((data) => PNG.sync.read(data));
    const palette = new Set();
    const color = (screen, x, y) => screen.data.readUInt32BE((y * 160 + x) * 4);
    for (let y = 0; y < 144; y++)
      for (let x = 0; x < 160; x++) {
        const c = color(sheet, x, y);
        palette.add(c);
        assert.equal(c, color(sheet, x, y & ~7), `stripe ${x},${y}`);
      }
    assert.equal(palette.size, 288);
    assert.equal(color(room, 0, 0), color(room, 159, 143));
    assert.notEqual(color(room, 39, 50), color(room, 0, 0));
  },
);

test(
  "mirror-deduplicated backgrounds keep their orientation, collision layer and overlay markers",
  { skip },
  async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
from PIL import Image
g=Game(px=0)
pic=Image.new("RGB",(160,144),"#000000")
for x in range(20):
    side=7 if x%2 else 0
    pic.paste((255,255,255),(x*8+side,0,x*8+side+1,144))
r=g.background("base",pic,markers=["."*20]*5+[".@..w"+"."*15]+["."*20]*12,materials={"w":"solid"})
g.player(at="@")
g.native("px=hero.x;",phase="events")
g.check("stop","right:18 -:12",screen=True,px=24,overflow=0)
assert g.build()["artwork"]["base"]["newTiles"]==1`,
    );
    const screen = PNG.sync.read(images[0]);
    for (let x = 0; x < 160; x++) assert.equal(screen.data[4 * x] > 180, [0, 15].includes(x % 16));
  },
);

test(
  "indexed canvas stamps retain palette bands, mirror orientation and blocking tiles on the ROM",
  { skip },
  async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
g=Game()
art=g.canvas(16,16,"000000 880000 cc0000 ff0000")
art.palette("000000 008800 00cc00 00ff00",y=8)
art.line(0,0,0,15,3).line(15,0,15,15,3)
wall=g.tiles(art,material="solid")
map=g.world.layout(20,18).rect(1,5,1,1,"@").stamp(4,5,wall).stamp(10,9,wall)
g.room("harbor",map)
g.player(at="@")
g.check("blocked","right:36 -:10",hero={"x":24,"y":40},overflow=0,screen=True)
g.build()`,
    );
    const screen = PNG.sync.read(images[0]);
    for (const [x, y] of [
      [32, 40],
      [80, 72],
    ]) {
      for (let i = 0; i < 16; i++) {
        for (let j = 0; j < 16; j++) {
          const pixel = ((y + j) * 160 + x + i) * 4;
          const edge = i === 0 || i === 15;
          assert.equal(screen.data[pixel] > 180, edge && j < 8);
          assert.equal(screen.data[pixel + 1] > 180, edge && j >= 8);
        }
      }
    }
  },
);

test("animated terrain shares its moving pattern without changing identical static tiles", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(step=0)
off=["11111111"]*8
on=["33333333"]*8
g.animated_tile("ripple",[off,on],speed=2,when="step")
g.tile("wall",off)
g.terrain("r","ripple","water")
g.terrain("#","wall","solid")
g.room("pond",["r#"*10]*18)
g.on("pressed & J_A","step=2")
g.on("step","--step",phase="render")
g.check("rest","-:6",screen=True,step=0,upload_peak=0)
g.check("glow","a:5 -:14",screen=True,step=0,upload_peak=1,overflow=0,uploads=0)
g.build()
`,
  );
  const screen = (name) =>
    PNG.sync.read(images[build.routeChecks.results.find((r) => r.name === name).screens[0].image - 1]);
  const glow = screen("glow"),
    rest = screen("rest");
  for (let y = 0; y < 144; y++)
    for (let x = 0; x < 160; x++) {
      const index = 4 * (x + y * 160);
      assert.equal(glow.data[index] !== rest.data[index], x % 16 < 8);
    }
});

test("long tile transfers span frames, restore banks and report rejected jobs", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(stored=0, switched=0)
g.functions.append("""static const uint8_t bars[192]={ 255, 255, [64]=255, [128]=255, [160]=255, [191]=255 };""")
g.native("""
if(pressed & J_A){
    hr_transfer(1,12,bars,0);
    for (uint8_t i=0;i<4;i++) hr_transfer(16+i,1,bars+16*i,0);
    switched=CURRENT_BANK;
}
if(!uploads && upload_peak) {
    uint8_t dst[16];
    get_bkg_data(12,1,dst);
    stored=(dst[15]==255 && switched==CURRENT_BANK);
}
""")
g.check("queued","a:7 -:24",stored=1,uploads=0,upload_peak=4,upload_wait=3,upload_rejected=1,overflow=1,uploaded=0)
g.build()
`,
  );
});

test(
  "scanline changes keep the main map, parallax, waves, reflections and HUD on their own rows",
  { skip },
  async (t) => {
    const { images } = await compose(t, await fixture("raster"));
    const screens = images.map((image) => PNG.sync.read(image).data);
    const color = (data, x, y) => {
      const i = 4 * (x + y * 160);
      const c = [...data.subarray(i, i + 3)].map((x) => x > 200);
      return c.every(Boolean) ? "W" : "RGB"[c.indexOf(true)];
    };
    for (const [id, data] of screens.entries()) {
      const waves = new Set();
      for (let y = 0; y < 136; y++) {
        const stripe = Array.from({ length: 160 }, (_, x) => color(data, x, y)).join("");
        if (y < 24 && id !== 2) {
          assert.equal(stripe, (id === 0 ? "RRRRRRRRBBBBBBBB" : "BBBBBBBBRRRRRRRR").repeat(10));
        } else if (y >= 64 && y < 88) {
          assert.equal(stripe, "RBW"[(y - 64) >> 3].repeat(160));
        } else if (y >= 96 && y < 120) {
          assert.match(stripe, /^[RB]{160}$/);
          waves.add(stripe);
        } else assert.equal(stripe, "G".repeat(160));
      }
      assert.ok(waves.size >= 3);
      assert.deepEqual(data.subarray(4 * 160 * 136), screens[0].subarray(4 * 160 * 136));
    }
  },
);

function litPixels(image) {
  const screen = PNG.sync.read(image);
  const lit = [];
  for (let y = 0; y < screen.height; y++) {
    for (let x = 0; x < screen.width; x++) {
      if (screen.data[4 * (y * screen.width + x)] > 200) lit.push([x, y]);
    }
  }
  return lit;
}

test("large actor sets draw their last pose from a separate bank", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(sprite_height=8,correct=0)
for i in range(179):
    g.sprite(f"pose{i}",["".join(str(1+i//(3**j)%3)*8 for j in range(5))]*8)
g.actor("guard",sprite="pose178",at=(32,32))
g.native("""
hr_draw(POSE_pose178,8,72,0);
correct=1;
for (uint8_t i=0;i<5;++i) {
    if (shadow_OAM[i].tile!=shadow_OAM[i+5].tile ||
        shadow_OAM[i].x!=shadow_OAM[i+5].x+24) correct=0;
}
""",phase="render")
g.check("groupbank","-:6",peak=10,dropped=0,overflow=0,correct=1)
g.build()`);
});

for (const height of [8, 16]) {
  test(`8x${height} sprites cross CGB VRAM banks without losing the tenth piece or the clipped edge`, { skip }, async (t) => {
    const { images } = await compose(t, `from hermretro import Game
h=${height}
g=Game(sprite_height=h,addresses=0,edges=0)
per=128//(h//8)
def piece(i):
    return [".3......" if i>=per else "3.......",f"{i:08b}"]+["........"]*(h-2)
def ribbon(name,first,end):
    g.sprite(name,["".join(line) for line in zip(*(piece(i) for i in range(first,end)))])
for i in range(0,per-2,10):
    ribbon("low"+str(i),i,min(i+10,per-2))
ribbon("badge",per-2,per+8)
for i in range(per+8,2*per,10):
    ribbon("high"+str(i),i,min(i+10,2*per))
g.sprite("last",piece(2*per-1))
g.native("""
hr_draw(POSE_badge,8,16,0);
hr_draw(POSE_badge,-76,48,S_FLIPX);
hr_draw(POSE_last,8,80,0);
addresses=1;
for (uint8_t i=0;i<10;++i) {
    uint8_t expected=((i-2u)*(sprite_height/8u))&127u;
    if (shadow_OAM[i].tile!=expected || shadow_OAM[i].prop!=(i<2?0:8)) addresses=0;
}
edges=shadow_OAM[10].x==4 && shadow_OAM[10].prop==S_FLIPX &&
    shadow_OAM[11].tile==128-sprite_height/8 && shadow_OAM[11].prop==8;
""",phase="render")
g.check("both","-:10",screen=True,addresses=1,edges=1,peak=12,dropped=0,overflow=0)
g.build()`);
    const markers = Array.from({ length: 10 }, (_, i) => [8 + i * 8 + Number(i >= 2), 16]);
    assert.deepEqual(litPixels(images[0]), [...markers, [3, 48], [9, 80]]);
  });

  test(`8x${height} layered pieces preserve negative offsets and clip partial cells at the window`, { skip }, async (t) => {
    await compose(t, `from hermretro import Game
h=${height}
g=Game(sprite_height=h,ordered=0,mirrored=0,clear=0)
g.art.metasprite("stack",(24,2*h),[
    dict(x=16,y=h,pixels=["1"*8]*h,behind=True,dmg=1),
    dict(pixels=["2"*8]*h),
    dict(x=8,y=4,pixels=["3"*8]*h),
])
g.art.metasprite("dot",(8,h),[dict(x=7,y=h-1,pixels="1")])
g.native("""
hr_draw(POSE_stack,8,16,0);
hr_draw(POSE_stack,40,32,S_FLIPX|S_FLIPY);
hr_window_left=40; hr_window_top=64; hr_window_bottom=104;
hr_draw(POSE_dot,32,64-sprite_height,0);
hr_draw(POSE_dot,20,64-sprite_height,0);
hr_window_top=hr_window_bottom=144; hr_window_left=0;
ordered=shadow_OAM[0].x==32 && shadow_OAM[0].y==32+sprite_height && (shadow_OAM[0].prop&0x90)==0x90 &&
    shadow_OAM[1].x==16 && shadow_OAM[1].y==32 && shadow_OAM[2].x==24 && shadow_OAM[2].y==36;
mirrored=shadow_OAM[3].x==48 && shadow_OAM[3].y==48 && shadow_OAM[4].x==64 &&
    shadow_OAM[4].y==48+sprite_height && shadow_OAM[5].x==56 && shadow_OAM[5].y==44+sprite_height &&
    shadow_OAM[3].tile==shadow_OAM[0].tile && shadow_OAM[3].prop==(shadow_OAM[0].prop^(S_FLIPX|S_FLIPY));
clear=shadow_OAM[6].x==35 && shadow_OAM[6].y==79;
""",phase="render")
g.check("layers","-:6",ordered=1,mirrored=1,clear=1,peak=7,dropped=0,overflow=0)
g.build()`);
  });

  test(`adjacent 8x${height} pieces keep order, flips and the last free sprite slot`, { skip }, async (t) => {
    await compose(t, `from hermretro import Game
g=Game(sprite_height=${height},order=0,mirrored=0,clipped=0,last_piece=0)
left=dict(pixels=["1"*8]*${height})
right=dict(x=8,pixels=["2"*8]*${height},behind=True,dmg=1)
g.art.metasprite("row",(16,${height}),[left,right])
g.art.metasprite("back",(16,${height}),[right,left])
g.native("""
hr_draw(POSE_row,144,144-sprite_height,0);
hr_draw(POSE_back,10,40,S_FLIPX|S_FLIPY);
hr_draw(POSE_back,-8,10,0);
hr_window_left=32; hr_window_top=64; hr_window_bottom=88;
hr_draw(POSE_row,24,64,0);
hr_window_top=hr_window_bottom=144; hr_window_left=0;
hr_draw(2,0,0,0);
order=shadow_OAM[0].x==152 && shadow_OAM[1].x==160 && shadow_OAM[1].y==160-sprite_height;
mirrored=shadow_OAM[2].x==18 && shadow_OAM[3].x==26 && shadow_OAM[2].tile==shadow_OAM[1].tile &&
    shadow_OAM[2].prop==(shadow_OAM[1].prop^(S_FLIPX|S_FLIPY)) && (shadow_OAM[2].prop & 0x90)==0x90;
clipped=shadow_OAM[4].x==8 && shadow_OAM[5].x==32 && shadow_OAM[5].tile==shadow_OAM[0].tile;
if ((pressed & J_A) && hr_reserve_sprites(33)) {
    hr_draw(POSE_back,0,0,0);
    last_piece=shadow_OAM[39].x==16 && shadow_OAM[39].tile==shadow_OAM[1].tile;
}
""",phase="render")
g.test("pair","-:6",sync=True).expect(order=1,mirrored=1,clipped=1,peak=6,dropped=0,overflow=0).then(
    "a:4",peak=40,dropped=1,overflow=2,last_piece=1)
g.build()`);
  });

  test(`8x${height} actor and native groups agree at partial screen and window edges`, { skip }, async (t) => {
    await compose(t, `from hermretro import Game
g=Game(sprite_height=${height},edges=0,masked=0)
g.sprite("pair",["1"*8+"2"*8]*${height})
g.sprite("dot","1")
g.actor("guard",sprite="pair",at=(32,32))
g.actor("bell",sprite="dot",at=(64,32))
g.native("""
uint8_t start = hr_claim_sprites(0);
OAM_item_t *pieces=&shadow_OAM[start];
hr_draw(POSE_pair,-7,1-sprite_height,0);
hr_draw(POSE_pair,151,143,0);
hr_draw(POSE_pair,152,143,0);
hr_draw(POSE_pair,16,-sprite_height,0);
hr_draw(POSE_pair,-8,24,0);
hr_draw(POSE_pair,32767,24,0);
edges=hr_claim_sprites(0)==start+6 && pieces[0].x==1 && pieces[0].y==17-sprite_height &&
    pieces[1].x==9 && pieces[2].x==159 && pieces[3].x==167 && pieces[3].y==159 &&
    pieces[4].x==160 && pieces[5].x==8 && pieces[5].tile==pieces[1].tile;
hr_window_left=1; hr_window_top=0; hr_window_bottom=32;
hr_draw(POSE_pair,-7,1-sprite_height,0);
hr_draw(POSE_pair,-7,32,0);
masked=hr_claim_sprites(0)==start+9 && pieces[6].x==1 && pieces[6].y==17-sprite_height &&
    pieces[7].x==1 && pieces[7].y==48 && pieces[8].x==9;
hr_window_left=0; hr_window_top=hr_window_bottom=144;
""",phase="render")
g.check("edges","-:6",edges=1,masked=1,peak=12,dropped=0,overflow=0)
g.build()`);
  });

  test(`8x${height} sprites clip against window edges after negative and far screen coordinates`, { skip }, async (t) => {
    await compose(t, `from hermretro import Game
g=Game(sprite_height=${height},edges=0)
g.native("""
hr_window_left=hr_window_top=1;
hr_window_bottom=144;
hr_sprite(-8,2,2,0);
hr_sprite(-7,2,4,0);
hr_sprite(-6,2,6,0);
hr_sprite(4,1-sprite_height,8,0);
hr_sprite(4,2-sprite_height,10,0);
hr_window_left=159;
hr_window_top=142;
hr_window_bottom=143;
hr_sprite(151,142,12,0);
hr_sprite(152,142,14,0);
hr_sprite(159,143,16,0);
hr_sprite(160,143,18,0);
edges=shadow_OAM[0].tile==4 && shadow_OAM[1].tile==8 && shadow_OAM[2].tile==12 && shadow_OAM[3].tile==16;
hr_window_top=hr_window_bottom=144;
hr_window_left=0;
""",phase="render")
g.check("clip","-:6",edges=1,peak=4,dropped=0,overflow=0)
g.build()`);
  });

  test(`selected 8x${height} sheet frames share one pattern and draw all four flips`, { skip }, async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
from PIL import Image
g=Game(sprite_height=${height})
sheet=Image.new("RGBA",(256,${height}*16))
sheet.putpixel((0,0),(255,255,255,255))
sheet.putpixel((255,16*${height}-1),(255,255,255,255))
a,b=g.art.sheet("fly",sheet,frames=[0,511],colors="000000 ffffff")
assert (a,b)==("fly_0","fly_511")
g.draw(a,16,24)
g.draw(b,32,24)
g.draw(a,48,24,"S_FLIPY")
g.draw(b,64,24,"S_FLIPY")
g.check("flips","-:30",screen=True,overflow=0)
assert g.build()["estimates"]["sprite_tiles"]==${height / 8}`,
    );
    assert.deepEqual(litPixels(images[0]), [
      [16, 24],
      [71, 24],
      [39, 23 + height],
      [48, 23 + height],
    ]);
  });
}

test("a lazy sheet draws the original named frames after the PNG closes", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
from PIL import Image
g=Game()
sheet=Image.new("RGBA",(256,256))
sheet.putpixel((255,255),(255,255,255,255))
sheet.putpixel((8,0),(255,255,255,255))
sheet.save("assets/art/lights.png")
lights=g.art.sheet("light","assets/art/lights.png",colors="000000 ffffff",lazy=True)
g.draw(lights[-1],8,16)
g.draw(lights[1],32,24)
g.draw(lights[-1],64,48)
g.check("draw","-:20",screen=True,overflow=0)
assert g.build()["estimates"]["sprite_tiles"]==1`,
  );
  assert.deepEqual(litPixels(images[0]), [
    [15, 23],
    [32, 24],
    [71, 55],
  ]);
});

test("fixed attachments mirror around the actor while unconditional tile animation runs", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(badge=0)
g.sprite("light", "3333 3333 3333 3333", "000000 110099 5511EE FFAA33")
g.animated_tile("bubble", [["1"*8]*8,["2"*8]*8],speed=15)
g.terrain("~","bubble")
g.room("pool",["~"*20]*18)
p=g.player(at=(56,64))
p.layer("light",offset=(10,-4),when="badge")
g.on("pressed & J_A","badge=1")
g.check("before","-:6",screen=True,badge=0)
g.check("collect","a:5 -:1",screen=True,badge=1)
g.check("mirror","a:5 left:10 -:4",screen=True,badge=1,late=0)
g.build()
`,
  );
  assert.ok(!build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"), JSON.stringify(build.diagnostics));
  const [before, collect, mirror] = images.map((image) => PNG.sync.read(image));
  const pixel = (img, x, y) => img.data.readUInt32BE((x + 160 * y) * 4);
  assert.equal(pixel(before, 66, 60), pixel(before, 0, 0));
  assert.notEqual(pixel(collect, 66, 60), pixel(collect, 0, 0));
  assert.equal(pixel(collect, 66, 60), pixel(mirror, 30, 60));
  assert.notEqual(pixel(before, 0, 0), pixel(mirror, 0, 0));
});

test("multipart sprites retain clipping, mirror order and the last OAM slot", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game(sprite_height=8,last_piece=0)
g.sprite("banner",["1.......1......."]*9,colors="000000 ffffff")
g.native("""
if(pressed & J_A) {
    hr_window_top=144;
    for(uint8_t i=0;i<39;++i) hr_sprite((i%8)*8,(i/8)*8,0,0);
    hr_draw(POSE_banner,80,64,0);
    last_piece=shadow_OAM[39].x;
} else {
    hr_window_top=56;
    hr_draw(POSE_banner,16,16,0);
    hr_draw(POSE_banner,40,16,S_FLIPX);
    hr_draw(POSE_banner,-8,16,0);
    hr_draw(POSE_banner,16,48,0);
}
""", phase="render")
g.check("clip","-:12",screen=True,peak=12,dropped=0,overflow=0)
g.check("full","a:4 -:8",peak=40,dropped=3,overflow=2,last_piece=88)
g.build()`,
  );
  const screen = PNG.sync.read(images[0]);
  for (let y = 0; y < 144; y++) {
    const lit = [];
    for (let x = 0; x < 160; x++) if (screen.data[4 * (y * 160 + x)] > 200) lit.push(x);
    assert.deepEqual(lit, y >= 16 && y < 25 ? [0, 16, 24, 47, 55] : y >= 48 && y < 56 ? [16, 24] : [], "row " + y);
  }
});

test("a cover and a printer ticket have independent pictures and private tables", { skip }, async (t) => {
  await compose(
    t,
    `from PIL import Image
from hermretro import Game
g=Game(dots=2,bitmap=3,attrs=4,inks=5)
cover=g.illustration("cover",Image.new("RGB",(160,144),"indigo"))
ticket=g.printer.image("ticket",[[0,1,2,3]*40]*16)
g.controls(select=cover,a=ticket)
g.check("cover","select:18",picture=1,print_state=0,bitmap=3,attrs=4,inks=5)
g.check("print","a:100",picture=0,print_state=5,dots=2)
g.build()`,
  );
});

test("tile and band conditions read the game's frame, wait and mask fields", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(frame=0,frames=4,wait=0,colors=7,mask=0,visible=0)
g.animated_tile("ripple", [["1"*8]*8,["2"*8]*8],speed=2,when="wait && frame")
g.terrain("r","ripple")
g.room("pond",["r."*10]*18)
g.band(0, ["r..."], drift=1,when="mask")
g.lighting.tint("dusk","321850",strength=5)
g.controls(a="frame = wait = mask = 1")
g.on("1","visible=hr_band_mask()")
g.check("idle","-:16",upload_peak=0,visible=0)
g.check("active","a:16",upload_peak=1,visible=1,colors=7,frames=4)
g.build()`,
  );
});
