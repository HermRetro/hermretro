import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test("timed and explicit notices leave input live, yield to menus and rewind with tasks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(closes=0,seen=0,hits=0,finished=0)
g.dialogue("move","READY",modal=False,duration=12,on_close="++closes")
keep=g.dialogue("key","FOUND",modal=False,speed=0,on_close="++seen")
g.menu("offer",{"OK":"++hits"},button="start")
go=g.task("notify",("say","move"),start=False,finish="++finished")
g.controls(a=go,b=keep,up="hr_close_dialogue()",right="++hits",phase="input")
g.rewind(steps=9,every=1)
g.test("clock","a:1 -:3 right:1",sync=True).expect(dialogue="move",message_left=8,hits=1,hr_locks=0).then(
    "-:10",dialogue=0,closes=1,finished=1,dialogue_task=0).then(
    "select:6",message_left=4,dialogue="move",closes=0,finished=0,dialogue_task=1).then(
    "-:12",dialogue=0,closes=1,finished=1,overflow=0)
g.test("close","b:2 -:40",sync=True).expect(dialogue="key",hr_locks=0).then(
    "up:5 -:8",dialogue=0,seen=1).then("b:4 -:10 start:4 -:10",dialogue="offer",hr_locks=1,seen=1).then(
    "a:3 -:8",hits=1,seen=1,dialogue=0,hr_locks=0,overflow=0)
g.build()`,
  );
});

function pixels(bytes) {
  const { width, height, data } = PNG.sync.read(bytes);
  const scale = width / 160;
  assert.equal(height, 144 * scale);
  return (x, y) => data.readUInt32BE((width * y + x) * scale * 4);
}

test("a framed and translated choice preserves its ID, portrait and page boundaries", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game(herbs=2,price=0)
g.ui.style(lines=1)
g.ui.frame("copper",color=3)
silver=g.ui.frame("silver",color=1)
spanish=g.ui.locale("es",{"Herbs {herbs:2}":"Nuevas hierbas {herbs:2}","Buy":"Si","No":"No"})
g.sprite("ivy","22222222 22222222 22222222 22222222 22222222 22222222 22222222 22222222")
talk=g.dialogue("ask","Herbs {herbs:2}",portrait="ivy",choices={"Buy":"price=3","No":"price=-1"},speed=0,cancel=True)
g.controls(b=talk,select=spanish,start=silver)
g.test("buy","b:5 -:18").expect(dialogue="ask",choice="Buy",dialogue_frame=1,hr_rows=5).then(
    "a:4 -:12",price=3,dialogue=0,hr_locks=0,dialogue_frame=0)
g.test("decline","select:5 -:8 b:5 -:12").expect(hr_locale=1,hr_pages=2,hr_rows=3,dialogue_page=0).then(
    "a:5 -:18 down:4 -:12",dialogue="ask",choice="No",dialogue_page=1,hr_rows=5).then(
    "a:6 -:16",price=-1,hr_locks=0,dialogue=0,overflow=0)
g.check("copper","b:5 -:20",screen=True,dialogue_frame=1)
g.check("silver","start:5 -:8 b:5 -:20",screen=True,dialogue_frame=2)
g.build()`,
  );
  assert.equal(images.length, 2);
  const [copper, silver] = images.map(pixels);
  const bg = copper(0, 104);
  assert.notEqual(copper(5, 109), bg);
  assert.notEqual(copper(5, 109), silver(5, 109));
  assert.notEqual(silver(5, 109), bg);
  for (let x = 5; x < 155; x++) assert.equal(copper(x, 109), copper(5, 109), "contiguous top edge");
  for (let y = 112; y < 136; y++)
    for (let x = 8; x < 152; x++) assert.equal(copper(x, y), silver(x, y), "content unchanged");
  assert.notEqual(copper(8, 112), bg, "portrait");
  assert.equal(copper(154, 138), copper(5, 109), "bottom corner");
});

test("custom frame tiles change during dialogue while the current language is held", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(accepted=0,count=0)
g.ui.frame("plain")
g.ui.frame("mosaic",[[x//8+1 for x in range(24)]]*24)
g.ui.locale("alt",{"Go":"OK"})
g.menu("talk",{"Go":"++count"},button="b")
g.menu("plain",{"Go":"++count"},frame=False,button="start")
g.native("if (dialogue && ++accepted==12) { hr_set_frame(FRAME_mosaic); hr_language(LANG_alt); }",phase="input")
g.test("style","b:2 -:4",sync=True).expect(dialogue_frame=1).then("-:20",dialogue_frame=2,hr_locale=0).then(
    "a:4 -:8 start:5 -:12",dialogue="plain",dialogue_frame=0,hr_rows=1,count=1).then(
    "b:6 -:10",count=1,dialogue=0,overflow=0)
g.build()`,
  );
});
