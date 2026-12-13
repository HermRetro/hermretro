import { isObject } from "../shared/values.js";
import { ChromaticDeviceError, chromaticErrorMessage, vendorRecovery } from "./chromatic-errors.js";
export function vendorEnvelope(value, operation) {
  return (
    isObject(value) &&
    value.schema_version === 1 &&
    value.operation === operation &&
    typeof value.ok === "boolean" &&
    Object.hasOwn(value, "result") &&
    Object.hasOwn(value, "error") &&
    (value.ok ? isObject(value.result) && value.error === null : value.result === null && isObject(value.error))
  );
}
/** JSONL is documented; its lifecycle fields are not. Retain them without interpreting readiness. */
export class VendorLifecycle {
  summary = {
    source: "vendor-reported",
    interpretation: "opaque-lifecycle-records",
    format: "jsonl",
    records: [],
    observedRecords: 0,
    omittedRecords: 0,
    observedBytes: 0,
    maxRecords: 16,
    maxLineBytes: 64 * 1024,
    error: undefined,
  };
  #pending = Buffer.alloc(0);
  #discardLine = false;
  #final;
  #fail(message) {
    this.summary.error ??= message;
  }
  #line(bytes) {
    const text = bytes.toString("utf8");
    if (!Buffer.from(text).equals(bytes)) {
      this.#fail("Invalid UTF-8 in vendor JSONL.");
      return;
    }
    if (!text.trim()) return;
    if (this.#final) this.#fail("Vendor JSONL continued after its final result.");
    let value;
    try {
      value = JSON.parse(text);
    } catch {
      this.#fail("Malformed vendor JSONL record.");
      return;
    }
    this.summary.observedRecords++;
    this.summary.records.push(value);
    if (this.summary.records.length > this.summary.maxRecords) {
      this.summary.records.shift();
      this.summary.omittedRecords++;
    }
    if (vendorEnvelope(value, "live-demo")) this.#final = value;
  }
  push(bytes) {
    this.summary.observedBytes += bytes.length;
    let offset = 0;
    while (offset < bytes.length) {
      const newline = bytes.indexOf(10, offset);
      const end = newline < 0 ? bytes.length : newline;
      const part = bytes.subarray(offset, end);
      if (!this.#discardLine) {
        if (this.#pending.length + part.length > this.summary.maxLineBytes) {
          this.#fail("Vendor JSONL record exceeded its byte limit.");
          this.#pending = Buffer.alloc(0);
          this.#discardLine = true;
        } else this.#pending = Buffer.concat([this.#pending, part]);
      }
      if (newline < 0) break;
      if (!this.#discardLine) this.#line(this.#pending);
      this.#pending = Buffer.alloc(0);
      this.#discardLine = false;
      offset = newline + 1;
    }
  }
  finish() {
    if (!this.#discardLine && this.#pending.length) this.#line(this.#pending);
    this.#pending = Buffer.alloc(0);
    if (!this.#final) this.#fail("Vendor JSONL omitted a supported final result.");
    return this.summary.error ? undefined : this.#final;
  }
}
export function readVendorResult(result, { command, args, lifecycle, operation, platform }) {
  command.process = result;
  // Node reports a failed spawn with error and close, without spawn or exit; an error after a spawn never qualifies.
  if (
    result.error &&
    result.close &&
    result.pid === undefined &&
    !result.spawn &&
    !result.exit &&
    !command.events.some((event) => event.type === "spawn" || event.type === "exit" || event.pid !== undefined)
  ) {
    command.processStart = "not-started";
  }
  let parsed;
  try {
    parsed = lifecycle ? lifecycle.finish() : JSON.parse(result.stdout.text);
    if (lifecycle?.summary.error) command.jsonError = lifecycle.summary.error;
    if (isObject(parsed)) command.vendor = parsed;
  } catch (error) {
    command.jsonError = error instanceof Error ? error.message : String(error);
  }
  const complete = ["stdout", "stderr"].every((name) => {
    const stream = result[name];
    const raw = command.rawOutput[name];
    return (
      !stream.error && stream.endObserved && stream.closeObserved && raw.complete && raw.observedBytes === stream.bytes
    );
  });
  if (!complete || result.observationErrors.length)
    throw new ChromaticDeviceError(
      "CHROMATIC_CAPTURE_INCOMPLETE",
      "The original process result or output retention is incomplete. Any dispatched device change remains unverified; no retry was run.",
    );
  if (lifecycle && (lifecycle.summary.error || lifecycle.summary.observedBytes !== result.stdout.bytes)) {
    throw new ChromaticDeviceError(
      "CHROMATIC_RESPONSE_UNSUPPORTED",
      lifecycle.summary.error ?? "Vendor JSONL byte capture is incomplete. The original run was not repeated.",
    );
  }
  // A complete vendor rejection can exit nonzero: keep its cause, without changing cartridgeWrite or reading the close
  // as proof of no write.
  if (
    !result.error &&
    result.spawn &&
    result.pid &&
    result.exit &&
    result.close &&
    result.exit.signal === null &&
    result.close.signal === null &&
    Number.isInteger(result.exit.code) &&
    result.exit.code === result.close.code &&
    (lifecycle || (!result.stdout.truncated && result.stdout.utf8Valid)) &&
    vendorEnvelope(parsed, args[0]) &&
    !parsed.ok
  ) {
    const error = parsed.error;
    const vendorCode =
      typeof error.code === "string" && /^[a-zA-Z0-9_.-]{1,128}$/u.test(error.code) ? error.code : undefined;
    const recovery = vendorRecovery(error, args[0], platform);
    throw new ChromaticDeviceError(
      result.exit.code === 0 ? "CHROMATIC_VENDOR_ERROR" : "CHROMATIC_VENDOR_FAILED",
      recovery?.message ?? chromaticErrorMessage(error),
      {
        commandIndex: operation.commands.length - 1,
        ...(vendorCode ? { vendorCode } : {}),
        ...(recovery ? { recovery } : {}),
      },
    );
  }
  if (
    result.error ||
    !result.spawn ||
    !result.pid ||
    !result.exit ||
    result.exit.code !== 0 ||
    result.exit.signal !== null ||
    result.close.code !== 0 ||
    result.close.signal !== null
  ) {
    throw new ChromaticDeviceError(
      "CHROMATIC_VENDOR_FAILED",
      "The original vendor command did not complete successfully. Its output, errors and process boundaries are retained; no retry or reset was run.",
      { commandIndex: operation.commands.length - 1 },
    );
  }
  if (!lifecycle && (result.stdout.truncated || !result.stdout.utf8Valid))
    throw new ChromaticDeviceError(
      "CHROMATIC_RESPONSE_UNVERIFIED",
      "The vendor process closed, but its response exceeds the parse bound or is not valid UTF-8. Raw output is retained separately; a dispatched cartridge write is not known to be untouched.",
    );
  if (!vendorEnvelope(parsed, args[0]))
    throw new ChromaticDeviceError(
      "CHROMATIC_RESPONSE_UNSUPPORTED",
      "The vendor response did not match the supported JSON envelope. The original output is retained; no follow-up command was run.",
    );
  if (!parsed.ok) {
    const error = parsed.error;
    throw new ChromaticDeviceError("CHROMATIC_VENDOR_ERROR", chromaticErrorMessage(error), {
      commandIndex: operation.commands.length - 1,
    });
  }
  return parsed;
}
