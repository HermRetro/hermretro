// Classify staged native inputs for change hints. Every route is replayed even
// when the classification or the author's coverage hints are incomplete.
import { createHash } from "node:crypto";
import { customBakedUnit } from "./c-units.js";

const areas = [
  ["art", /^(?:art_|game_(?:atlas|layers|cycle|picture|bands|lights|sky|ramp|weather|backdrop))/],
  ["actors", /^game_(?:spawns?|bounds|clips|paths|contacts)/],
  ["motion", /^game_motion/],
  ["world", /^game_(?:region|machine|terrain)/],
  ["interface", /^game_(?:page|digits|interface|dispatch)/],
  ["inventory", /^game_(?:items|use)/],
  ["combat", /^game_weapons/],
  ["audio", /^music_/],
  ["save", /^game_save/],
  ["battle", /^game_battle/],
  ["town", /^game_town/],
  ["progression", /^game_(?:progress|rewards)/],
  ["sequences", /^game_cue/],
];

export function sourceSystem(path) {
  if (path === "gbdk.json") return "cartridge";
  if (!path.startsWith("src/") || path === "src/baked/index.json") return;
  if (!path.startsWith("src/baked/") || customBakedUnit(path)) return "native";
  const name = path.slice("src/baked/".length);
  const plugin = /^plugin_hrp_([a-z][a-z0-9_]{0,79}?)_(?:impl\.c|part_\w+\.[ch])$/.exec(name);
  if (plugin) return plugin[1].replaceAll("__", ".");
  if (name === "game_runtime.h") return "contract";
  return areas.find(([, pattern]) => pattern.test(name))?.[0] ?? "game";
}

export function stagedSystems(files) {
  const hashes = new Map();
  for (const file of files) {
    const name = sourceSystem(file.path);
    if (!name) continue;
    if (!hashes.has(name)) hashes.set(name, createHash("sha256"));
    hashes.get(name).update(file.path).update("\0").update(file.sha256).update("\0");
  }
  return new Map([...hashes].map(([name, hash]) => [name, hash.digest("hex")]));
}
