import { checkLayout } from "./screen-layout.js";

function layout(boxes, names, row) {
  const samples = {};
  const expanded = boxes.map((box) =>
    !box.text
      ? box
      : {
          ...box,
          text: box.text.replace(/\{([^{}]+)\}/g, (_, name) => {
            const [value, frame] = row.widest[names.indexOf(name)];
            samples[name] = frame;
            return String(value);
          }),
        },
  );
  return { ...checkLayout(expanded), samples };
}

function adjacent(plan, measured, variable) {
  const index = plan.names.indexOf(variable);
  const changes = [];
  const reversals = [];
  for (const [axis, key] of plan.axes.entries()) {
    const groups = new Map();
    for (const [i, row] of plan.rows.entries()) {
      const group = row.filter((_, j) => j !== axis).join(",");
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(i);
    }
    for (const group of groups.values()) {
      group.sort((a, b) => plan.rows[a][axis] - plan.rows[b][axis]);
      let previous,
        direction = 0;
      for (const i of group) {
        if (previous !== undefined) {
          const delta = measured[i].after[index] - measured[previous].after[index];
          if (delta) {
            changes.push([key, previous, i, delta]);
            if (direction && direction !== Math.sign(delta)) reversals.push([key, previous, i]);
            direction = Math.sign(delta);
          }
        }
        previous = i;
      }
    }
  }
  return {
    variable,
    changes: changes.slice(0, 8),
    ...(changes.length > 8 && { total: changes.length }),
    ...(reversals.length && { reversals: reversals.slice(0, 4) }),
  };
}

export function trialReport(input, plan, measured) {
  const {
    names,
    axes,
    request: { boot },
  } = plan;
  const checks = {};
  const rows = [];
  const warnings = [];
  const matches = (values, expected) =>
    Object.entries(expected).every(([name, value]) => values[names.indexOf(name)] === value);
  const detail = input.detail === "full";
  if (input.release) checks.release = [];
  if (input.expect) checks.expect = [];
  if (input.until) checks.until = [];
  for (const [i, row] of measured.entries()) {
    if (input.release && !matches(row.before, input.release)) checks.release.push(i);
    if (input.expect && !matches(row.after, input.expect)) checks.expect.push(i);
    if (input.until && !row.stopped) checks.until.push(i);
    if (row.drop) warnings.push({ case: i, guard: input.guard, ...row.drop });
    const sprites = row.sprites;
    if (sprites.over || sprites.full || sprites.partial) warnings.push({ case: i, sprites });
    if (input.hud) {
      row.hud = layout(input.hud, names, row);
      if (row.hud.overlaps.length || row.hud.clipped.length)
        warnings.push({ case: i, frame: row.startFrame, hud: row.hud });
    }
    rows.push([...plan.rows[i], row.frame, ...(row.after ?? [])]);
  }
  const failed = Object.fromEntries(Object.entries(checks).filter(([, ids]) => ids.length));
  return {
    boot,
    ...(input.start && { temporary: true }),
    ...(input.saveAs && { saved: input.saveAs }),
    columns: [...axes, "frame", ...names],
    rows,
    ...(Object.keys(checks).length && { checked: Object.keys(checks), failed }),
    ...(failed.release && {
      observedStart: failed.release.slice(0, 3).map((i) => [i, measured[i].startFrame, ...measured[i].before]),
    }),
    ...(input.compare && { adjacent: adjacent(plan, measured, input.compare) }),
    ...(warnings.length && { warnings: detail ? warnings : warnings.slice(0, 3), warningCount: warnings.length }),
    ...(detail && { variables: names, evidence: measured }),
  };
}
