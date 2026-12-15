const steps = new WeakMap();

export function cleanup(t, step) {
  if (!steps.has(t)) {
    steps.set(t, []);
    t.after(async () => {
      const results = await Promise.allSettled(steps.get(t).toReversed().map(async (run) => run()));
      const failed = results.find((result) => result.status === "rejected");
      if (failed) throw failed.reason;
    });
  }
  steps.get(t).push(step);
}
