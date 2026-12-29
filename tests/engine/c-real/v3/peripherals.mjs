import test from "node:test";
import { compose, fixture, skip } from "./fixture.mjs";

test("disconnected link requests time out, cancellation works and IR pulses stop", { skip }, async (t) => {
  await compose(t, await fixture("ports"));
});

test("a missing printer cannot hang a running cartridge", { skip }, async (t) => {
  await compose(t, await fixture("printer"));
});

test("Studio-compatible cable transfers handle a missing peer, cancellation and idle requests", { skip }, async (t) => {
  await compose(t, await fixture("cable"));
});
