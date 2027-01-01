import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";

test(
  "plugin buffers follow the configured length and independent restart, rewind and battery policies",
  { skip },
  async (t) => {
    const manifest = {
      id: "local.track",
      api: 1,
      version: "1.2.0",
      settings: { span: { type: "integer", default: 3, minimum: 1, maximum: 32 } },
      hooks: ["update", "restart"],
      state: {
        cells: { type: "u16", count: "span", restart: true },
        offset: { type: "i8", initial: -12, restart: true },
        visits: { type: "u8", save: false, rewind: false },
        badge: "u8",
      },
    };
    const code = `void HR(update)(void) BANKED {
    if (pressed & J_A) {
        HR(cells)[HR(span)-1] += 375;
        HR(offset) += 3;
        ++HR(visits);
        ++HR(badge);
    }
}
void HR(restart)(void) BANKED {
    if (!HR(cells)[HR(span)-1] && HR(offset) == -12) ++HR(visits);
}
`;
    await compose(
      t,
      `from hermretro import Game
g=Game()
g.use("local.track",span=5)
g.save.enable(autoload=True)
g.rewind(steps=16,every=1)
g.controls(b="hr_store(0)",down="hr_restore(0)",start="hr_restart_fields()")
def state(value,offset,visits,badge):
    return {"hrp_local__track_cells[4]":value,"hrp_local__track_offset":offset,
            "hrp_local__track_visits":visits,"hrp_local__track_badge":badge}
g.route("lives",("-:5",state(0,-12,0,0)),("a:3 -:2",state(375,-9,1,1)),
        ("b:14 -:10 a:3 -:2",state(750,-6,2,2)),("down:24 -:16",state(375,-9,2,1)))
g.check("undo","-:6 a:4 select:9",**state(0,-12,1,0))
g.check("reset","a:3 -:3 start:3 select:12",**state(0,-12,2,1))
g.reboot("cold","a:4 -:3 b:20 -:10",expect=state(375,-9,0,1))
g.build()`,
      {
        "assets/plugins/local.track/plugin.json": JSON.stringify(manifest),
        "assets/plugins/local.track/src/plugin.c": code,
      },
    );
  },
);

function packages(upgrade) {
  const version = upgrade ? "1.1.0" : "1.0.0";
  const bag = {
    score: upgrade ? { type: "u8", initial: 2 } : "u8",
    items: { type: "u8", count: 4 },
    grid: { type: "u8", count: upgrade ? 6 : 4 },
    swap: upgrade ? { type: "i8", initial: 9 } : "u8",
  };
  const badge = {
    score: { type: "u8", initial: upgrade ? 7 : 6 },
    ...(upgrade
      ? {
          rank: { type: "u16", save_as: { version: 1, name: "level" } },
          medals: { type: "u8", count: 3, save_as: { version: 1, name: "marks" } },
        }
      : { level: "u16", marks: { type: "u8", count: 3 } }),
  };
  return {
    "assets/plugins/local.bag/plugin.json": JSON.stringify({
      id: "local.bag",
      api: 1,
      version,
      order: upgrade ? -1 : 1,
      state: bag,
    }),
    "assets/plugins/local.badge/plugin.json": JSON.stringify({
      id: "local.badge",
      api: 1,
      version,
      save_version: upgrade ? 2 : 1,
      state: badge,
    }),
  };
}

test(
  "plugin upgrades preserve matching saves across reordering and reject fields with changed layouts",
  { skip },
  async (t) => {
    const game = (upgrade) => `from hermretro import Game
g=Game()
g.use("local.bag").use("local.badge")
g.save.enable(autoload=True)
g.controls(a="""
    hrp_local__bag_score=33;
    hrp_local__bag_items[0]=17;
    hrp_local__bag_grid[0]=29;
    hrp_local__bag_swap=112;
    hrp_local__badge_score=44;
    hrp_local__badge_${upgrade ? "rank" : "level"}+=379;
    hrp_local__badge_${upgrade ? "medals" : "marks"}[2]+=32;
    hr_store(0);
""")
g.check("store","a:6 -:30",save_ok=1)
g.build()`;
    const old = await compose(t, game(false), packages(false));
    const next = await compose(t, game(true), packages(true));
    const probe = fileURLToPath(new URL("./plugin-save.py", import.meta.url));
    await promisify(execFile)(paths.emulatorPython, ["-B", probe, old.build.rom.path, next.build.rom.path], {
      timeout: 30000,
    });
  },
);
