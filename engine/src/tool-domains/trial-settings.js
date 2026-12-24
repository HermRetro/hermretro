// Only controller recipes and read selectors are reusable. Resolve symbols on each run.
export function trialSettings(input, routes) {
  const { route, reuse, tactics } = input;
  if (tactics && (route || reuse || !input.explore))
    throw new Error("Use tactics only with explore and a new goal, without route or reuse.");
  if (route && (reuse || input.inputs || input.setup || input.saveAs))
    throw new Error("Use route instead of inputs, setup, saveAs and reuse.");
  const saved = routes.get(route ?? reuse ?? tactics);
  if ((route || reuse || tactics) && !saved)
    throw new Error("Unknown trial. Saved here: " + ([...routes.keys()].join(", ") || "none"));
  if (route) return { ...input, setup: saved.setup, inputs: saved.inputs };
  if (tactics) {
    if (!saved.preferences) throw new Error("Save an exploration with saveAs before using tactics.");
    const { inputs, vary, read } = saved;
    return { inputs, vary, read, ...input, explore: { ...saved.preferences, ...input.explore } };
  }
  if (!reuse && !input.inputs) throw new Error("Supply inputs or a saved trial name with route or reuse.");
  if (!saved) return input;
  const { setup, inputs, vary, read } = saved;
  return { setup, inputs, vary, read, ...input };
}

export function rememberTrial(routes, { saveAs, setup, inputs, vary, read, explore }) {
  if (!saveAs) return;
  routes.delete(saveAs);
  const recipe = { setup, inputs, vary, read };
  if (explore) {
    const keys = ["avoid", "protect", "track", "progress", "lower", "ready", "depth"];
    recipe.preferences = Object.fromEntries(keys.filter((k) => explore[k] !== undefined).map((k) => [k, explore[k]]));
  }
  routes.set(saveAs, recipe);
  if (routes.size > 24) routes.delete(routes.keys().next().value);
}

function settings(key, values) {
  if (Array.isArray(values)) {
    if (new Set(values).size !== values.length) throw new Error("Remove duplicate values from vary." + key);
    return values;
  }
  const match = /^(-?\d{1,5})\.\.(-?\d{1,5})(?::([1-9]\d{0,4}))?$/u.exec(values);
  if (!match) throw new Error("Use an array or ascending range like 4..12:2 for vary." + key);
  const [, first, last, stride = "1"] = match;
  const start = Number(first),
    end = Number(last),
    step = Number(stride);
  if (start < -32768 || end > 65535 || start > end)
    throw new Error("Use ascending values within -32768..65535 for vary." + key);
  const count = Math.floor((end - start) / step) + 1;
  if (count > 32)
    throw new Error("vary." + key + " has " + count + " values. Increase the stride or split into batches of 32.");
  return Array.from({ length: count }, (_, i) => start + i * step);
}

export function combinations(vary, variants) {
  const axes = Object.keys(vary);
  if (axes.length > 2) throw new Error("Vary up to two parameters. Fix one of: " + axes.join(", "));
  let rows = [{}];
  for (const key of axes) {
    const values = settings(key, vary[key]);
    const total = variants * rows.length * values.length;
    if (total > 32)
      throw new Error(total + " cases including input alternatives. Split into batches of 32 or reduce vary." + key);
    rows = rows.flatMap((row) => values.map((value) => ({ ...row, [key]: value })));
  }
  return rows;
}

// Fixed moves in a search should not be repeated for every unrelated jump timing.
export function moveSettings(sequence, vary) {
  const keys = new Set(sequence.split(/\s+/u).map((token) => token.split(":$")[1]));
  return combinations(Object.fromEntries(Object.entries(vary).filter(([key]) => keys.has(key))), 1);
}
