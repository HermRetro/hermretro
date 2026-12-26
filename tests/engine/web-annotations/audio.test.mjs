import assert from "node:assert/strict";
import test from "node:test";

import { mountAudioControl } from "../../../engine/src/web-annotations/audio.js";

function playback() {
  const events = [];
  const clocks = [];
  const output = { gain: { setValueAtTime() {} }, connect() {}, disconnect() {} };
  const context = {
    currentTime: 0,
    state: "running",
    destination: {},
    createGain: () => output,
    createConstantSource() {
      const clock = {
        offset: { value: 1 },
        connect(destination) {
          this.target = destination;
        },
        start() {
          assert.equal(this.offset.value, 0);
          assert.ok(this.target.stream);
          events.push("silence");
        },
        stop: () => events.push("stop silence"),
        disconnect() {
          this.target = null;
        },
      };
      clocks.push(clock);
      return clock;
    },
    createBuffer: () => ({ getChannelData: () => new Float32Array(4096) }),
    createBufferSource: () => ({
      connect() {},
      disconnect() {},
      start: () => events.push("play"),
      stop: () => events.push("stop"),
    }),
    createMediaStreamDestination() {
      const track = { stop: () => events.push("track closed") };
      return { stream: { getTracks: () => [track] }, disconnect() {} };
    },
  };
  const audio = {
    started: true,
    sampleRate: 48000,
    buffer: new Uint8Array(8192),
    pushBuffer() {},
    pause() {
      events.push("pause");
      context.state = "suspended";
    },
    resume() {
      events.push("resume");
      context.state = "running";
    },
  };
  return { audio, context, events, clocks, output, control: mountAudioControl(audio, context) };
}

test("a recorded pause stops all game sound but keeps the capture clock running", () => {
  const { audio, context, events, clocks, control } = playback();
  const recording = control.capture();
  audio.pushBuffer();
  audio.pause();
  assert.equal(context.state, "running");
  context.currentTime += 2.1;
  audio.pushBuffer();
  assert.deepEqual(events, ["silence", "play", "stop"]);
  assert.equal(clocks[0].target.stream, recording.stream);
  audio.resume();
  audio.pushBuffer();
  assert.ok(audio.startSec > context.currentTime);
  recording.release();
  assert.equal(clocks[0].target, null);
  assert.equal(context.state, "running");
  audio.pause();
  assert.deepEqual(events, ["silence", "play", "stop", "resume", "play", "stop silence", "track closed", "stop", "pause"]);
  assert.equal(context.state, "suspended");
  control.dispose();
});

test("ending the last recording while paused lets the player suspend its audio once", () => {
  const { audio, context, events, control } = playback();
  const first = control.capture();
  const second = control.capture();
  audio.pause();
  first.release();
  first.release();
  assert.equal(context.state, "running");
  second.release();
  second.release();
  assert.equal(context.state, "suspended");
  assert.deepEqual(events, ["silence", "silence", "stop silence", "track closed", "stop silence", "track closed", "pause"]);
  audio.resume();
  assert.equal(context.state, "running");
  control.dispose();
});

test("disposal closes a paused recording and a video-only capture never delays pause", () => {
  const { audio, context, events, control } = playback();
  audio.started = false;
  const silent = control.capture();
  assert.equal(silent.unavailableReason, "not-started");
  audio.pause();
  assert.equal(context.state, "suspended");
  silent.release();
  audio.started = true;
  audio.resume();
  const recording = control.capture();
  audio.pause();
  control.dispose();
  recording.release();
  assert.equal(context.state, "suspended");
  assert.deepEqual(events, ["pause", "resume", "silence", "stop silence", "track closed", "pause"]);
});

test("a failed recording connection leaves no running source, open track or hold on pause", () => {
  const { audio, events, clocks, output, control } = playback();
  output.connect = () => {
    throw new Error("cannot connect");
  };
  assert.throws(() => control.capture(), /cannot connect/);
  assert.equal(clocks[0].target, null);
  audio.pause();
  assert.deepEqual(events, ["silence", "stop silence", "track closed", "pause"]);
  control.dispose();
});
