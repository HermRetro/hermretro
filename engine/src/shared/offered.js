import { AsyncLocalStorage } from "node:async_hooks";

const profile = new AsyncLocalStorage();
let withheld;

/** Takes what the calling chat's agent lacks, tools and "tool.option"s. The broker sends it with every call an agent
 * makes; its own calls carry none and change nothing. */
export function withhold(names) {
  if (names) withheld = new Set(names);
}

/** A worker can receive another call while the first is waiting on I/O. Keep its behavior bound to the
 * request, even when the studio makes a call of its own without an agent profile. */
export function withToolProfile(meta, action) {
  withhold(meta?.["hermretro/withheld"]);
  return profile.run({ modretro: meta?.["hermretro/modretro"] === true, withheld }, action);
}

export const modretro = () => profile.getStore()?.modretro === true;

/** Whether advice may name a tool or a "tool.option". */
export const offered = (name) => !(profile.getStore() ?? { withheld }).withheld?.has(name);
