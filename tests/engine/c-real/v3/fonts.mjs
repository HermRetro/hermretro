import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "a wrapped inline sheet survives pagination, resets on the next paragraph and bounds invalid indices",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(style=1,bad=9)
g.ui.style(lines=1)
g.ui.font("bold",["33333333"]*8,first=65)
g.dialogue("book",["!V:style!AAAAAAAAAA AAAAAAAAAA","AAAAAAAAAA"],button="start",speed=0)
g.dialogue("fallback","!V:bad!A",button="b",speed=0)
g.test("wrap","-:12 start:4 -:12").expect(dialogue="book",hr_pages=3,hr_font=0).then(
    "a:4 -:12",dialogue_page=1,hr_font=0).same_as().then(
    "a:4 -:12",dialogue_page=2,hr_font=0,overflow=0
).prove("a",field="dialogue_page",region=(0,136,80,8),minimum=180)
g.check("bound","-:8 b:4 -:12",dialogue="fallback",hr_font=0,overflow=64)
g.build()`,
    );
  },
);

test("font selection and locale are independent and digits follow the active font", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(score=1)
thin=g.ui.font("thin",["...33......11..."]*8,first=48,default=True,mapping={"XX":48})
thick=g.ui.font("thick",["3333333302222220"]*8,first=48,mapping={"XX":48})
alternate=g.ui.locale("compact",{"XX {score:1}":"0{score:1}"})
g.hud("XX {score:1}")
g.controls(a=thick,b=thin,select=alternate,start="hr_language(LANG_base)")
g.test("both","-:16").expect(hr_font=0,hr_locale=0).then(
    "a:5 -:10",hr_font=1,hr_locale=0).prove("a",field="hr_font",region=(16,136,8,8),minimum=40).then(
    "select:5 -:10",hr_font=1,hr_locale=1).prove("select",field="hr_locale",region=(8,136,16,8),minimum=80).then(
    "b:5 -:10 start:5 -:10",hr_font=0,hr_locale=0,overflow=0).same_as()
g.build()`,
  );
});

test(
  "a loaded typeface switches between messages and uses the fallback glyph for missing characters",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
bold=g.ui.font("bold",["33333333"]*8,first=65)
g.dialogue("first","A!")
g.dialogue("last","A!")
g.task("swap",("say","first"),("do",bold),("say","last"),start=True)
g.test("switch","-:24",sync=True).expect(dialogue=1,hr_font=0).then("a:4 -:24",dialogue=2,hr_font=1).then("a:4 -:12",dialogue=0,overflow=0)
g.build()`,
    );
  },
);
