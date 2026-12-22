let withheld = new Set();

/** Takes what the calling chat's agent lacks, tools and "tool.option"s. The broker sends it with every call an agent
 * makes; its own calls carry none and change nothing. */
export function withhold(names) {
  if (names) withheld = new Set(names);
}

/** Whether advice may name a tool or a "tool.option". */
export const offered = (name) => !withheld.has(name);
