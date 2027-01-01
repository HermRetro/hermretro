import { isObject } from "../shared/values.js";

export const generatedUnit = /^(?:art|music|game|plugin)(?:_\w+)?\.[ch]$/;

// A bare game's own generator may also write C here. Reserve the converter's
// names even on case-insensitive volumes and keep unknown metadata fail-closed.
export function customBakedUnit(path) {
  const match = /^src\/baked\/([\w.-]+\.[ch])$/.exec(path);
  return Boolean(match && !generatedUnit.test(match[1].toLowerCase()));
}

// A takeover can only name generated units. It never covers the converter,
// imported assets, the plugin lock, another directory or future files.
export function nativeUnits(index) {
  const owned = index.nativeUnits;
  if (owned === undefined) return [];
  if (!isObject(owned) || !isObject(index.outputs) || index.version !== 3) return null;
  const names = Object.keys(owned);
  for (const name of names) {
    const digest = owned[name];
    if (
      !generatedUnit.test(name) ||
      !Object.hasOwn(index.outputs, name) ||
      typeof digest !== "string" ||
      !/^[a-f0-9]{64}$/.test(digest)
    )
      return null;
  }
  return names;
}
