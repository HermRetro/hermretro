import test from "node:test";
import { compareScript } from "./studio-script.mjs";
import { skip } from "./fixture.mjs";

for (const [kind, sceneType] of [
  ["ADVENTURE", "ADVENTURE"],
  ["PLATFORMER", "PLATFORM"],
]) {
  test(`Studio ${kind} state scripts replace and detach on the same edges`, { skip, timeout: 120000 }, async (t) => {
    const expected = { opened: 1, closed: 2, second: 1, done: 1 };
    await compareScript(t, expected, (event, scene) => {
      scene.type = sceneType;
      scene.collisions = "00140+0f28+";
      const wait = (frames) => event("WAIT", { units: "frames", frames: { type: "number", value: frames } });
      const on = (key, id) =>
        event("SET_" + kind + "_CALLBACK_SCRIPT", { event: key }, { script: [event("INC_VALUE", { variable: id })] });
      const off = (key) => event("REMOVE_" + kind + "_CALLBACK_SCRIPT", { event: key });
      const set = (state) => event(kind + "_STATE_SET", { state });
      return [
        event("SCRIPT_UNLOCK"),
        wait(4),
        on("blankStart", "0"),
        on("blankEnd", "1"),
        set("blank"),
        wait(6),
        set("ground"),
        wait(6),
        on("blankStart", "2"),
        set("blank"),
        wait(6),
        set("ground"),
        wait(6),
        off("blankStart"),
        off("blankEnd"),
        set("blank"),
        wait(6),
        set("ground"),
        wait(6),
        event("SET_TRUE", { variable: "3" }),
      ];
    });
  });
}
