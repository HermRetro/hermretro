import { createHash } from "node:crypto";

const recent = new WeakMap();
const changed = (before, after) =>
  [...new Set([...before.keys(), ...after.keys()])].filter((name) => before.get(name) !== after.get(name));
const PLAY = ["motion", "world", "actors", "bodies", "contact", "camera", "combat"];
const shared = new Set(["native", "game", "contract", "cartridge"]);

function related(spec, systems) {
  // Explicit declarations narrow the focus. Unannotated fixed routes may run
  // arbitrary user code, so a gameplay change conservatively includes them.
  if (spec?.covers?.length) return spec.covers.some((key) => systems.includes(key));
  if (spec?.probe === "reboot") return true;
  if (spec?.probe === "timing" || spec?.probe === "measure" || spec?.probe === "response")
    return systems.some((name) => PLAY.includes(name));
  return true;
}

// Store digests only, scoped to the last project in the worker. No addresses,
// game memory, successful outcomes or search states are reused as proof.
export function compareChecks(player, root, systems, routes, checks) {
  if (!player || !systems) return;
  const last = recent.get(player);
  const recipes = new Map();
  const remember = (name, spec) => recipes.set(name, createHash("sha256").update(JSON.stringify(spec)).digest("hex"));
  for (const [name, spec] of routes ?? []) remember(name, spec);
  for (const [name, spec] of checks ?? []) remember(name, spec);
  recent.set(player, { root, systems, recipes });
  if (last?.root !== root) return;
  const affected = changed(last.systems, systems);
  const edited = changed(last.recipes, recipes);
  if (!affected.length && !edited.length) return;
  const all = affected.some((name) => shared.has(name));
  const focus = [...recipes.keys()].filter(
    (name) => all || edited.includes(name) || (affected.length && related(checks?.get(name), affected)),
  );
  const removed = edited.filter((name) => !recipes.has(name));
  return {
    systems: affected.slice(0, 16),
    ...(affected.length > 16 && { omitted: affected.length - 16 }),
    focus,
    ...(removed.length && { removed }),
  };
}
