/** Drive the actual embedded binjgb WASM and input code. Only browser I/O is simulated. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { JSDOM, VirtualConsole } from "jsdom";

export async function offlinePlayer(
  t,
  document,
  { denyStorage = false, saved, url = "https://local.invalid/game/" } = {},
) {
  const errors = [],
    requests = [],
    frames = [];
  let next, ready;
  const started = new Promise((resolve) => {
    ready = resolve;
  });
  let time = 1;
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (e) => errors.push(e.message));
  const dom = new JSDOM(document, {
    url,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(w) {
      w.TextEncoder = TextEncoder;
      w.TextDecoder = TextDecoder;
      w.navigator.getGamepads = () => [];
      w.requestAnimationFrame = (fn) => {
        next = fn;
        ready();
        return 1;
      };
      w.fetch = (address) => {
        requests.push(address);
        throw Error("Unexpected request");
      };
      w.AudioContext = class {
        sampleRate = 48000;
        get currentTime() {
          return time / 1000;
        }
        suspend() {}
        resume() {}
        createBuffer(_, n) {
          return { getChannelData: () => new Float32Array(n) };
        }
        createBufferSource() {
          return { connect() {}, start() {} };
        }
      };
      w.HTMLCanvasElement.prototype.getContext = function (kind) {
        if (kind !== "2d") return null;
        return {
          createImageData: (width, height) => ({ data: new Uint8ClampedArray(width * height * 4) }),
          putImageData: ({ data }) => frames.push(createHash("sha256").update(data).digest("hex")),
        };
      };
      if (denyStorage)
        Object.defineProperty(w, "localStorage", {
          get() {
            throw Error("Storage disabled");
          },
        });
      else if (saved) w.localStorage.setItem(saved.key, saved.data);
    },
  });
  t.after(() => dom.window.close());
  assert.deepEqual(errors, []);
  await started;
  const w = dom.window;
  const key = "hermretro:ram:" + w.document.getElementById("settings").dataset.cartridge;
  function tick(count) {
    for (let i = 0; i < count; i++) {
      next(time);
      time += 1000 / 60;
    }
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
    return frames.at(-1);
  }
  function press(button, count = 6) {
    w.dispatchEvent(new w.KeyboardEvent("keydown", { key: button }));
    tick(count);
    w.dispatchEvent(new w.KeyboardEvent("keyup", { key: button }));
    return tick(45);
  }
  function battery() {
    w.dispatchEvent(new w.Event("pagehide"));
    return { key, data: w.localStorage.getItem(key) };
  }
  function externalWrite(data) {
    w.localStorage.setItem(key, data);
  }
  return { tick, press, battery, externalWrite, frames };
}
