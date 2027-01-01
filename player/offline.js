/* Supply the bundled player with cartridge data without network or filesystem requests. */
function runHermRetroPlayer(start) {
  "use strict";
  function bytes(id) {
    const node = document.getElementById(id);
    const encoded = node.textContent;
    node.remove();
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded);
    const raw = atob(encoded);
    const data = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i);
    return data;
  }
  const settings = document.getElementById("settings");
  const config = JSON.parse(settings.textContent);
  const key = "hermretro:ram:" + settings.dataset.cartridge;

  // An unseeded emulator fills battery RAM with random bytes. A fresh game
  // needs erased RAM, while an incompatible, corrupt or newer save stays put.
  let previous;
  function initialRam() {
    const blank = () => JSON.stringify(new Array(config.ramBytes).fill(0));
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        previous = null;
        return blank();
      }
      if (raw.length > 4 * config.ramBytes + 1) return blank();
      const data = JSON.parse(raw);
      if (
        Array.isArray(data) &&
        data.length === config.ramBytes &&
        data.every((n) => Number.isInteger(n) && n >= 0 && n <= 255)
      ) {
        previous = raw;
        return raw;
      }
    } catch {
      // Local files may be denied storage. The cartridge still works in memory.
    }
    return blank();
  }
  const storage = {
    getItem: initialRam,
    setItem(_, data) {
      if (previous === undefined || !config.ramBytes) return;
      try {
        if (window.localStorage.getItem(key) !== previous) return;
        window.localStorage.setItem(key, data);
        previous = data;
      } catch {
        // A storage limit or preference may change during play.
      }
    },
  };

  async function asset(path) {
    if (path === "gbstudio.json") return { json: async () => config };
    if (path === config.rom) return { arrayBuffer: async () => bytes("cartridge").buffer };
    throw new Error("Unknown player asset");
  }
  start(asset, storage, bytes("runtime"));
}
